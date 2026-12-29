(() => {
    "use strict";
    const root = document.getElementById("ordinal-tail-demo");
    if (!root) return;

    // Keep the example from the article when scripting is unavailable.
    const panel = document.createElement("div");
    panel.className = "ot-panel";
    panel.setAttribute("role", "group");
    panel.setAttribute("aria-label", "有限尾项交互图");
    panel.innerHTML = `
        <div class="ot-head">
            <span>重复排列与有限尾项</span>
            <button type="button">重置</button>
        </div>
        <div class="ot-controls">
            <label>每份添加的点数 <i>k</i> <b></b>
                <input type="range" min="0" max="5" step="1" value="1" aria-label="每份添加的点数 k">
            </label>
            <label>重复次数 <i>n</i> <b></b>
                <input type="range" min="1" max="5" step="1" value="2" aria-label="重复次数 n">
            </label>
        </div>
        <div class="ot-modes" role="group" aria-label="分组方式">
            <label><input type="radio" name="ordinal-tail-mode" value="before" checked><span>原始排列</span></label>
            <label><input type="radio" name="ordinal-tail-mode" value="after"><span>重新分组</span></label>
        </div>
        <div class="ot-rows" aria-hidden="true"></div>
        <div class="ot-legend" aria-hidden="true">
            <span>一份 ω 中的点</span><span>额外添加的点</span>
        </div>
        <div class="ot-readout" aria-live="polite" aria-atomic="true">
            <div class="ot-counts">
                <span>共添加 <b></b> 个点</span>
                <span>有限尾项长度 <b></b></span>
            </div>
            <div class="ot-equation"></div>
            <div class="ot-note"></div>
        </div>`;
    const [kInput, nInput] = panel.querySelectorAll('input[type="range"]');
    const [before, after] = panel.querySelectorAll('input[type="radio"]');
    const [kLabel, nLabel, added, tail] = panel.querySelectorAll("b");
    const rows = panel.querySelector(".ot-rows");
    const equation = panel.querySelector(".ot-equation");
    const note = panel.querySelector(".ot-note");

    // Each blue row is an initial sample followed by an ellipsis.
    // Symbols on the single gold points keep p and q identifiable across views.
    function gold(group, k, center) {
        const letter = "pqrst"[group];
        if (k === 1) {
            return `<g data-extra="${group}"><circle cx="${center}" cy="34" r="18" fill="#ffc875"/>
                <text x="${center}" y="42" font-size="30" font-style="italic" fill="#162233">${letter}</text></g>`;
        }
        return Array.from({length:k}, (_, j) => {
            const x = center + (j - (k - 1) / 2) * 24;
            return `<circle data-extra="${group}" cx="${x}" cy="34" r="8.5" fill="#ffc875"/>`;
        }).join("");
    }

    function row(i, k, n, regroup) {
        const prefix = regroup && i > 0 && k > 0;
        const suffix = k > 0 && (!regroup || i === n - 1);
        const separate = regroup && suffix;
        const width = separate ? 450 : 596;
        const start = prefix ? 26 + 24 * k + 18 : 30;
        const end = width - (suffix && !separate ? 24 * k + 55 : 40);
        const blue = Array.from({length:8}, (_, j) =>
            `<circle cx="${(start + (end - start) * j / 8).toFixed(1)}" cy="34" r="8" fill="#9ec7ff"/>`
        ).join("");
        const frame = regroup ? "#70cabb" : "#80abe5";
        const ordinal = `<tspan text-decoration="underline">${k}</tspan>`;
        const label = regroup ? (prefix ? `${ordinal} + ω = ω` : "ω") : (k ? `ω + ${ordinal}` : "ω");
        return `<g transform="translate(0 ${i * 100})" text-anchor="middle" font-family="Georgia, Cambria, serif">
            <rect x="2" y="3" width="${width}" height="90" rx="13"
                fill="${frame}" fill-opacity=".055" stroke="${frame}" stroke-opacity=".7" stroke-width="1.6"/>
            ${prefix ? gold(i - 1, k, 22 + 12 * k) : ""}
            ${blue}<text x="${end}" y="43" font-size="34" fill="#9ec7ff">⋯</text>
            ${separate ? `<rect x="466" y="3" width="132" height="90" rx="13" stroke="#ffc875"
                stroke-width="1.8" stroke-dasharray="6 4" fill="#ffc875" fill-opacity=".07"/>
                <text x="532" y="79" font-size="24" font-family="system-ui, sans-serif" fill="#ffdb9e">尾项 ${k}</text>` : ""}
            ${suffix ? gold(i, k, separate ? 532 : width - 19 - k * 12) : ""}
            <text x="${width/2 + 2}" y="80" font-size="30" fill="#e5edf5">${label}</text>
        </g>`;
    }

    function explain(k, n, regroup) {
        if (k === 0) return "每份只有 ω，没有额外的点。两种分组相同，整条良序没有最大元。";
        if (n === 1) return `只有一份，后面没有下一段 ω。添加的 ${k} 个点全部留在末尾。`;
        if (k === 1 && n === 2) return regroup
            ? "p 成了第二段的第一个点。把 p 编为 0，原有各点的编号依次加一。只有 q 留在末尾。"
            : "从上到下读，p 和 q 之间隔着一整份 ω。切换到「重新分组」，看看 p 在哪里。";
        return regroup
            ? `前 ${n - 1} 份共 ${(n - 1) * k} 个金点，各自排在紧接着的那一段 ω 的开头。最后 ${k} 个金点单独构成有限尾项。`
            : `每行先排一份 ω，再接上 ${k} 个金点。切换到「重新分组」，看看哪些金点后面还有一份 ω。`;
    }

    function render() {
        const k = kInput.valueAsNumber;
        const n = nInput.valueAsNumber;
        const regroup = after.checked;
        kLabel.textContent = tail.textContent = k;
        nLabel.textContent = n;
        added.textContent = k * n;
        rows.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${100 * n}" focusable="false">
            ${Array.from({length:n}, (_, i) => row(i, k, n, regroup)).join("")}
        </svg>`;
        equation.innerHTML = `(ω + <u>${k}</u>) · <u>${n}</u> = ω · <u>${n}</u> + <u>${k}</u>`;
        note.textContent = explain(k, n, regroup);
    }

    for (const input of [kInput, nInput, before, after]) input.addEventListener("input", render);
    panel.querySelector("button").addEventListener("click", () => {
        kInput.value = kInput.defaultValue;
        nInput.value = nInput.defaultValue;
        before.checked = true;
        render();
    });
    render();
    root.replaceChildren(panel);
})();
