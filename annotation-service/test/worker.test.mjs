import assert from 'node:assert/strict';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import worker from '../worker.mjs';

const blog = 'https://zhaimingshuzms.github.io';
const service = 'https://writer.example.test';
const repository = 'zhaimingshuzms/zhaimingshuzms.github.io';
const ownerId = 29573647;
const slug = 'ordinal-numbers-foundations';
const filename = `_blog/annotations/${slug}.json`;
const upstreamToken = 'github-user-token-only-available-to-the-worker';

function note(body = '这个结论也可以直接从定义推出。') {
    return {
        id: randomUUID(),
        anchor: { block: 'b-01', kind: 'text', quote: '由定义', prefix: '', suffix: '可知', start: 0 },
        body,
    };
}

function fixture(t) {
    const env = {
        GITHUB_CLIENT_ID: 'demo-client',
        GITHUB_CLIENT_SECRET: 'demo-client-secret',
        SESSION_KEY: randomBytes(32).toString('base64'),
    };
    const api = {
        userId: ownerId, exchange: null, stored: null, puts: [], committed: [],
        // A race is consumed on the first PUT, after the first GET.
        race: null,
    };
    function contentSha() {
        return createHash('sha1').update(api.stored).digest('hex');
    }
    t.mock.method(globalThis, 'fetch', async (input, init) => {
        const req = new Request(input, init);
        const url = new URL(req.url);
        if (url.href === 'https://github.com/login/oauth/access_token') {
            assert.equal(req.method, 'POST');
            api.exchange = await req.json();
            return Response.json({ access_token: upstreamToken, token_type: 'bearer', expires_in: 28800 });
        }
        assert.equal(url.origin, 'https://api.github.com');
        assert.equal(req.headers.get('Authorization'), `Bearer ${upstreamToken}`);
        if (url.pathname === '/user') {
            assert.equal(req.method, 'GET');
            return Response.json({ id: api.userId, login: 'zhaimingshuzms' });
        }
        assert.equal(url.pathname, `/repos/${repository}/contents/${filename}`);
        if (req.method === 'GET') {
            assert.equal(url.searchParams.get('ref'), 'main');
            if (api.stored === null) return Response.json({ message: 'Not Found' }, { status: 404 });
            return Response.json({
                type: 'file', path: filename, encoding: 'base64', sha: contentSha(),
                size: Buffer.byteLength(api.stored), content: Buffer.from(api.stored).toString('base64'),
            });
        }
        assert.equal(req.method, 'PUT');
        const put = await req.json();
        api.puts.push(put);
        assert.equal(put.branch, 'main');
        assert.equal(put.sha, api.stored === null ? undefined : contentSha());
        if (api.race) {
            const { status, notes } = api.race;
            api.race = null;
            api.stored = JSON.stringify({ version: 1, notes });
            return Response.json({ message: 'Conflict' }, { status });
        }
        api.stored = Buffer.from(put.content, 'base64').toString('utf8');
        api.committed.push(JSON.parse(api.stored));
        return Response.json({ commit: { sha: '1'.repeat(40) } }, { status: put.sha ? 200 : 201 });
    });
    const call = (path, init) => worker.fetch(new Request(new URL(path, service), init), env);
    return { api, call };
}

async function start(call) {
    const channel = randomUUID();
    const result = await call(`/auth/start?channel=${channel}`);
    assert.ok(result.status >= 300 && result.status < 400);
    const auth = new URL(result.headers.get('location'));
    assert.equal(auth.origin, 'https://github.com');
    assert.equal(auth.pathname, '/login/oauth/authorize');
    assert.equal(auth.searchParams.get('code_challenge_method'), 'S256');
    const issued = result.headers.get('set-cookie');
    assert.match(issued, /HttpOnly/i);
    assert.match(issued, /Secure/i);
    const callback = new URL(auth.searchParams.get('redirect_uri'));
    callback.searchParams.set('state', auth.searchParams.get('state'));
    callback.searchParams.set('code', 'one-time-gh-code');
    return { auth, callback, cookie: issued.split(';')[0], channel };
}

async function finish(call, flow) {
    const response = await call(flow.callback.href, { headers: { Cookie: flow.cookie } });
    const html = await response.text();
    assert.ok(!html.includes(upstreamToken), 'the OAuth token must not be exposed to the opener');
    const script = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
    assert.ok(script, 'callback page must return the result to the editor');
    let delivered;
    const opener = { postMessage(message, origin) { delivered = { ...message, origin }; } };
    const window = { opener, close() {} };
    runInNewContext(script[1], { window, opener, close() {}, setTimeout() {} }, { timeout: 100 });
    assert.equal(delivered?.origin, blog);
    assert.equal(delivered.type, 'blog-annotation-auth');
    assert.equal(delivered.channel, flow.channel);
    return delivered;
}

async function authenticate(call, api) {
    const flow = await start(call);
    const message = await finish(call, flow);
    assert.ok(message.token && message.token !== upstreamToken);
    assert.ok(message.expiresAt > Date.now());
    assert.equal(api.exchange.code, 'one-time-gh-code');
    assert.equal(api.exchange.client_secret, 'demo-client-secret');
    assert.equal(String(api.exchange.repository_id), '599000228');
    const verifierHash = createHash('sha256').update(api.exchange.code_verifier).digest('base64url');
    assert.equal(verifierHash, flow.auth.searchParams.get('code_challenge'));
    return message.token;
}

function publish(call, token, notes, options = {}) {
    return call('/publish', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', Origin: options.origin || blog,
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ slug: options.slug ?? slug, notes }),
    });
}

