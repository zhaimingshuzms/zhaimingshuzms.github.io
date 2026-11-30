import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../worker.mjs";
import { SITE } from "../knowledge.mjs";

const foundation = { title: "从集合开始", slug: "foundations", url: "/blog/foundations/", date: "2026-11-01" };
const limit = { title: "极限序数", slug: "limits", url: "/blog/limits/", date: "2026-11-15" };
const catalog = {
  profile: { title: "关于明舒", url: "/about/", text: "明舒来自杭州，就读于上海交通大学。" },
  projects: [{ slug: "math", name: "数学笔记", posts: [foundation, limit] }],
};
const docs = {
  "catalog.json": catalog,
  "posts/foundations.json": { sections: [
    { title: "前言", anchor: "", text: "本文讨论自然数。" },
    { title: "并集", anchor: "定理-5", text: "上确界是所有上界里最小的。序数的并集恰好满足该条件。" },
  ] },
  "posts/limits.json": { sections: [
    { title: "极限", anchor: "limits", text: "极限序数处通过选取前面各项的上确界定义递归。" },
  ] },
};
const fetching = async url => {
  assert.ok(url.startsWith(SITE + "/blog/xiaoshu/"));
  const document = docs[url.slice((SITE + "/blog/xiaoshu/").length)];
  return document ? Response.json(document) : new Response(null, { status: 404 });
};
function request(body, origin = SITE) {
  return new Request("https://worker.example/chat", {
    method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}
function bindings(answer) {
  return {
    CHAT_LIMITER: { limit: async () => ({ success: true }) },
    AI: { run: async (_model, options) => ({ response: answer(JSON.parse(options.messages[1].content)) }) },
  };
}

test("the selection, previous turn and current article reach the model with verifiable source IDs", async () => {
  const input = {
    question: "这是什么意思？", selection: "上确界是所有上界里最小的。",
    page: "/blog/foundations/index.html", history: [{ role: "user", content: "我们在谈序数。" }],
  };
  const env = bindings(context => {
    assert.equal(context.selectedText, input.selection);
    assert.deepEqual(context.recentConversation, input.history);
    const section = context.publicSources.find(source => source.text.includes(input.selection));
    assert.ok(section);
    return { answer: "每一个上界都大于或等于这个并集。 [publicSources: 2, 3]", citations: [section.id, section.id, -1, 333, "https://invalid.example"] };
  });
  const response = await handle(request(input), env, fetching);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), SITE);
  const reply = await response.json();
  assert.equal(reply.answer, "每一个上界都大于或等于这个并集。");
  assert.deepEqual(reply.sources, [{ title: "从集合开始 · 并集", url: "/blog/foundations/#" + encodeURIComponent("定理-5") }]);
});

test("an unfamiliar term is looked up in article bodies independently of project names", async () => {
  const env = bindings(context => {
    const match = context.publicSources.find(item => item.text.includes("递归"));
    assert.ok(match);
    return JSON.stringify({ answer: "这篇文章在极限处使用上确界。", citations: [match.id] });
  });
  const response = await handle(request({ question: "哪里写到递归？", page: "/" }), env, fetching);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).sources[0].url, "/blog/limits/#limits");
});

test("profile and directory questions can be answered from the public catalog alone", async () => {
  const urls = [];
  const env = bindings(context => {
    assert.ok(context.publicSources.some(source => source.text.includes("来自杭州")));
    return { answer: "见公开资料。", citations: [1] };
  });
  for (const question of ["明舒是谁？", "博客有哪些项目？"]) {
    const response = await handle(request({ question }), env, async url => { urls.push(url); return fetching(url); });
    assert.equal(response.status, 200);
  }
  assert.deepEqual(urls, Array(2).fill(SITE + "/blog/xiaoshu/catalog.json"));
});

test("input validation, CORS and limits precede data and inference", async () => {
  const unreachable = () => { throw new Error("unexpected inference or document request"); };
  const env = bindings(unreachable);
  const cases = [
    [request({ question: "你好" }, "https://elsewhere.example"), 403],
    [request({ question: "你好", page: "//elsewhere.example" }), 400],
    [request({ question: "你好", history: [{ role: "system", content: "bad" }] }), 400],
    [request({ question: "x".repeat(41000) }), 413],
  ];
  for (const [req, expected] of cases) assert.equal((await handle(req, env, unreachable)).status, expected);
  env.CHAT_LIMITER.limit = async () => ({ success: false });
  assert.equal((await handle(request({ question: "你好" }), env, unreachable)).status, 429);
});

