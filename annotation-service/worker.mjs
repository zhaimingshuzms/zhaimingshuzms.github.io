import { mergeNotes, validateBatch } from "./notes.mjs";

const BLOG_ORIGIN = "https://zhaimingshuzms.github.io";
const REPO = "zhaimingshuzms/zhaimingshuzms.github.io";
const REPO_ID = 599000228;
const OWNER_ID = 29573647;
const GITHUB = "https://api.github.com";
const COOKIE = "__Host-annotation-oauth";
const LOGIN_SECONDS = 600;
const SESSION_SECONDS = 900;
const MAX_REQUEST_BYTES = 4 * 1024 * 1024;
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

function fail(status, message) {
    throw Object.assign(new Error(message), { status });
}

function base64(bytes) {
    let text = "";
    for (let i = 0; i < bytes.length; i += 8192) {
        text += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(text);
}

function binary(text) {
    return Uint8Array.from(atob(text), c => c.charCodeAt(0));
}

function base64url(bytes) {
    return base64(bytes).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function random() {
    return base64url(crypto.getRandomValues(new Uint8Array(32)));
}

function json(value, status = 200) {
    return Response.json(value, { status });
}

async function getKey(env) {
    try {
        const raw = binary(env.SESSION_KEY);
        if (raw.length !== 32) throw new Error();
        return await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    } catch {
        fail(503, "发布服务尚未配置会话密钥。");
    }
}

async function seal(key, purpose, payload) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const bytes = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv, additionalData: encoder.encode(purpose) },
        key, encoder.encode(JSON.stringify(payload)),
    );
    return base64url(iv) + "." + base64url(new Uint8Array(bytes));
}

async function unseal(key, purpose, token) {
    if (!token || token.length > 4096) return null;
    try {
        const parts = token.split(".");
        if (parts.length !== 2) return null;
        const [iv, ciphertext] = parts.map(part => binary(part.replaceAll("-", "+").replaceAll("_", "/")));
        const plain = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv, additionalData: encoder.encode(purpose) }, key, ciphertext,
        );
        const data = JSON.parse(decoder.decode(plain));
        return data.exp > Date.now() ? data : null;
    } catch {
        return null;
    }
}

function loginCookie(value, seconds) {
    return COOKIE + "=" + value + "; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=" + seconds;
}

async function startLogin(url, env, key) {
    const channel = url.searchParams.get("channel");
    if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(channel || "")) {
        fail(400, "请从博客里的发布按钮开始登录。");
    }
    const state = random();
    const verifier = random();
    const cookie = await seal(key, url.origin + "/oauth", {
        state, verifier, channel, exp: Date.now() + LOGIN_SECONDS * 1000,
    });
    const target = new URL("https://github.com/login/oauth/authorize");
    const challenge = await crypto.subtle.digest("SHA-256", encoder.encode(verifier));
    target.search = new URLSearchParams({
        client_id: env.GITHUB_CLIENT_ID, redirect_uri: url.origin + "/auth/callback", state,
        code_challenge: base64url(new Uint8Array(challenge)), code_challenge_method: "S256",
    }).toString();
    return new Response(null, {
        status: 302,
        headers: { Location: target.href, "Set-Cookie": loginCookie(cookie, LOGIN_SECONDS) },
    });
}