test('OAuth binds state to the initiating browser and only authorizes the configured numeric user ID', async t => {
    const { call, api } = fixture(t);
    const flow = await start(call);
    assert.equal((await call(flow.callback.href)).status, 400);
    const changed = new URL(flow.callback);
    changed.searchParams.set('state', randomUUID());
    assert.equal((await call(changed.href, { headers: { Cookie: flow.cookie } })).status, 400);
    assert.equal(api.exchange, null);
    api.userId = ownerId + 1; // Same login text as the owner.
    const message = await finish(call, flow);
    assert.ok(message.error);
    assert.equal(message.token, undefined);
    assert.equal(api.puts.length, 0);
});

test('untrusted callers and invalid article paths cannot write repository files', async t => {
    const { call, api } = fixture(t);
    const token = await authenticate(call, api);
    const notes = [note()];
    const preflight = await call('/publish', {
        method: 'OPTIONS',
        headers: {
            Origin: blog, 'Access-Control-Request-Method': 'POST',
            'Access-Control-Request-Headers': 'authorization,content-type',
        },
    });
    assert.ok(preflight.ok);
    assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), blog);
    assert.match(preflight.headers.get('Access-Control-Allow-Headers'), /authorization/i);
    assert.match(preflight.headers.get('Access-Control-Allow-Headers'), /content-type/i);
    assert.equal((await publish(call, 'invalid', notes)).status, 401);
    assert.equal((await publish(call, token, notes, { origin: 'https://other.example' })).status, 403);
    assert.equal((await publish(call, token, notes, { slug: '../posts/evil' })).status, 400);
    assert.equal((await publish(call, token, [{ ...note(), id: 'not-a-uuid' }])).status, 400);
    // An isolated surrogate is valid JSON but cannot be encoded by the blog build.
    assert.equal((await publish(call, token, [note('cut emoji: \ud83d')])).status, 400);
    assert.equal(api.puts.length, 0);
});

test('a successful batch creates one file, retries are idempotent, and different content at the same ID is preserved', async t => {
    const { call, api } = fixture(t);
    const token = await authenticate(call, api);
    const notes = [note(), note('含 LaTeX 的笔记 $S(\\alpha)$。')];
    const first = await publish(call, token, notes);
    assert.equal(first.status, 200);
    assert.equal(first.headers.get('Access-Control-Allow-Origin'), blog);
    assert.deepEqual((await first.json()).ids, notes.map(n => n.id));
    assert.deepEqual(api.committed[0], { version: 1, notes });
    const retried = await publish(call, token, notes);
    assert.equal(retried.status, 200);
    assert.deepEqual((await retried.json()).ids, notes.map(n => n.id));
    assert.equal(api.puts.length, 1);
    const collision = await publish(call, token, [{ ...notes[0], body: '另一台设备的不同内容。' }]);
    assert.equal(collision.status, 409);
    assert.equal(api.puts.length, 1);
});

for (const status of [409, 422]) {
    test(`a concurrent ${status} write is reread and both devices' notes survive`, async t => {
        const { call, api } = fixture(t);
        const token = await authenticate(call, api);
        const original = status === 409 ? [note('之前发布的批注')] : [];
        if (original.length) api.stored = JSON.stringify({ version: 1, notes: original });
        const otherDevice = note('另一台设备的新批注');
        const pending = note('当前设备的新批注');
        api.race = { status, notes: [...original, otherDevice] };
        assert.equal((await publish(call, token, [pending])).status, 200);
        assert.deepEqual(api.committed[0].notes, [...original, otherDevice, pending]);
        assert.equal(api.puts.length, 2);
    });
}

test('an unreadable existing annotation file is never replaced', async t => {
    const { call, api } = fixture(t);
    const token = await authenticate(call, api);
    for (const malformed of ['{', '{"version":9,"notes":[]}', '{"version":1,"notes":{}}']) {
        api.stored = malformed;
        assert.equal((await publish(call, token, [note()])).status, 502);
        assert.equal(api.stored, malformed);
    }
    assert.equal(api.puts.length, 0);
});

test('an authorized edit updates the original in place and a repeated submission is a no-op', async t => {
    const {call, api} = fixture(t);
    const token = await authenticate(call, api);
    const original = {...note(), attribution: '作者'};
    const neighbor = note('下一条批注');
    api.stored = JSON.stringify({version: 1, notes: [original, neighbor]});
    const edit = {...original, baseBody: original.body, body: '修订后的内容'};
    assert.equal((await publish(call, token, [edit])).status, 200);
    assert.deepEqual(api.committed[0].notes, [{...original, body: edit.body}, neighbor]);
    assert.equal((await publish(call, token, [edit])).status, 200);
    assert.equal(api.puts.length, 1);
});

test('concurrent edits, missing targets, and anchor changes cannot overwrite a published note', async t => {
    const {call, api} = fixture(t);
    const token = await authenticate(call, api);
    const original = note();
    const otherDevice = {...original, body: '另一台设备已发布的修订'};
    const edit = {...original, baseBody: original.body, body: '本机修订'};
    api.stored = JSON.stringify({version: 1, notes: [original]});
    api.race = {status: 409, notes: [otherDevice]};
    assert.equal((await publish(call, token, [edit])).status, 409);
    assert.equal((await publish(call, token, [{...edit, id: randomUUID()}])).status, 409);
    assert.equal((await publish(call, token, [{...edit, baseBody: otherDevice.body,
        anchor: {...edit.anchor, start: 2}}])).status, 409);
    assert.deepEqual(JSON.parse(api.stored).notes, [otherDevice]);
    assert.equal(api.committed.length, 0);
});
