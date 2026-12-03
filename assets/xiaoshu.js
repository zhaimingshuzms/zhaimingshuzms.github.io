(() => {
    const english = document.documentElement.lang === "en";
    const label = (en, zh) => english ? en : zh;
    const unavailable = label("The AI service is temporarily unavailable.", "AI 暂时无法连接。");
    const readingLinks = label("You can continue with the links below.", "可以从下面的站内入口继续阅读。");
    const root = document.createElement("aside");
    root.id = "xiaoshu";
    root.setAttribute("aria-label", label("Xiaoshu, site reading assistant", "晓书 · 站内阅读助手"));
    // All dynamic content, including model replies, is added as text or checked local links.
    root.innerHTML = `
        <button type="button" class="xs-launch" aria-label="${label("Ask Xiaoshu", "问晓书")}" aria-controls="xs-panel" aria-expanded="false">
            <span class="xs-portrait"><img src="/assets/xiaoshu.webp" alt="" width="440" height="660"></span>
            <span>${label("Xiaoshu", "问晓书")}</span>
        </button>
        <section id="xs-panel" aria-labelledby="xs-name" hidden>
            <header class="xs-head">
                <span class="xs-portrait"><img src="/assets/xiaoshu.webp" alt="" width="440" height="660"></span>
                <div><h2 id="xs-name">${label("Xiaoshu", "晓书")}</h2><p>${label("Mingshu’s reading assistant", "明舒的阅读助手")}</p></div>
                <button type="button" class="xs-reset" hidden>${label("New chat", "新对话")}</button>
                <button type="button" class="xs-close" aria-label="${label("Close Xiaoshu", "收起晓书")}">×</button>
            </header>
            <div class="xs-scroll">
                <div class="xs-welcome">
                    <span class="xs-illustration" role="img" aria-label="${label("Xiaoshu holding an open notebook", "晓书捧着翻开的笔记本")}">
                        <img src="/assets/xiaoshu.webp" alt="" width="440" height="660">
                    </span>
                    <p></p><div class="xs-prompts"></div>
                </div>
                <div class="xs-log" role="log" aria-label="${label("Conversation with Xiaoshu", "与晓书的对话")}" aria-live="polite"></div>
                <p class="xs-status" role="status"></p>
            </div>
            <form class="xs-form">
                <textarea rows="2" maxlength="1500" aria-label="${label("Question for Xiaoshu", "给晓书的提问")}" placeholder="${label("Ask Xiaoshu…", "问晓书…")}" required></textarea>
                <button type="submit" class="xs-send" aria-label="${label("Send question", "发送提问")}" disabled>↑</button>
            </form>
        </section>`;
    document.body.append(root);
    const $ = selector => root.querySelector(selector);
    const panel = $("#xs-panel");
    const launch = $(".xs-launch");
    const input = $("textarea");
    const scroller = $(".xs-scroll");
    const log = $(".xs-log");
    const status = $(".xs-status");
    const welcome = $(".xs-welcome");
    const illustration = $(".xs-illustration");
    const avatar = $(".xs-head .xs-portrait");
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let portrait;
    let loadingPortrait = false;
    let portraitFailed = false;
    let contextLost = false;
    const article = document.querySelector(".post-body");
    const readable = article || document.querySelector(".about-main, .hero-copy");
    const sessionKey = "xiaoshu:conversation:1";
    const pagePath = location.pathname;
    let turns = [];
    let selection = "";
    let busy = false;
    let activeRequest;

    function syncPortrait() {
        if (panel.hidden || document.hidden || reducedMotion.matches || contextLost) {
            portrait?.stop();
            canvas.parentElement?.classList.remove("xs-animated");
            return;
        }
        // Keep one player. The same face moves into the header when a conversation starts.
        const host = welcome.hidden ? avatar : illustration;
        if (host !== canvas.parentElement) {
            canvas.parentElement?.classList.remove("xs-animated");
            host.append(canvas);
        }
        if (portrait) {
            portrait.resize();
            portrait.advance(0);
            portrait.start();
            host.classList.add("xs-animated");
        } else if (!loadingPortrait && !portraitFailed) {
            void loadPortrait();
        }
    }

    async function loadPortrait() {
        loadingPortrait = true;
        let view;
        try {
            const { MochiView } = await import("/assets/vendor/mochi2d/mochi2d.min.js");
            if (panel.hidden || document.hidden || reducedMotion.matches) return;
            view = new MochiView(canvas, { autoStart: false, maxPixelRatio: 2, fit: 1, look: "off" });
            view.on("contextlost", () => { contextLost = true; syncPortrait(); });
            view.on("contextrestored", () => { contextLost = false; syncPortrait(); });
            const model = await view.load("/assets/xiaoshu-live2d/Xiaoshu.model3.json");
            // The exported Idle motion already animates both eyes and breathing.
            for (const effect of ["eyeBlink", "breath", "look", "idle"]) model.setEffect(effect, false);
            await model.startMotion("Idle", 0, { loop: true, priority: 3 });
            portrait = view;
        } catch {
            view?.dispose();
            contextLost = false;
            portraitFailed = true;
        } finally {
            loadingPortrait = false;
        }
        syncPortrait();
    }

    reducedMotion.addEventListener("change", syncPortrait);
    document.addEventListener("visibilitychange", syncPortrait);

    function localURL(value) {
        if (typeof value !== "string" || !value.trim()) return null;
        try {
            const url = new URL(value, location.origin);
            return url.origin === location.origin && ["https:", "http:"].includes(url.protocol)
                && !url.username && !url.password ? url.pathname + url.search + url.hash : null;
        } catch { return null; }
    }

    // Use the article's annotation resolver for one block, including native MathML and KaTeX.
    // For longer selections, walk the intersecting DOM and read each formula's TeX only once.
    function selectedText() {
        const current = document.getSelection();
        if (!readable || !current?.rangeCount || current.isCollapsed) return "";
        const range = current.getRangeAt(0);
        if (!readable.contains(range.commonAncestorContainer)) return "";
        const anchor = window.blogAnnotations?.selectTarget(current);
        if (anchor) return anchor.quote.slice(0, 2000);
        let text = "";
        function visit(node) {
            if (text.length >= 2000 || !range.intersectsNode(node)) return;
            if (node.nodeType === Node.TEXT_NODE) {
                const start = node === range.startContainer ? range.startOffset : 0;
                const end = node === range.endContainer ? range.endOffset : node.length;
                text += node.data.slice(start, end);
                return;
            }
            if (node.nodeType !== Node.ELEMENT_NODE
                || node.matches("script,style,nav,button,[hidden],[data-annotation-ui]")) return;
            if (node.matches(".inline-math,.display-math,math")) {
                const tex = node.querySelector('annotation[encoding="application/x-tex"]');
                if (tex) { text += "$" + tex.textContent + "$"; return; }
            }
            for (const child of node.childNodes) visit(child);
            if (node.matches("p,li,h1,h2,h3,h4,h5,h6,br,tr")) text += "\n";
        }
        visit(readable);
        return text.trim().slice(0, 2000);
    }

    // Capture before tapping the launcher or focusing the composer moves the browser selection.
    document.addEventListener("pointerdown", event => {
        if (root.contains(event.target)) selection = selectedText() || selection;
        else selection = "";
    }, true);
    document.addEventListener("selectionchange", () => {
        if (!root.contains(document.activeElement)) selection = selectedText();
    });

    function appendText(className, text) {
        const node = document.createElement("div");
        node.className = className;
        node.textContent = text;
        log.append(node);
        return node;
    }

    function displayReply(turn) {
        const reply = appendText("xs-reply", turn.answer);
        if (!turn.offline && window.blogAnnotations?.renderBody)
            window.blogAnnotations.renderBody(reply, turn.answer);
        const refs = document.createElement("div");
        refs.className = "xs-sources";
        for (const item of turn.sources || []) {
            const path = localURL(item?.url);
            if (!path || typeof item.title !== "string") continue;
            const link = document.createElement("a");
            link.href = path;
            link.textContent = item.title;
            link.addEventListener("click", () => showPanel(false));
            refs.append(link);
        }
        if (refs.childElementCount) reply.append(refs);
    }

    function syncControls() {
        $(".xs-send").disabled = busy || !input.value.trim();
        $(".xs-reset").hidden = turns.length === 0;
        $(".xs-reset").disabled = busy;
    }

    function save() {
        try { sessionStorage.setItem(sessionKey, JSON.stringify(turns)); } catch { /* Storage is optional. */ }
    }

    function displayHistory() {
        welcome.hidden = turns.length > 0;
        syncPortrait();
        log.replaceChildren();
        for (const turn of turns) {
            appendText("xs-question", turn.question);
            displayReply(turn);
        }
        if (!welcome.hidden) scroller.scrollTop = 0;
        syncControls();
    }

    try {
        const stored = JSON.parse(sessionStorage.getItem(sessionKey));
        if (Array.isArray(stored))
            turns = stored.filter(t => t && typeof t.question === "string" && typeof t.answer === "string"
                && Array.isArray(t.sources)).slice(-6);
    } catch { /* A new tab can start without history. */ }

    const intro = article ? "读到哪一步了？选中正文，再把你的问题告诉我。"
        : label("Hi, I’m Xiaoshu. I can help you find Mingshu’s writing or learn about his research.", "你好，我是晓书。想找明舒写过的文章，或是想认识他？");
    $(".xs-welcome p").textContent = intro;
    const prompts = article ? ["这篇文章从哪里开始读？", "这篇文章和哪篇相关？"]
        : label(["What projects are on the blog?", "What does Mingshu research?"], ["博客里有哪些项目？", "明舒在研究什么？"]);
    for (const question of prompts) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = question;
        button.onclick = () => { input.value = question; $(".xs-form").requestSubmit(); };
        $(".xs-prompts").append(button);
    }

    function scrollToEnd() { scroller.scrollTop = scroller.scrollHeight; }
    function showPanel(open) {
        panel.hidden = !open;
        launch.hidden = open;
        launch.setAttribute("aria-expanded", String(open));
        if (open) portraitFailed = false;
        syncPortrait();
        if (open) {
            selection = selectedText() || selection;
            input.focus({preventScroll:true});
            scroller.scrollTop = welcome.hidden ? scroller.scrollHeight : 0;
        } else launch.focus({preventScroll:true});
    }
    launch.onclick = () => showPanel(true);
    $(".xs-close").onclick = () => showPanel(false);
    root.addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) { event.preventDefault(); showPanel(false); }
    });
    $(".xs-reset").onclick = () => {
        turns = [];
        selection = "";
        input.value = "";
        status.textContent = "";
        save();
        displayHistory();
        input.focus();
    };
    input.addEventListener("input", syncControls);
    input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            if (!busy && input.value.trim()) $(".xs-form").requestSubmit();
        }
    });

    let endpoint;
    async function chatURL(signal) {
        if (endpoint !== undefined) return endpoint;
        const response = await fetch("/assets/xiaoshu-config.json", {signal, cache:"no-cache"});
        if (!response.ok) throw new Error(unavailable);
        const {endpoint: configured} = await response.json();
        if (!configured) return "";
        const url = new URL(configured, location.origin);
        if (url.protocol !== "https:" && !(url.origin === location.origin && url.protocol === "http:"))
            throw new Error(unavailable);
        return (endpoint = url.href);
    }

    const siteLinks = [{title:label("Blog projects", "博客项目目录"),url:"/blog/"},
        {title:label("About Mingshu", "关于明舒"),url:document.querySelector(".site-nav a[href$='/about/']")?.pathname || "/about/"}];
    async function publicReading(question, signal) {
        const response = await fetch("/blog/xiaoshu/catalog.json", {signal});
        if (!response.ok) throw new Error();
        const catalog = await response.json();
        const projects = catalog.projects;
        const profile = (english && catalog.profile.en) || catalog.profile;
        if (/明舒|研究方向|作者简介|个人经历|mingshu|the author/iu.test(question) && profile.text) {
            const excerpt = profile.intro || profile.text.trim().slice(0,170);
            return {text:label("From Mingshu’s profile\n", "个人介绍原文\n") + excerpt, sources:[{title:profile.title,url:profile.url}]};
        }
        if (/项目|目录|有哪些文章|\bprojects?\b/iu.test(question)) {
            return {text:label("Blog projects", "公开项目目录（" + projects.length + " 个项目）"),
                sources:projects.map(p => ({title:p.name + " · " + p.posts.length + label(p.posts.length === 1 ? " post" : " posts", " 篇"),url:p.url}))};
        }
        const pieces = question.toLowerCase().match(/[a-z0-9]{2,}/g) || [];
        // Match Chinese titles by overlapping character pairs as well as Latin words.
        for (const match of question.matchAll(/(?=([\u3400-\u9fff]{2}))/gu)) pieces.push(match[1]);
        const posts = projects.flatMap(project => project.posts);
        const current = posts.find(post => post.url === pagePath.replace(/index\.html$/, ""));
        const matches = posts.map(post => ({...post,
            score:pieces.filter(part => post.title.toLowerCase().includes(part)).length}))
            .filter(post => post.score).sort((a,b) => b.score - a.score);
        const found = [...(current ? [current] : []), ...matches.filter(post => post.url !== current?.url)].slice(0,3);
        return {text:found.length ? label("Start with these articles.", "可以先读这些原文。") : readingLinks,
            sources:found.length ? found : siteLinks};
    }

    function recentHistory() {
        return turns.filter(t => !t.offline).slice(-3).flatMap(t => {
            const context = [t.page ? "页面 " + t.page : "", t.selection ? "所选原文：" + t.selection.slice(0,300) : ""]
                .filter(Boolean).join("\n");
            return [{role:"user",content:[t.question,context].filter(Boolean).join("\n").slice(0,1000)},
                {role:"assistant",content:t.answer.slice(0,1000)}];
        });
    }

    $(".xs-form").addEventListener("submit", async event => {
        event.preventDefault();
        const question = input.value.trim();
        if (busy || !question) return;
        const turn = {question, page:pagePath, selection, sources:[]};
        selection = "";
        if (selectedText()) document.getSelection().removeAllRanges();
        input.value = "";
        busy = true;
        syncControls();
        welcome.hidden = true;
        syncPortrait();
        appendText("xs-question", question);
        status.textContent = label("Xiaoshu is looking through the site…", "晓书在翻阅资料…");
        scrollToEnd();
        activeRequest = new AbortController();
        const timer = setTimeout(() => activeRequest.abort(), 45000);
        let serviceMessage = unavailable;
        try {
            const url = await chatURL(activeRequest.signal);
            if (!url) { serviceMessage = label("AI chat is not connected yet.", "AI 问答尚未连接。"); throw new Error(); }
            const response = await fetch(url, {method:"POST", headers:{"Content-Type":"application/json"},
                body:JSON.stringify({question,page:pagePath,selection:turn.selection,history:recentHistory()}),
                signal:activeRequest.signal, credentials:"omit"});
            if (response.status === 429) serviceMessage = label("Please wait a moment before asking again.", "提问有些频繁，请稍后再试。");
            if (!response.ok) throw new Error();
            const body = await response.json();
            if (typeof body.answer !== "string" || !body.answer.trim()) throw new Error();
            turn.answer = body.answer;
            turn.sources = Array.isArray(body.sources) ? body.sources : [];
        } catch {
            turn.offline = true;
            const reading = await publicReading(question, AbortSignal.timeout(4000)).catch(() => ({
                text:readingLinks, sources:siteLinks
            }));
            turn.answer = serviceMessage + label("\nFrom the site · ", "\n站内资料 · ") + reading.text;
            turn.sources = reading.sources;
        } finally {
            clearTimeout(timer);
            busy = false;
        }
        turns = [...turns, turn].slice(-6);
        save();
        status.textContent = "";
        displayReply(turn);
        syncControls();
        scrollToEnd();
    });
    displayHistory();
})();
