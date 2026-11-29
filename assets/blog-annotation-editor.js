(() => {
    "use strict";

    const api = window.blogAnnotations;
    const tools = document.getElementById("annotation-author-tools");
    if (!api || !tools) return;

    const limit = 50;
    const records = new Map();
    const selected = new Set();
    const published = new Map(api.notes.map(note => [note.id, note]));
    const cards = new Map();
    let database;
    let publishing = false;
    let popupAbort;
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
    const queueButton = button("批注", () => {
        queue.hidden = !queue.hidden;
        drawQueue();
        if (!queue.hidden) checkPublication(true);
    });
    queueButton.setAttribute("aria-controls", "annotation-drafts");
    queueButton.setAttribute("aria-expanded", "false");
    const feedback = element("p", "annotation-feedback");
    feedback.setAttribute("role", "status");
    const queue = element("section", "annotation-queue");
    queue.id = "annotation-drafts";
    queue.tabIndex = -1;
    queue.setAttribute("aria-label", "本篇的批注");
    const rows = element("div");
    const publish = button("", () => publishSelected());
    const cancel = button("停止等待", () => popupAbort?.abort());
    cancel.hidden = true;
    const float = button("写批注", () => {
        if (selection) openComposer(newRecord(selection));
    }, "annotation-select");
    float.dataset.annotationUi = "";
    float.addEventListener("pointerdown", event => event.preventDefault());
    queue.append(rows, publish, cancel);
    tools.append(queueButton, feedback, queue);
    document.body.append(float);
    queue.hidden = float.hidden = true;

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
        const note = {id: record.targetId || record.id, anchor: record.anchor, body: record.body};
        if (record.targetId) note.baseBody = record.baseBody;
        return note;
    }

    function sameNote(record, note) {
        return !!note?.anchor && record.body === note.body &&
            ["kind", "block", "quote", "prefix", "suffix", "start"].every(k => record.anchor[k] === note.anchor[k]);
    }

    function isLive(record) {
        return record.stage === "live" || sameNote(record, published.get(record.targetId || record.id));
    }

    function conflict(record) {
        const latest = record.targetId && published.get(record.targetId);
        return latest && !isLive(record) && latest.body !== record.baseBody ? latest : null;
    }

    function pending(record) {
        return ["draft","prepared","queued"].includes(record.stage) && !isLive(record) && !conflict(record) && !!record.body.trim();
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
                    const row = {id: record.id, anchor: record.anchor, body: record.body, slug: api.slug, stage: record.stage,
                        runId: record.runId || null, revision: crypto.randomUUID(), updated: Date.now()};
                    if (record.targetId) Object.assign(row, {targetId: record.targetId, baseBody: record.baseBody});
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
        if (conflict(record)) return "线上版本已更新，需核对";
        if (record.stage === "submitted") return "已提交 GitHub，等待上线";
        if (record.task) return "正在保存";
        if (record.dirty) return "本机保存失败";
        if (record.stage === "queued") return "GitHub 已接收，等待构建";
        if (record.stage === "prepared") return "待发布，可重试";
        return record.revision ? "已存本机" : "待输入";
    }

    function makeMarker(record) {
        record.marker?.remove();
        record.marker = null;
        if (!record.body.trim() || cards.has(record.targetId) || (isLive(record) && cards.has(record.id))) return;
        const block = api.resolve(record.anchor);
        if (!block) return;
        const marker = button(state(record), () => openEntry(record), "annotation-draft-link");
        marker.dataset.annotationUi = "";
        record.marker = marker;
        api.insertAfterBlock(marker, block);
    }

    function updateSummary() {
        const count = [...records.values()].filter(r => pending(r) && r.stage !== "queued").length;
        queueButton.title = count ? "待发布 " + count + " 条" : "";
        queueButton.setAttribute("aria-expanded", String(!queue.hidden));
        queueButton.disabled = publishing;
        cancel.hidden = !popupAbort;
        if (composition) {
            const {record, card, input, status, retry, fork, publishOne, latestText, rebase, done} = composition;
            const latest = conflict(record);
            latestText.hidden = rebase.hidden = !latest;
            if (latest) latestText.textContent = "最新公开内容：" + latest.body;
            rebase.disabled = publishing || !!record.task;
            input.readOnly = publishing || record.stage !== "draft" || !!latest;
            status.textContent = state(record);
            retry.hidden = !record.dirty || !!record.task;
            fork.hidden = publishing || !!latest || isLive(record) || !["prepared","queued"].includes(record.stage);
            const canPublish = pending(record);
            publishOne.hidden = !canPublish && !(card && record.stage === "draft" && !latest);
            publishOne.textContent = record.stage === "queued" ? "重试发布…" : record.targetId ? "发布修改…" : "发布此条…";
            publishOne.disabled = !canPublish || publishing || !!record.task || record.dirty;
            done.disabled = !!card && publishing;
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
        const list = [...records.values()].filter(r => r.targetId
            ? !isLive(r) : r.body.trim() && !published.has(r.id)).sort((a, b) => b.updated - a.updated);
        const editing = new Set(list.map(r => r.targetId));
        for (const note of published.values()) {
            if (!editing.has(note.id)) list.push({...note, stage: "live"});
        }
        const keepFocus = rows.contains(document.activeElement) ? document.activeElement.dataset.focusKey : null;
        rows.replaceChildren();
        if (!list.length) rows.append(element("p", "", "选中正文后点「写批注」，或直接点公式。草稿保存在当前浏览器，发布时会弹窗验证作者身份。"));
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
                    drawQueue();
                });
                row.append(box);
            }
            const label = record.body.replace(/\s+/g, " ").slice(0, 90) || "继续编辑批注";
            const link = button(label, () => openEntry(record));
            link.disabled = publishing;
            link.dataset.focusKey = "edit-" + key;
            row.append(link, element("span", "annotation-note-state", state(record)));
            if (record.stage === "queued" && record.runId) {
                const progress = element("a", "", "查看构建");
                progress.href = "https://github.com/zhaimingshuzms/zhaimingshuzms.github.io/actions/runs/" + record.runId;
                progress.target = "_blank";
                progress.rel = "noopener noreferrer";
                row.append(progress);
            }
            rows.append(row);
        }
        const count = list.filter(r => pending(r) && selected.has(r.id)).length;
        publish.hidden = !list.some(pending);
        publish.textContent = "发布所选批注" + "（" + count + " 条）";
        publish.disabled = !count || publishing;
        if (keepFocus) [...rows.querySelectorAll("[data-focus-key]")].find(el => el.dataset.focusKey === keepFocus)?.focus({preventScroll:true});
    }

    function closeComposer() {
        if (!composition) return;
        const {record, card, fields} = composition;
        if (card) {
            if (fields.contains(feedback)) {
                queue.before(feedback);
                queue.append(cancel);
            }
            card.panel.classList.remove("annotation-compose");
            card.body.hidden = card.edit.hidden = false;
        }
        fields.remove();
        composition = null;
        if (!record.revision && !record.task && (!record.body || record.body === record.baseBody)) records.delete(record.id);
        else makeMarker(record);
    }

    function openEntry(record) {
        if (isLive(record)) editPublished(published.get(record.targetId || record.id) || content(record));
        else openComposer(record);
    }

    async function editPublished(note) {
        await draftsReady;
        if (publishing) return;
        note = published.get(note.id) || note;
        const existing = [...records.values()].filter(r => r.targetId === note.id && !isLive(r))
            .sort((a, b) => b.updated - a.updated)[0];
        if (existing) return openComposer(existing);
        const record = newRecord(note.anchor);
        Object.assign(record, {targetId: note.id, baseBody: note.body, body: note.body});
        openComposer(record);
    }

    function openComposer(record) {
        if (publishing) return;
        closeComposer();
        records.set(record.id, record);
        selection = null;
        float.hidden = true;
        document.getSelection()?.removeAllRanges();
        const card = cards.get(record.targetId);
        const fields = element(card ? "div" : "section");
        if (card) {
            if (card.panel.hidden) card.marker.click();
            card.panel.classList.add("annotation-compose");
            card.body.hidden = card.edit.hidden = true;
            card.body.after(fields);
        } else {
            fields.className = "annotation-compose";
            fields.dataset.annotationUi = "";
            fields.setAttribute("aria-label", "编辑批注");
            const quote = element("blockquote");
            api.renderBody(quote, record.anchor.kind === "math" ? "$" + record.anchor.quote + "$" : record.anchor.quote);
            fields.append(quote);
            const block = api.resolve(record.anchor);
            if (block) api.insertAfterBlock(fields, block); else tools.after(fields);
        }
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
            if (card) {
                input.hidden = !preview.hidden;
                previewToggle.textContent = preview.hidden ? "预览" : "返回编辑";
                if (preview.hidden) input.focus();
            }
            previewToggle.setAttribute("aria-expanded", String(!preview.hidden));
        });
        previewToggle.setAttribute("aria-expanded", "false");
        const retry = button("重试保存", () => save(record));
        const latestText = element("p", "annotation-body");
        const rebase = button("核对后继续编辑", () => {
            const latest = conflict(record);
            if (!latest) return;
            record.baseBody = latest.body;
            record.anchor = latest.anchor;
            record.stage = "draft";
            record.runId = null;
            selected.add(record.id);
            save(record);
            updateSummary();
            input.focus();
        });
        const fork = button(record.targetId ? "继续修改" : "另存为新草稿", () => {
            if (record.targetId) {
                record.stage = "draft";
                record.runId = null;
                save(record);
                updateSummary();
                input.focus();
                return;
            }
            const copy = newRecord(record.anchor);
            copy.body = record.body;
            selected.delete(record.id);
            selected.add(copy.id);
            openComposer(copy);
            save(copy);
        });
        const publishOne = button("发布此条…", () => {
            selected.clear();
            selected.add(record.id);
            if (card) {
                fields.append(feedback);
                actions.append(cancel);
            } else {
                queue.hidden = false;
                drawQueue();
                queue.focus();
            }
            publishSelected();
        });
        const done = button(card ? "返回阅读" : "收起", () => {
            closeComposer();
            (card?.edit || record.marker || queueButton).focus({preventScroll:true});
        });
        const actions = element("div", "annotation-actions");
        actions.append(previewToggle, retry, rebase, fork, publishOne, done, status);
        fields.append(latestText, input);
        if (card) fields.append(preview, actions); else fields.append(actions, preview);
        composition = {record, card, fields, input, status, retry, fork, publishOne, latestText, rebase, done};
        input.value = record.body;
        input.addEventListener("input", () => {
            record.body = input.value;
            if (!preview.hidden) api.renderBody(preview, record.body);
            if (record.body.trim()) selected.add(record.id); else selected.delete(record.id);
            save(record);
            updateSummary();
        });
        updateSummary();
        input.focus();
    }

    async function restoreDrafts() {
        try {
            for (const row of await readRows()) {
                if (records.has(row.id)) continue;
                const record = hydrate(row);
                records.set(row.id, record);
                if (record.stage !== "live" && isLive(record)) {
                    record.stage = "live";
                    await save(record);
                }
                if (pending(record) && record.stage !== "queued") selected.add(row.id);
                makeMarker(record);
            }
        } catch {
            feedback.textContent = "暂时无法读取本机草稿。请允许浏览器使用站点存储，然后刷新文章。";
        }
        refresh();
        if ([...records.values()].some(r => ["queued","submitted"].includes(r.stage) && !isLive(r))) watchPublication();
    }

    let selectionFrame = 0;
    function trackSelection() {
        if (publishing || selectionFrame) return;
        selectionFrame = requestAnimationFrame(() => {
            selectionFrame = 0;
            if (publishing || document.activeElement === float) return;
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
        if (publishing || event.target.closest("[data-annotation-ui], a, button")) return;
        if (!document.getSelection()?.isCollapsed) return;
        const formula = api.isFormula(event.target);
        if (!formula) return;
        const anchor = api.selectTarget(null, formula);
        if (anchor) openComposer(newRecord(anchor));
    });
    document.addEventListener("keydown", event => {
        if (!publishing && event.altKey && event.key === "Enter" && selection) {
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

    async function publishSelected() {
        if (publishing) return;
        const batch = [...records.values()].filter(r => selected.has(r.id) && pending(r));
        if (!batch.length) return;
        if (batch.length > limit) { feedback.textContent = "每次最多发布 50 条，请分批勾选。"; return; }
        if (batch.some(r => r.task || r.dirty)) { feedback.textContent = "请先完成本机保存，再发布。"; return; }
        const notes = batch.map(content);
        if (new Set(notes.map(note => note.id)).size !== notes.length) {
            feedback.textContent = "请为每条批注只选择一个要发布的版本。";
            return;
        }
        publishing = true;
        if (!api.publishOrigin) popupAbort = new AbortController();
        float.hidden = true;
        drawQueue();
        feedback.textContent = "请在弹窗中验证作者身份，批注将自动提交。";
        async function reserve() {
            const saved = await Promise.all(batch.map(record => {
                if (["prepared","queued"].includes(record.stage)) return true;
                record.stage = "prepared";
                return save(record);
            }));
            if (!saved.every(Boolean)) throw new Error("发布版本尚未存妥，请重试本机保存。");
        }
        try {
            if (popupAbort) {
                const run = await window.publishBlogAnnotationBatch({slug:api.slug, notes}, reserve, popupAbort.signal);
                const stored = await Promise.all(batch.map(record => {
                    record.stage = "queued";
                    record.runId = /^[1-9][0-9]{0,17}$/.test(run || "") ? String(run) : null;
                    selected.delete(record.id);
                    return save(record);
                }));
                feedback.textContent = stored.every(Boolean) ? "GitHub 已接收批注，正在等待构建。" : "GitHub 已接收批注，本机状态尚未存妥。";
                watchPublication();
                return;
            }
            const token = await authenticate();
            await reserve();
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
            if (!Array.isArray(result.ids) || !notes.every(n => result.ids.includes(n.id))) throw new Error("服务器尚未确认全部批注，请稍后重试。");
            const saved = await Promise.all(batch.map(record => {
                record.stage = "submitted";
                selected.delete(record.id);
                return save(record);
            }));
            feedback.textContent = saved.every(Boolean) ? "已提交 GitHub，等待博客部署。" : "已提交 GitHub；本机状态尚未保存。";
            watchPublication();
        } catch (error) {
            feedback.textContent = error instanceof TypeError || error.name === "TimeoutError" ?
                "网络中断或服务暂时不可用。草稿仍在本机，可以重试。" : error.message;
        } finally {
            publishing = false;
            popupAbort = null;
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
        const waiting = unseen.filter(r => ["prepared","queued"].includes(r.stage) && !isLive(r));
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
        const matched = waiting.filter(r => ["prepared","queued"].includes(r.stage) && sameNote(r, committed.get(r.targetId || r.id)));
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
        if (!document.hasFocus() || document.hidden || !navigator.onLine) return;
        checkRepository ||= alsoRepository;
        if (checking) return;
        const unseen = [...records.values()].filter(r => ["prepared","queued","submitted"].includes(r.stage) && !isLive(r));
        if (!unseen.length) return;
        checking = true;
        try {
            const response = await fetch(location.pathname, {cache:"no-store", signal: AbortSignal.timeout(15000)});
            if (!response.ok) return;
            const doc = new DOMParser().parseFromString(await response.text(), "text/html");
            const raw = doc.getElementById("blog-annotation-data")?.textContent;
            const data = raw && JSON.parse(raw);
            if (data?.slug !== api.slug || !Array.isArray(data.notes)) return;
            for (const note of data.notes) {
                const previous = published.get(note.id);
                published.set(note.id, note);
                if (!previous || previous.body === note.body) continue;
                const original = api.notes.find(n => n.id === note.id);
                if (original) {
                    original.body = note.body;
                    const body = document.getElementById("annotation-" + note.id)?.querySelector(".annotation-body");
                    if (body?.hasChildNodes()) api.renderBody(body, note.body);
                }
            }
            const matched = unseen.filter(isLive);
            if (matched.length) {
                await Promise.all(matched.map(r => {
                    selected.delete(r.id);
                    r.stage = "live";
                    return save(r);
                }));
                matched.forEach(makeMarker);
                if (composition?.card && matched.includes(composition.record)) {
                    const {card, fields} = composition;
                    const returnFocus = fields.contains(document.activeElement);
                    closeComposer();
                    if (returnFocus && !card.panel.hidden) card.edit.focus({preventScroll:true});
                }
                feedback.textContent = matched.every(r => r.targetId) ? "修改已上线。" : "批注已上线，刷新文章可查看公开标记。";
                drawQueue();
            }
            refresh();
            if (checkRepository || unseen.some(r => r.stage === "queued")) {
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
    const draftsReady = restoreDrafts();
    for (const note of api.notes) {
        const panel = document.getElementById("annotation-" + note.id);
        if (!panel) continue;
        const marker = document.querySelector('.annotation-marker[aria-controls="' + panel.id + '"]');
        const edit = button("编辑批注", () => editPublished(note));
        const card = {panel, marker, edit, body: panel.querySelector(".annotation-body")};
        cards.set(note.id, card);
        panel.append(edit);
        marker.addEventListener("click", () => {
            if (panel.hidden && composition?.card === card && !publishing) closeComposer();
        });
    }
})();
