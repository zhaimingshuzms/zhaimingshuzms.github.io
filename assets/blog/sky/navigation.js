(() => {
    "use strict";
    const $ = (s, base = document) => base.querySelector(s);
    const $$ = (s, base = document) => Array.from(base.querySelectorAll(s));
    const body = document.body;

    const search = $("#blogSearch"),
        query = $("#blogQuery"),
        hits = $("#hits");
    const blogToggle = $("#blogToggle"),
        blogLinks = $("#blogLinks"),
        siteLinks = $("#siteLinks");
    const compactNav = matchMedia("(max-width:820px)");
    $$(".sky-nav > a").forEach((link) => siteLinks.append(link.cloneNode(true)));
    let expanded = null,
        hoverOpened = false,
        hoverTimer,
        leaveTimer;
    function fold(restore = false) {
        clearTimeout(hoverTimer);
        clearTimeout(leaveTimer);
        if (!expanded) return;
        const { trigger, panel } = expanded;
        expanded = null;
        hoverOpened = false;
        trigger.setAttribute("aria-expanded", "false");
        panel.hidden = true;
        if (restore) trigger.focus({ preventScroll: true });
    }
    function unfold(item, hover = false) {
        if (expanded !== item) fold();
        clearTimeout(leaveTimer);
        clearTimeout(hoverTimer);
        item.trigger.setAttribute("aria-expanded", "true");
        item.panel.hidden = false;
        expanded = item;
        hoverOpened = hover;
    }
    function entries(item) {
        return $$("a", item.panel).filter((a) => a.getClientRects().length);
    }
    for (const branch of $$(".sky-header .branch")) {
        const trigger = $("button", branch),
            panel = $(".dropdown", branch),
            item = { trigger, panel, branch };
        trigger.addEventListener("click", () => {
            if (expanded === item && !hoverOpened) fold(true);
            else unfold(item);
        });
        branch.addEventListener("keydown", (e) => {
            const key = e.key;
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
            e.preventDefault();
            unfold(item);
            const options = entries(item),
                i = options.indexOf(document.activeElement);
            const idx =
                key === "Home"
                    ? 0
                    : key === "End"
                      ? options.length - 1
                      : key === "ArrowDown"
                        ? (i + 1) % options.length
                        : i <= 0
                          ? options.length - 1
                          : i - 1;
            options[idx].focus();
        });
        if (trigger === blogToggle) {
            branch.addEventListener("pointerenter", (e) => {
                clearTimeout(leaveTimer);
                if (compactNav.matches || e.pointerType !== "mouse" || expanded || search.open) return;
                hoverTimer = setTimeout(() => unfold(item, true), 135);
            });
            branch.addEventListener("pointerleave", () => {
                clearTimeout(hoverTimer);
                if (expanded === item && hoverOpened)
                    leaveTimer = setTimeout(() => {
                        if (!panel.contains(document.activeElement)) fold();
                    }, 240);
            });
        }
        panel.addEventListener("click", (e) => {
            const a = e.target.closest("a");
            if (!a) return;
            fold(true);
            if (a.hash && a.hash === location.hash) document.querySelector("#inside")?.scrollTo(0, 0);
        });
    }
    document.addEventListener("pointerdown", (e) => {
        if (!e.target.closest(".branch")) fold();
    });
    document.addEventListener("focusin", (e) => {
        if (expanded && !expanded.branch.contains(e.target)) fold();
    });
    compactNav.addEventListener("change", () => fold());
    window.addEventListener("blur", () => fold());

    const markSection = () => {
        // Bookmarks made before the section was renamed should open the same reading room.
        if (body.hasAttribute("data-place") && location.hash === "#marginalia") {
            history.replaceState(history.state, "", "#gleanings");
        }
        const section = body.dataset.section || location.hash.slice(1).split("/")[0];
        for (const link of $$("a", blogLinks)) {
            if (link.hash === "#" + section) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        }
    };
    markSection();
    window.addEventListener("hashchange", () => {
        fold();
        if (search.open) search.close();
        markSection();
    });

    // The index is rebuilt with the posts. Keep it off the critical path for reading.
    let catalog, pending;
    function status(message) {
        const p = document.createElement("p");
        p.className = "meta";
        p.setAttribute("role", "status");
        p.textContent = message;
        hits.replaceChildren(p);
    }
    function results() {
        if (!catalog) return;
        const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const score = (item) =>
            words.reduce(
                (n, w) =>
                    n +
                    (item.title.toLowerCase().includes(w) ? 3 : 0) +
                    (item.category.toLowerCase().includes(w) ? 1 : 0),
                0,
            );
        const list = words.length
            ? catalog
                  .filter((item) => words.every((w) => item.match.includes(w)))
                  .sort((a, b) => score(b) - score(a))
            : catalog
                  .filter((item) => item.date)
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .slice(0, 6);
        status(
            !words.length ? "最近更新" : list.length ? "找到 " + list.length + " 条结果" : "没有匹配的文章",
        );
        for (const item of list) {
            const link = document.createElement("a"),
                label = document.createElement("span");
            link.href = item.url;
            link.className = "result";
            label.className = "meta";
            label.textContent = item.category;
            link.append(label, item.title);
            hits.append(link);
        }
        hits.scrollTop = 0;
    }
    async function openSearch() {
        fold(true);
        query.value = "";
        search.showModal();
        query.focus();
        if (catalog) return results();
        status("正在载入文章…");
        try {
            pending ??= fetch("/blog/search.json", { cache: "no-cache" }).then((response) => {
                if (!response.ok) throw Error("Search index unavailable");
                return response.json();
            });
            catalog = (await pending).map((item) => ({
                ...item,
                match: [item.title, item.category, item.text].join(" ").toLowerCase(),
            }));
            results();
        } catch {
            pending = null;
            status("搜索暂时不可用，请稍后重新打开。");
        }
    }
    $("#find").addEventListener("click", openSearch);
    $("#dismiss").addEventListener("click", () => search.close());
    query.addEventListener("input", results);
    query.addEventListener("keydown", (event) => {
        if (event.isComposing) return;
        if (event.key === "Enter") $(".result", hits)?.click();
        if (event.key === "ArrowDown") $(".result", hits)?.focus();
    });
    hits.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (!link) return;
        search.close();
        if (link.hash && link.hash === location.hash) $("#inside")?.scrollTo(0, 0);
    });
    search.addEventListener("click", (event) => {
        if (event.target === search) search.close();
    });
    document.addEventListener("keydown", (event) => {
        if (event.isComposing || event.altKey || event.repeat || event.defaultPrevented || search.open)
            return;
        if (event.key === "Escape" && expanded) {
            event.preventDefault();
            fold(true);
            return;
        }
        if (
            event.target.closest?.(
                "input,textarea,select,[contenteditable],#xiaoshu,[data-annotation-ui],dialog",
            )
        )
            return;
        const ctrl = event.ctrlKey || event.metaKey;
        if ((!ctrl && event.key === "/") || (ctrl && event.key.toLowerCase() === "k")) {
            event.preventDefault();
            openSearch();
        }
    });
})();