function popup(result, status = 200) {
    const nonce = random();
    const literal = JSON.stringify({ type: "blog-annotation-auth", ...result }).replaceAll("<", "\\u003c");
    const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>作者登录</title>
<p>${result.error ? "登录未完成。" : "登录完成。"}可以关闭此窗口，返回文章。</p>
<script nonce="${nonce}">if (window.opener) {
    window.opener.postMessage(${literal}, ${JSON.stringify(BLOG_ORIGIN)});
    window.close();
} else {
    document.querySelector("p").textContent = "请关闭此窗口，回到文章通过 GitHub 确认发布。浏览器未能把登录结果交给编辑器。";
}</script></html>`;
    return new Response(html, { status, headers: {
        "Content-Type": "text/html; charset=utf-8", "Set-Cookie": loginCookie("", 0),
        "Content-Security-Policy": "default-src 'none'; script-src 'nonce-" + nonce
            + "'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    } });
}

async function github(path, token, options = {}) {
    return fetch(GITHUB + path, {
        method: options.method || "GET", redirect: "error",
        headers: {
            Accept: "application/vnd.github+json", "Authorization": "Bearer " + token,
            "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "blog-author-annotations",
            ...(options.body && { "Content-Type": "application/json" }),
        },
        body: options.body && JSON.stringify(options.body),
    });
}

async function callback(request, url, env, key) {
    const cookie = (request.headers.get("Cookie") || "").split(/;\s*/)
        .find(value => value.startsWith(COOKIE + "="));
    const login = await unseal(key, url.origin + "/oauth", cookie?.slice(COOKIE.length + 1));
    if (!login || login.state !== url.searchParams.get("state")) {
        fail(400, "本次登录已失效，请回到文章重新登录。");
    }
    const code = url.searchParams.get("code");
    if (!code) return popup({ channel: login.channel, error: "GitHub 登录未完成。" }, 400);
    try {
        const exchange = await fetch("https://github.com/login/oauth/access_token", {
            method: "POST", redirect: "error",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({
                client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code,
                code_verifier: login.verifier, redirect_uri: url.origin + "/auth/callback",
                repository_id: REPO_ID,
            }),
        });
        const auth = await exchange.json();
        if (!exchange.ok || !auth.access_token) fail(401, "GitHub 未授权，请重新登录。");
        const profile = await github("/user", auth.access_token);
        if (!profile.ok) fail(401, "无法确认 GitHub 身份，请重新登录。");
        if ((await profile.json()).id !== OWNER_ID) fail(403, "只有博客作者可以发布批注。");
        const seconds = Math.min(SESSION_SECONDS, auth.expires_in ?? SESSION_SECONDS);
        if (!Number.isFinite(seconds) || seconds <= 0) fail(401, "GitHub 授权已过期。");
        const exp = Date.now() + seconds * 1000;
        const token = await seal(key, url.origin + "/publish", { github: auth.access_token, exp });
        return popup({ channel: login.channel, token, expiresAt: exp });
    } catch (error) {
        return popup({ channel: login.channel, error: error.status ? error.message : "暂时无法连接 GitHub。" },
            error.status || 502);
    }
}

async function readBatch(request) {
    if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
        fail(415, "请提交 JSON 格式的批注。");
    }
    if (!request.body) fail(400, "批注内容为空。");
    const reader = request.body.getReader();
    const chunks = [];
    let size = 0;
    for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_REQUEST_BYTES) {
            await reader.cancel();
            fail(413, "本次批注过大，请分批发布。");
        }
        chunks.push(value);
    }
    let input;
    try {
        const bytes = new Uint8Array(size);
        let offset = 0;
        for (const chunk of chunks) {
            bytes.set(chunk, offset);
            offset += chunk.byteLength;
        }
        input = JSON.parse(decoder.decode(bytes));
    } catch {
        fail(400, "批注 JSON 格式有误。");
    }
    return validateBatch(input);
}

function checkGithub(response) {
    if (response.status === 401) fail(401, "GitHub 登录已失效，请重新登录。");
    if (response.status === 403) fail(403, "GitHub 拒绝此次访问，请核对应用权限或稍后再试。");
    if (!response.ok) fail(502, "GitHub 暂时无法完成此次读写，请稍后重试。");
}

async function loadDocument(token, path) {
    const response = await github(path + "?ref=main", token);
    if (response.status === 404) return { document: { version: 1, notes: [] } };
    checkGithub(response);
    const file = await response.json();
    if (file.type !== "file" || !/^[\da-f]{40}$/i.test(file.sha)) {
        fail(502, "仓库中的批注文件格式异常，已保留原文件。");
    }
    let blob = file;
    // The Contents API can omit inline content for files larger than 1 MB.
    if (file.encoding === "none") {
        const largeFile = await github("/repos/" + REPO + "/git/blobs/" + file.sha, token);
        checkGithub(largeFile);
        blob = await largeFile.json();
    }
    try {
        if (blob.encoding !== "base64" || typeof blob.content !== "string") throw new Error();
        return { sha: file.sha, document: JSON.parse(decoder.decode(binary(blob.content))) };
    } catch {
        fail(502, "仓库中的批注文件无法读取，已保留原文件。");
    }
}

async function publish(request, url, key) {
    const auth = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/i);
    const session = await unseal(key, url.origin + "/publish", auth?.[1]);
    if (!session?.github) fail(401, "请先通过 GitHub 登录作者账号。");
    const { slug, notes } = await readBatch(request);
    const path = "/repos/" + REPO + "/contents/_blog/annotations/" + slug + ".json";
    const ids = notes.map(note => note.id);
    for (let attempt = 0; attempt < 4; attempt++) {
        const current = await loadDocument(session.github, path);
        const { changed, document } = mergeNotes(current.document, notes);
        if (!changed) return json({ ids, commit: null });
        const response = await github(path, session.github, { method: "PUT", body: {
            branch: "main", sha: current.sha, message: "Publish author annotations for " + slug,
            content: base64(encoder.encode(JSON.stringify(document, null, 2) + "\n")),
        } });
        // Two simultaneous creations may get a 422 (missing sha) instead of 409.
        if (response.status === 409 || (response.status === 422 && !current.sha)) continue;
        checkGithub(response);
        const commit = (await response.json()).commit?.sha;
        if (!commit) fail(502, "尚未确认提交结果，请以同一批注重试。");
        return json({ ids, commit });
    }
    fail(409, "仓库刚被更新，请保留草稿并重新发布。");
}

async function route(request, url, env) {
    if (url.protocol !== "https:") fail(400, "发布服务需要 HTTPS。");
    if (url.pathname === "/publish") {
        if (request.headers.get("Origin") !== BLOG_ORIGIN) fail(403, "只允许从博客发布批注。");
        if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
            "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Authorization, Content-Type",
            "Access-Control-Max-Age": "600",
        } });
        if (request.method !== "POST") fail(405, "此接口仅接受 POST。");
        return publish(request, url, await getKey(env));
    }
    if (request.method !== "GET" || !["/auth/start", "/auth/callback"].includes(url.pathname)) {
        fail(404, "没有这个接口。");
    }
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) fail(503, "发布服务尚未配置 GitHub 登录。");
    const key = await getKey(env);
    return url.pathname === "/auth/start" ? startLogin(url, env, key) : callback(request, url, env, key);
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        let response;
        try {
            response = await route(request, url, env);
        } catch (error) {
            response = json({ error: error.status ? error.message : "发布服务暂时不可用，请保留草稿并重试。" },
                error.status || 502);
        }
        response.headers.set("Cache-Control", "no-store");
        response.headers.set("Referrer-Policy", "no-referrer");
        response.headers.set("X-Content-Type-Options", "nosniff");
        response.headers.set("X-Frame-Options", "DENY");
        if (url.pathname === "/publish" && request.headers.get("Origin") === BLOG_ORIGIN) {
            response.headers.set("Access-Control-Allow-Origin", BLOG_ORIGIN);
            response.headers.set("Vary", "Origin");
        }
        return response;
    },
};
