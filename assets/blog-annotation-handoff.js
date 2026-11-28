// GitHub's own submission form is available even without a separate publishing service.
(() => {
    const workflowURL = "https://github.com/zhaimingshuzms/zhaimingshuzms.github.io/actions/workflows/blog.yml";
    function fits({slug, notes}) {
        const batch = JSON.stringify({slug, notes});
        return JSON.stringify({annotation_batch: batch}).length <= 65535;
    }

    window.blogAnnotationHandoff = function ({slug, notes, container}) {
        container.replaceChildren();
        const payload = JSON.stringify({slug, notes});
        const status = document.createElement("p");
        status.setAttribute("role", "status");
        container.append(status);
        if (!fits({slug, notes})) {
            status.textContent = "这批内容超过 GitHub 表单长度，请减少所选条数后分批发布。";
            return;
        }

        const actions = document.createElement("div");
        actions.className = "annotation-actions";
        const copy = document.createElement("button");
        copy.type = "button";
        copy.textContent = "复制发布内容";
        const link = document.createElement("a");
        link.href = workflowURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "到 GitHub 确认发布 ↗";
        actions.append(copy, link);

        const manual = document.createElement("textarea");
        manual.readOnly = true;
        manual.hidden = true;
        manual.rows = 3;
        manual.setAttribute("aria-label", "供手动复制的批注发布内容");
        manual.value = payload;

        const instructions = document.createElement("p");
        instructions.textContent = "用博客所有者的 GitHub 账号打开发布页，点 Run workflow，选择 main，把内容粘贴到“批注数据（annotation_batch）”，再点 Run workflow 确认。已有登录会话时可直接确认。";
        container.append(actions, manual, instructions);

        async function copySelection() {
            try {
                await navigator.clipboard.writeText(payload);
                manual.hidden = true;
                status.textContent = `已复制 ${notes.length} 条批注。前往 GitHub 确认后才会公开。`;
            } catch {
                status.textContent = "请复制下方已选中的内容，再打开 GitHub 发布页。";
                manual.hidden = false;
                manual.focus();
                manual.select();
            }
        }
        copy.addEventListener("click", copySelection);
        copySelection();
    };
    window.blogAnnotationHandoff.fits = fits;
})();
