(() => {
    const article = document.querySelector(".post-body");
    const data = document.getElementById("blog-annotation-data");
    if (!article || !data) return;
    const {slug, publishOrigin, notes} = JSON.parse(data.textContent);
    const blocks = new Map();
    const blockSelector = "p, li, td, th, dt, dd, figcaption, h1, h2, h3, h4, h5, h6";
    const ignored = "[data-annotation-ui], nav, .post-toc, script, style, [hidden]";
    const formulaSelector = ".inline-math, .display-math, math";
    const asElement = node => node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;

    function isFormula(node) {
        const element = asElement(node);
        if (!element || !article.contains(element) || element.closest(ignored)) return null;
        return element.closest(".inline-math, .display-math") || element.closest("math");
    }

    // Build one text stream for native MathML and enhanced KaTeX alike. A formula
    // contributes its original TeX once, independent of its visual/accessible layers.
    function runsFor(block) {
        const runs = [];
        let offset = 0;
        function append(node, text, tex = null) {
            if (text) {
                runs.push({node, text, tex, start: offset, end: offset + text.length});
                offset += text.length;
            }
        }
        function visit(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                append(node, node.data);
                return;
            }
            if (node.nodeType !== Node.ELEMENT_NODE || node.matches(ignored) || node.matches(blockSelector)) return;
            if (node.matches(formulaSelector)) {
                const tex = node.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
                if (tex !== undefined) {
                    const delimiter = node.matches('.display-math, math[display="block"]') ? "$$" : "$";
                    append(node, delimiter + tex + delimiter, tex);
                    return;
                }
            }
            if (node.tagName === "BR") append(node, "\n");
            else node.childNodes.forEach(visit);
        }
        block.childNodes.forEach(visit);
        return runs;
    }

    function fingerprint(text) {
        let hash = 2166136261;
        for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
        return (hash >>> 0).toString(16).padStart(8, "0");
    }

    const occurrences = new Map();
    let section = "";
    for (const block of article.querySelectorAll(blockSelector)) {
        if (block.closest(ignored)) continue;
        if (block.matches("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]")) section = block.id;
        const text = runsFor(block).map(run => run.text).join("");
        if (!text.trim()) continue;
        const base = "b-" + fingerprint([section, block.localName, text].join("\n"));
        const number = (occurrences.get(base) || 0) + 1;
        occurrences.set(base, number);
        const key = number === 1 ? base : base + "-" + number;
        block.dataset.annotationBlock = key;
        blocks.set(key, block);
    }

    function makeAnchor(block, text, start, end, formula) {
        const quote = formula ? formula.tex : text.slice(start, end);
        if (!quote.trim() || quote.length > 8000) return null;
        // Slice contexts by code point, so an emoji at the edge remains valid JSON/UTF-8.
        return {
            block: block.dataset.annotationBlock,
            kind: formula ? "math" : "text",
            quote,
            start,
            prefix: Array.from(text.slice(0, start)).slice(-32).join(""),
            suffix: Array.from(text.slice(end)).slice(0, 32).join("")
        };
    }

    function selectTarget(selection, formulaElement = null) {
        const formula = isFormula(formulaElement);
        let range;
        let block;
        if (formula) {
            block = formula.closest("[data-annotation-block]");
        } else {
            if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return null;
            range = selection.getRangeAt(0);
            const start = asElement(range.startContainer);
            const end = asElement(range.endContainer);
            if (!start || !end || start.closest(ignored) || end.closest(ignored)) return null;
            block = start.closest("[data-annotation-block]");
            if (!block && range.startContainer.nodeType === Node.ELEMENT_NODE) {
                const child = range.startContainer.childNodes[range.startOffset];
                if (child?.nodeType === Node.ELEMENT_NODE && child.hasAttribute("data-annotation-block")) block = child;
            }
            if (!block) return null;
            const endBlock = end.closest("[data-annotation-block]");
            if (endBlock !== block) {
                // Browsers can end a whole-paragraph selection just outside the paragraph.
                const afterBlock = range.endContainer === block.parentNode &&
                    range.endContainer.childNodes[range.endOffset - 1] === block;
                if (!afterBlock) {
                    if (!endBlock || block.nextElementSibling !== endBlock) return null;
                    const lead = range.cloneRange();
                    lead.setStart(endBlock, 0);
                    if (lead.toString().length) return null;
                }
            }
        }
        if (!block || !article.contains(block)) return null;
        const runs = runsFor(block);
        const text = runs.map(run => run.text).join("");
        if (formula) {
            const run = runs.find(part => part.node === formula && part.tex !== null);
            return run ? makeAnchor(block, text, run.start, run.end, run) : null;
        }
        const selected = runs.filter(run => range.intersectsNode(run.node));
        if (!selected.length) return null;
        const first = selected[0];
        const last = selected[selected.length - 1];
        let start = first.start + (first.node === range.startContainer && first.node.nodeType === Node.TEXT_NODE
            ? range.startOffset : 0);
        let end = last.node === range.endContainer && last.node.nodeType === Node.TEXT_NODE
            ? last.start + range.endOffset : last.end;
        // DOM Range offsets use UTF-16. Keep a selection boundary on a whole code point.
        if (start > 0 && /[\uDC00-\uDFFF]/.test(text.charAt(start))) start--;
        if (end < text.length && /[\uDC00-\uDFFF]/.test(text.charAt(end))) end++;
        return makeAnchor(block, text, start, end, first === last && first.tex !== null ? first : null);
    }

    function locate(anchor) {
        const block = blocks.get(anchor.block);
        if (!block) return null;
        const runs = runsFor(block);
        const text = runs.map(run => run.text).join("");
        let end;
        if (anchor.kind === "math") {
            const formula = runs.find(run => run.start === anchor.start && run.tex === anchor.quote);
            if (!formula) return null;
            end = formula.end;
        } else {
            if (!text.startsWith(anchor.quote, anchor.start)) return null;
            end = anchor.start + anchor.quote.length;
        }
        if (!text.slice(0, anchor.start).endsWith(anchor.prefix) || !text.slice(end).startsWith(anchor.suffix)) {
            return null;
        }
        const last = runs.find(run => run.start < end && run.end >= end);
        return last ? {block, last, offset: end - last.start} : null;
    }

    function insertAfterBlock(element, block) {
        const row = block.closest("tr");
        if (row) {
            let details = row.nextElementSibling;
            if (!details?.classList.contains("annotation-table-row")) {
                details = document.createElement("tr");
                details.className = "annotation-table-row";
                details.dataset.annotationUi = "";
                const cell = details.insertCell();
                cell.colSpan = Array.from(row.cells).reduce((count, col) => count + col.colSpan, 0) || 1;
                row.after(details);
            }
            details.cells[0].append(element);
        } else if (block.matches("li, dt, dd")) {
            block.append(element);
        } else {
            let previous = block;
            while (previous.nextElementSibling?.dataset.annotationFor === block.dataset.annotationBlock) {
                previous = previous.nextElementSibling;
            }
            element.dataset.annotationFor = block.dataset.annotationBlock;
            previous.after(element);
        }
    }

    function renderBody(container, text) {
        container.replaceChildren();
        let opener = null;
        let printed = 0;
        // Consume escaped characters as single tokens so a literal dollar never ends math.
        for (const match of text.matchAll(/\\[\s\S]|\$\$?/g)) {
            const token = match[0];
            if (token.startsWith("\\")) continue;
            if (!opener) {
                opener = {index: match.index, token};
                continue;
            }
            if (token !== opener.token) continue;
            const source = text.slice(opener.index + token.length, match.index);
            if (source.trim() && window.katex) {
                container.append(document.createTextNode(text.slice(printed, opener.index)));
                const output = document.createElement("span");
                try {
                    window.katex.render(source, output, {
                        displayMode: token === "$$", trust: false, strict: "ignore", throwOnError: true
                    });
                    container.append(output);
                } catch {
                    container.append(document.createTextNode(text.slice(opener.index, match.index + token.length)));
                }
                printed = match.index + token.length;
            }
            opener = null;
        }
        container.append(document.createTextNode(text.slice(printed)));
    }

    const lastMarkerAt = new Map();
    function showNote(note, number) {
        const target = locate(note.anchor);
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = "annotation-marker";
        marker.textContent = "注 " + number;
        marker.dataset.annotationUi = "";
        marker.setAttribute("aria-label", "作者批注 " + number);
        marker.setAttribute("aria-expanded", "false");
        const panel = document.createElement("aside");
        panel.className = "annotation-note";
        panel.dataset.annotationUi = "";
        panel.id = "annotation-" + note.id;
        panel.setAttribute("aria-label", "作者批注 " + number);
        panel.hidden = true;
        marker.setAttribute("aria-controls", panel.id);
        const quote = document.createElement("div");
        quote.className = "annotation-quote";
        const body = document.createElement("div");
        body.className = "annotation-body";
        panel.append(quote, body);
        marker.addEventListener("click", () => {
            if (!body.hasChildNodes()) {
                if (note.anchor.kind === "math") {
                    const delimiter = target?.last.node.matches('.display-math, math[display="block"]') ? "$$" : "$";
                    renderBody(quote, delimiter + note.anchor.quote + delimiter);
                } else renderBody(quote, note.anchor.quote);
                renderBody(body, note.body);
            }
            panel.hidden = !panel.hidden;
            marker.setAttribute("aria-expanded", String(!panel.hidden));
        });
        if (!target) {
            // Retain access to the published note if its original block no longer exists.
            let unmatched = article.querySelector(".annotation-unmatched");
            if (!unmatched) {
                unmatched = document.createElement("section");
                unmatched.className = "annotation-unmatched";
                unmatched.dataset.annotationUi = "";
                const heading = document.createElement("h2");
                heading.textContent = "未定位到原文的批注";
                unmatched.append(heading);
                article.append(unmatched);
            }
            unmatched.append(marker, panel);
            return;
        }
        const {block, last, offset} = target;
        const endKey = note.anchor.block + ":" + (last.start + offset);
        const previous = lastMarkerAt.get(endKey);
        const link = asElement(last.node).closest("a");
        if (previous) previous.after(marker);
        else if (link) link.after(marker);
        else if (last.node.nodeType === Node.TEXT_NODE) {
            const range = document.createRange();
            range.setStart(last.node, offset);
            range.collapse(true);
            range.insertNode(marker);
        } else last.node.after(marker);
        lastMarkerAt.set(endKey, marker);
        insertAfterBlock(panel, block);
    }

    notes.forEach((note, index) => showNote(note, index + 1));
    window.blogAnnotations = {
        slug, publishOrigin, notes, blocks, selectTarget, isFormula, renderBody, insertAfterBlock,
        resolve: anchor => locate(anchor)?.block || null
    };
})();
