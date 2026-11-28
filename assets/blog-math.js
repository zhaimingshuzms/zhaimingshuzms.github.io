// The HTML already contains MathML. Replace it only after KaTeX renders successfully.
if (window.katex) {
    for (const math of document.querySelectorAll(".post-body math")) {
        const source = math.querySelector('annotation[encoding="application/x-tex"]');
        if (!source) continue;
        const inline = math.getAttribute("display") !== "block";
        const container = document.createElement("span");
        container.className = inline ? "inline-math" : "display-math";
        try {
            window.katex.render(source.textContent, container, {displayMode: !inline, strict: "ignore"});
            math.replaceWith(container);
        } catch (error) {
            console.warn("KaTeX could not typeset this expression", error);
        }
    }
}