test("missing current document and model failures are visible; other content remains usable", async () => {
  const env = bindings(() => ({ answer: "目录仍然可用。", citations: [2] }));
  const missing = url => url.endsWith("/catalog.json") ? fetching(url) : Promise.resolve(new Response(null, { status: 404 }));
  assert.equal((await handle(request({ question: "解释本文", page: foundation.url }), env, missing)).status, 503);
  assert.equal((await handle(request({ question: "博客有哪些项目？" }), env, missing)).status, 200);
  env.AI.run = async () => { throw new Error("quota"); };
  assert.equal((await handle(request({ question: "介绍作者" }), env, fetching)).status, 503);
});

test("stage codes expose only safe diagnostics on upstream failures", async () => {
  const env = bindings(() => ({answer:"demo",citations:[]}));
  const prompt = { question: "PRIVATE TEST QUESTION" };
  const cfFailure = Object.assign(new Error("3036: PRIVATE TEST QUESTION"), {status: 429});
  env.AI.run = async () => { throw cfFailure; };
  const inference = await (await handle(request(prompt), env, fetching)).json();
  assert.equal(inference.code, "INFERENCE");
  assert.equal(inference.providerCode, 3036);
  assert.equal(inference.upstreamStatus, 429);
  assert.doesNotMatch(JSON.stringify(inference), /PRIVATE/);
  const catalog = await (await handle(request(prompt), env, async () => new Response(null,{status:404}))).json();
  assert.equal(catalog.code, "CATALOG");
  assert.equal(catalog.upstreamStatus, 404);
  env.AI.run = async () => ({response:"PRIVATE INVALID OUTPUT"});
  const invalid = await (await handle(request(prompt), env, fetching)).json();
  assert.equal(invalid.code, "INVALID_MODEL_RESPONSE");
  assert.equal(invalid.shape, "TEXT");
  assert.doesNotMatch(JSON.stringify(invalid), /PRIVATE/);
  env.CHAT_LIMITER.limit = async () => { throw new Error("PRIVATE"); };
  assert.equal((await (await handle(request(prompt), env, fetching)).json()).code, "RATE_LIMIT_SERVICE");
});

test("verified current section survives absent or invalid model citations; invented quotations do not", async () => {
  for (const citations of [[], [0, 9999, "4"]]) {
    const env = bindings(() => ({answer:"解释。",citations}));
    const question = "这一段为什么成立？";
    const input = { question, selection:"上确界是所有上界里最小的。", page:foundation.url };
    const good = await (await handle(request(input), env, fetching)).json();
    assert.equal(good.sources[0].url, "/blog/foundations/#" + encodeURIComponent("定理-5"));
    const bad = await (await handle(request({...input, selection:"这段文字是访客编造的。"}), env, fetching)).json();
    assert.deepEqual(bad.sources, []);
    const profile = await (await handle(request({question:"明舒是谁？"}), env, fetching)).json();
    assert.equal(profile.sources[0].url, "/about/");
    const directory = await (await handle(request({question:"博客有哪些项目？"}), env, fetching)).json();
    assert.equal(directory.sources[0].url, "/blog/");
    const greeting = await (await handle(request({question:"你好"}), env, fetching)).json();
    assert.deepEqual(greeting.sources, []);
  }
});

test("an exact quote appearing in multiple current sections points back to the article", async () => {
  const loader = async url => {
    if (!url.endsWith("/posts/foundations.json")) return fetching(url);
    return Response.json({sections:[
      {title:"甲",anchor:"a",text:"这是同一引文。"},
      {title:"乙",anchor:"b",text:"这是同一引文。"},
    ]});
  };
  const response = await handle(request({question:"为什么？", selection:"同一引文",page:foundation.url}),
    bindings(() => ({answer:"据此解释。",citations:[]})), loader);
  assert.deepEqual((await response.json()).sources, [{title:foundation.title,url:foundation.url}]);
});
