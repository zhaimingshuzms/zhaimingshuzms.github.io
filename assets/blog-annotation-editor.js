(() => {
    "use strict";

    const api = window.blogAnnotations;
    const tools = document.getElementById("annotation-author-tools");
    if (!api || !tools) return;

    const enter = new URLSearchParams(location.search).get("annotate") === "1";
    let knownAuthor = enter;
    try {
        if (enter) localStorage.setItem("blog-annotation-author", "1");
        knownAuthor ||= localStorage.getItem("blog-annotation-author") === "1";
    } catch { /* The explicit author URL also works with preferences disabled. */ }
    if (!knownAuthor) return;

    const limit = 50;
    const records = new Map();
    const selected = new Set();
    const published = new Map(api.notes.map(note => [note.id, note]));
    let database;
    let loaded = false;
    let active = false;
    let publishing = false;
    let login;
    let composition;
    let selection;
    let watchUntil = 0;
    let checking = false;
    let checkRepository = false;
    let checkTimer;

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function button(label, handler, className) {
        const node = element("button", className, label);
        node.type = "button";
        node.addEventListener("click", handler);
        return node;
    }

    tools.dataset.annotationUi = "";
    const toggle = button("作者批注", () => setMode(!active));
    toggle.setAttribute("aria-expanded", "false");
    const controls = element("div", "annotation-actions");
    const queueButton = button("批注列表", () => {
        queue.hidden = !queue.hidden;
        drawQueue();
        if (!queue.hidden) checkPublication(true);
    });
    const feedback = element("p", "annotation-feedback");
    feedback.setAttribute("role", "status");
    const queue = element("section", "annotation-queue");
    queue.setAttribute("aria-label", "本篇批注");
    const rows = element("div");
    const publish = button("", () => publishSelected());
    const manualPublish = button("改用 GitHub 网页发布", () => publishSelected(true));
    manualPublish.hidden = true;
    const handoff = element("div", "annotation-handoff");
    const float = button("写批注", () => {
        if (selection) openComposer(newRecord(selection));
    }, "annotation-select");
    float.dataset.annotationUi = "";
    float.addEventListener("pointerdown", event => event.preventDefault());
    controls.append(queueButton);
    queue.append(rows, publish, manualPublish, handoff);
    tools.append(toggle, controls, feedback, queue);
    document.body.append(float);
    controls.hidden = feedback.hidden = queue.hidden = float.hidden = true;

    function db() {
        if (database) return database;
        database = new Promise((resolve, reject) => {
            const request = indexedDB.open("blog-author-annotations", 1);
            request.onupgradeneeded = () => {
                request.result.createObjectStore("notes", {keyPath: "id"}).createIndex("slug", "slug");
            };
            request.onsuccess = () => {
                const handle = request.result;
                handle.onversionchange = () => { handle.close(); database = undefined; };
                resolve(handle);
            };
            request.onerror = () => reject(request.error);
        }).catch(error => { database = undefined; throw error; });
        return database;
    }

    async function readRows() {
        const handle = await db();
        return new Promise((resolve, reject) => {
            const request = handle.transaction("notes").objectStore("notes").index("slug").getAll(api.slug);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function content(record) {
        return {id: record.id, anchor: record.anchor, body: record.body};
    }

    function sameNote(record, note) {
        return !!note?.anchor && record.body === note.body &&
            ["kind", "block", "quote", "prefix", "suffix", "start"].every(k => record.anchor[k] === note.anchor[k]);
    }

    function isLive(record) {
        return record.stage === "live" || sameNote(record, published.get(record.id));
    }

    function pending(record) {
        return (record.stage === "draft" || record.stage === "prepared") && !isLive(record) && !!record.body.trim();
    }

    function hydrate(row) {
        return {...row, dirty: false, task: null, marker: null};
    }

    function newRecord(anchor) {
        return hydrate({id: crypto.randomUUID(), slug: api.slug, anchor, body: "", stage: "draft",
            revision: null, updated: Date.now()});
    }

    // Compare revisions inside the write transaction. Concurrent edits to one local draft
    // are kept as separate drafts instead of silently replacing text from another tab.
    async function storeRow(record, payload) {
        const handle = await db();
        return new Promise((resolve, reject) => {
            const tx = handle.transaction("notes", "readwrite");
            const store = tx.objectStore("notes");
            let other;
            const current = store.get(payload.id);
            current.onsuccess = () => {
                if ((current.result?.revision || null) !== record.revision) {
                    if (payload.stage !== "draft") { tx.abort(); return; }
                    other = current.result;
                    payload.id = crypto.randomUUID();
                }
                store.put(payload);
            };
            tx.oncomplete = () => resolve(other);
            tx.onabort = () => reject(tx.error || new Error("另一标签页已更新这条批注"));
        });
    }

    function save(record) {
        record.dirty = true;
        if (record.task) return record.task;
        record.task = (async () => {
            try {
                while (record.dirty) {
                    record.dirty = false;
                    const row = {...content(record), slug: api.slug, stage: record.stage,
                        revision: crypto.randomUUID(), updated: Date.now()};
                    const other = await storeRow(record, row);
                    if (row.id !== record.id) {
                        records.delete(record.id);
                        if (selected.delete(record.id)) selected.add(row.id);
                        record.id = row.id;
                        records.set(row.id, record);
                        if (other) records.set(other.id, hydrate(other));
                        feedback.textContent = "另一标签页也修改了草稿，两份内容都已保留。";
                    }
                    record.revision = row.revision;
                    record.updated = row.updated;
                }
                return true;
            } catch {
                record.dirty = true;
                feedback.textContent = "草稿尚未写入本机。请保留此页并重试保存。";
                return false;
            } finally {
                record.task = null;
                refresh();
            }
        })();
        return record.task;
    }

    function state(record) {
        if (isLive(record)) return "已上线";
        if (record.stage === "submitted") return "已提交 GitHub，等待上线";
        if (record.task) return "正在保存";
        if (record.dirty) return "本机保存失败";
        if (record.stage === "prepared") return "待 GitHub 确认，可重试";
        return record.revision ? "已存本机" : "待输入";
    }

    function makeMarker(record) {
        record.marker?.remove();
        record.marker = null;
        if (!active || !record.body.trim() || (isLive(record) && api.notes.some(n => n.id === record.id))) return;
        const block = api.resolve(record.anchor);
        if (!block) return;
        const marker = button(state(record), () => openComposer(record), "annotation-draft-link");
        marker.dataset.annotationUi = "";
        record.marker = marker;
        api.insertAfterBlock(marker, block);
    }

    function updateSummary() {
        const count = [...records.values()].filter(pending).length;
        queueButton.textContent = count ? "批注列表 · 待发布 " + count + " 条" : "批注列表";
        queueButton.setAttribute("aria-expanded", String(!queue.hidden));
        toggle.disabled = publishing;
        if (composition) {
            const {record, input, status, retry, fork} = composition;
            input.readOnly = publishing || isLive(record) || record.stage !== "draft";
            status.textContent = state(record);
            retry.hidden = !record.dirty || !!record.task;
            fork.hidden = publishing || isLive(record) || record.stage !== "prepared";
        }
    }

    function refresh() {
        updateSummary();
        if (!queue.hidden) drawQueue();
        for (const record of records.values()) if (record.marker) record.marker.textContent = state(record);
        if (composition && !composition.record.marker && composition.record.revision) makeMarker(composition.record);
    }

    function drawQueue() {
        updateSummary();
        if (queue.hidden) return;
        const list = [...records.values()].filter(r => r.body.trim()).sort((a, b) => b.updated - a.updated);
        const keepFocus = rows.contains(document.activeElement) ? document.activeElement.dataset.focusKey : null;
        rows.replaceChildren();
        if (!list.length) rows.append(element("p", "", "本篇还没有本机批注。"));
        for (const record of list) {
            const row = element("div", "annotation-queue-item");
            const key = record.id;
            if (pending(record)) {
                const box = element("input");
                box.type = "checkbox";
                box.checked = selected.has(key);
                box.disabled = publishing;
                box.dataset.focusKey = "pick-" + key;
                box.setAttribute("aria-label", "选中批注：" + record.body.slice(0, 65));
                box.addEventListener("change", () => {
                    if (box.checked) selected.add(key); else selected.delete(key);
                    handoff.replaceChildren();
                    drawQueue();
                });
                row.append(box);
            }
            const link = button(record.body.replace(/\s+/g, " ").slice(0, 90), () => openComposer(record));
            link.disabled = publishing;
            link.dataset.focusKey = "edit-" + key;
            row.append(link, element("span", "annotation-note-state", state(record)));
            rows.append(row);
        }
        const count = list.filter(r => pending(r) && selected.has(r.id)).length;
        publish.textContent = (api.publishOrigin ? "发布到公开仓库" : "准备在 GitHub 发布") + "（" + count + " 条）";
        publish.disabled = !count || publishing;
        manualPublish.disabled = publish.disabled;
        if (keepFocus) [...rows.querySelectorAll("[data-focus-key]")].find(el => el.dataset.focusKey === keepFocus)?.focus({preventScroll:true});
    }

    function closeComposer() {
        if (!composition) return;
        const record = composition.record;
        composition.panel.remove();
        composition = null;
        if (!record.revision && !record.task && !record.body) records.delete(record.id);
        else makeMarker(record);
    }

    function openComposer(record) {
        if (!active || publishing) return;
        closeComposer();
        records.set(record.id, record);
        selection = null;
        float.hidden = true;
        document.getSelection()?.removeAllRanges();
        const panel = element("section", "annotation-compose");
        panel.dataset.annotationUi = "";
        panel.setAttribute("aria-label", "编辑批注");
        const quote = element("blockquote");
        api.renderBody(quote, record.anchor.kind === "math" ? "$" + record.anchor.quote + "$" : record.anchor.quote);
        const input = element("textarea");
        input.rows = 3;
        input.maxLength = 8000;
        input.setAttribute("aria-label", "批注内容");
        input.placeholder = "写下批注，公式可用 $…$";
        const status = element("span", "annotation-note-state");
        status.setAttribute("role", "status");
        const preview = element("div", "annotation-preview");
        preview.hidden = true;
        const previewToggle = button("预览", () => {
            preview.hidden = !preview.hidden;
            if (!preview.hidden) api.renderBody(preview, input.value);
            previewToggle.setAttribute("aria-expanded", String(!preview.hidden));
        });
        previewToggle.setAttribute("aria-expanded", "false");
        const retry = button("重试保存", () => save(record));
        const fork = button("另存为新草稿", () => {
            const copy = newRecord(record.anchor);
            copy.body = record.body;
            selected.delete(record.id);
            selected.add(copy.id);
            handoff.replaceChildren();
            openComposer(copy);
            save(copy);
        });
        const done = button("收起", () => { closeComposer(); (record.marker || toggle).focus(); });
        const actions = element("div", "annotation-actions");
        actions.append(previewToggle, retry, fork, done, status);
        panel.append(quote, input, actions, preview);
        composition = {record, panel, input, status, retry, fork};
        input.value = record.body;
        input.addEventListener("input", () => {
            record.body = input.value;
            handoff.replaceChildren();
            if (!preview.hidden) api.renderBody(preview, record.body);
            if (record.body.trim()) selected.add(record.id); else selected.delete(record.id);
            save(record);
            updateSummary();
        });
        const block = api.resolve(record.anchor);
        if (block) api.insertAfterBlock(panel, block); else tools.after(panel);
        updateSummary();
        input.focus();
    }

    async function setMode(on) {
        if (publishing) return;
        active = on;
        toggle.textContent = on ? "退出作者模式" : "作者批注";
        toggle.setAttribute("aria-expanded", String(on));
        controls.hidden = feedback.hidden = !on;
        feedback.textContent = "选中文字或点击整条公式，再写批注。草稿保存在此浏览器。";
        queue.hidden = float.hidden = true;
        handoff.replaceChildren();
        selection = null;
        if (!on) closeComposer();
        if (on && !loaded) {
            try {
                const saved = await readRows();
                for (const row of saved) if (!records.has(row.id)) {
                    const record = hydrate(row);
                    records.set(row.id, record);
                    if (pending(record)) selected.add(row.id);
                }
                loaded = true;
            } catch { feedback.textContent = "此浏览器暂时无法读取本地草稿。请检查站点存储，然后重新打开作者模式。"; }
        }
        for (const record of records.values()) makeMarker(record);
        refresh();
        if (on && [...records.values()].some(r => r.stage === "submitted" && !isLive(r))) watchPublication();
    }

    let selectionFrame = 0;
    function trackSelection() {
        if (!active || publishing || selectionFrame) return;
        selectionFrame = requestAnimationFrame(() => {
            selectionFrame = 0;
            if (!active || publishing || document.activeElement === float) return;
            const current = document.getSelection();
            const anchor = current?.rangeCount && !current.isCollapsed ? api.selectTarget(current) : null;
            selection = anchor || null;
            float.hidden = !selection;
            if (!selection) return;
            const rect = current.getRangeAt(0).getBoundingClientRect();
            const width = document.documentElement.clientWidth, height = document.documentElement.clientHeight;
            if (rect.bottom < 0 || rect.top > height) { float.hidden = true; return; }
            const left = Math.max(4, Math.min(rect.left, width - float.offsetWidth - 4));
            const top = rect.top > float.offsetHeight + 10 ? rect.top - float.offsetHeight - 5 :
                Math.max(4, Math.min(rect.bottom + 5, height - float.offsetHeight - 4));
            float.style.left = left + "px";
            float.style.top = top + "px";
        });
    }
    document.addEventListener("selectionchange", trackSelection);
    window.addEventListener("resize", trackSelection);
    window.addEventListener("scroll", trackSelection, {passive:true, capture:true});
    document.querySelector(".post-body").addEventListener("click", event => {
        if (!active || publishing || event.target.closest("[data-annotation-ui], a, button")) return;
        if (!document.getSelection()?.isCollapsed) return;
        const formula = api.isFormula(event.target);
        if (!formula) return;
        const anchor = api.selectTarget(null, formula);
        if (anchor) openComposer(newRecord(anchor));
    });
    document.addEventListener("keydown", event => {
        if (active && !publishing && event.altKey && event.key === "Enter" && selection) {
            event.preventDefault();
            openComposer(newRecord(selection));
        }
    });
    window.addEventListener("beforeunload", event => {
        if (![...records.values()].some(r => r.task || r.dirty)) return;
        event.preventDefault();
        event.returnValue = true;
    });

    function authenticate() {
        if (login && login.expiresAt > Date.now() + 10000) return Promise.resolve(login.token);
        const origin = api.publishOrigin;
        const channel = crypto.randomUUID();
        const url = new URL("/auth/start", origin);
        url.searchParams.set("channel", channel);
        const popup = window.open(url.href, "_blank", "popup,width=640,height=720");
        if (!popup) return Promise.reject(new Error("请允许 GitHub 登录弹窗后重试。"));
        return new Promise((resolve, reject) => {
            const deadline = Date.now() + 300000;
            const timer = setInterval(() => {
                if (popup.closed || Date.now() >= deadline) finish(null, "登录已结束，可再次发布。");
            }, 750);
            function finish(token, error) {
                clearInterval(timer);
                window.removeEventListener("message", receive);
                if (!popup.closed) popup.close();
                if (error) reject(new Error(error)); else resolve(token);
            }
            function receive(event) {
                const data = event.data;
                if (event.origin !== origin || event.source !== popup || data?.type !== "blog-annotation-auth" || data.channel !== channel) return;
                if (typeof data.token !== "string" || !data.token || !Number.isFinite(data.expiresAt) || data.expiresAt <= Date.now()) {
                    finish(null, "GitHub 登录未成功。请使用博客作者账号重试。"); return;
                }
                login = {token:data.token, expiresAt:data.expiresAt};
                finish(data.token);
            }
            window.addEventListener("message", receive);
        });
    }

    async function publishSelected(manual = false) {
        if (!active || publishing) return;
        const batch = [...records.values()].filter(r => selected.has(r.id) && pending(r));
        if (!batch.length) return;
        if (batch.length > limit) { feedback.textContent = "每次最多发布 50 条，请分批勾选。"; return; }
        if (batch.some(r => r.task || r.dirty)) { feedback.textContent = "请先完成本机保存，再发布。"; return; }
        const useHandoff = manual || !api.publishOrigin;
        if (useHandoff && !window.blogAnnotationHandoff.fits({slug:api.slug, notes:batch.map(content)})) {
            feedback.textContent = "这批内容超过 GitHub 表单长度，请减少所选条数后分批发布。";
            return;
        }
        handoff.replaceChildren();
        publishing = true;
        float.hidden = true;
        drawQueue();
        feedback.textContent = useHandoff ? "正在保存所选批注的发布版本…" : "正在验证发布身份…";
        try {
            const token = useHandoff ? null : await authenticate();
            // Once a payload can leave this device, its UUID and contents must stay
            // together. Keep the snapshot even when the browser never sees the response.
            const reserved = await Promise.all(batch.map(record => {
                if (record.stage === "prepared") return true;
                record.stage = "prepared";
                return save(record);
            }));
            if (!reserved.every(Boolean)) throw new Error("发布版本尚未存妥。请保留此页，重试本机保存。");
            const notes = batch.map(content);
            if (useHandoff) {
                window.blogAnnotationHandoff({slug:api.slug, notes, container:handoff});
                feedback.textContent = "所选内容已准备好，在 GitHub 确认后才会公开。";
                watchPublication();
                return;
            }
            feedback.textContent = "正在提交到 GitHub…";
            const response = await fetch(new URL("/publish", api.publishOrigin), {
                method: "POST", mode: "cors", credentials: "omit", redirect: "error",
                headers: {"Content-Type":"application/json", Authorization:"Bearer " + token},
                body: JSON.stringify({slug:api.slug, notes}),
                signal: AbortSignal.timeout(45000),
            });
            if (response.status === 401) { login = null; throw new Error("登录已过期，请重新点击发布。"); }
            if (response.status === 409) throw new Error("GitHub 检测到版本冲突。已保留本机草稿，请核对后重试。");
            if (!response.ok) throw new Error("GitHub 提交未确认，草稿仍在本机，可以重试。");
            const result = await response.json();
            if (!Array.isArray(result.ids) || !batch.every(r => result.ids.includes(r.id))) throw new Error("服务器尚未确认全部批注，请稍后重试。");
            const saved = await Promise.all(batch.map(record => {
                record.stage = "submitted";
                selected.delete(record.id);
                return save(record);
            }));
            feedback.textContent = saved.every(Boolean) ? "已提交 GitHub，等待博客部署。" : "已提交 GitHub；本机状态尚未保存。";
            watchPublication();
        } catch (error) {
            if (api.publishOrigin) manualPublish.hidden = false;
            feedback.textContent = error instanceof TypeError || error.name === "TimeoutError" ?
                "网络中断或服务暂时不可用。草稿仍在本机，可以重试。" : error.message;
        } finally {
            publishing = false;
            batch.forEach(makeMarker);
            drawQueue();
        }
    }

    function watchPublication() {
        watchUntil = Date.now() + 300000;
        clearTimeout(checkTimer);
        checkTimer = setTimeout(checkPublication, 10000);
    }

    async function confirmInRepository(unseen) {
        const waiting = unseen.filter(r => r.stage === "prepared" && !isLive(r));
        if (!waiting.length) return;
        const repo = "https://api.github.com/repos/zhaimingshuzms/zhaimingshuzms.github.io";
        const url = repo + "/contents/_blog/annotations/" + encodeURIComponent(api.slug) + ".json?ref=main";
        const response = await fetch(url, {
            headers: {Accept: "application/vnd.github.raw+json"}, credentials: "omit",
            cache: "no-store", signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) return;
        const data = await response.json();
        if (data?.version !== 1 || !Array.isArray(data.notes)) return;
        const committed = new Map(data.notes.map(note => [note.id, note]));
        const matched = waiting.filter(r => r.stage === "prepared" && sameNote(r, committed.get(r.id)));
        if (!matched.length) return;
        await Promise.all(matched.map(r => {
            selected.delete(r.id);
            r.stage = "submitted";
            return save(r);
        }));
        feedback.textContent = "已在 GitHub 找到所提交的批注，等待博客部署。";
        watchPublication();
        drawQueue();
    }

    async function checkPublication(alsoRepository = false) {
        if (!active || !document.hasFocus() || document.hidden || !navigator.onLine) return;
        checkRepository ||= alsoRepository;
        if (checking) return;
        const unseen = [...records.values()].filter(r => (r.stage === "prepared" || r.stage === "submitted") && !isLive(r));
        if (!unseen.length) return;
        checking = true;
        try {
            const response = await fetch(location.pathname, {cache:"no-store", signal: AbortSignal.timeout(15000)});
            if (!response.ok) return;
            const doc = new DOMParser().parseFromString(await response.text(), "text/html");
            const raw = doc.getElementById("blog-annotation-data")?.textContent;
            const data = raw && JSON.parse(raw);
            if (data?.slug !== api.slug || !Array.isArray(data.notes)) return;
            for (const note of data.notes) published.set(note.id, note);
            const matched = unseen.filter(isLive);
            if (matched.length) {
                await Promise.all(matched.map(r => {
                    selected.delete(r.id);
                    r.stage = "live";
                    return save(r);
                }));
                matched.forEach(makeMarker);
                feedback.textContent = "批注已上线，刷新文章可查看公开标记。";
                drawQueue();
            }
            if (checkRepository) {
                checkRepository = false;
                await confirmInRepository(unseen);
            }
        } catch { /* Network and old cached pages are retried while a publication is pending. */ }
        finally {
            checking = false;
            clearTimeout(checkTimer);
            if (Date.now() < watchUntil) checkTimer = setTimeout(checkPublication, 15000);
        }
    }
    window.addEventListener("online", () => checkPublication());
    window.addEventListener("focus", () => checkPublication(true));
    document.addEventListener("visibilitychange", () => { if (!document.hidden) checkPublication(true); });
    if (enter) setMode(true);
})();
