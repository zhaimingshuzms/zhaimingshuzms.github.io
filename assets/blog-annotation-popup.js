(() => {
    window.blogAnnotationPopupOrigin =
        "https://mingshu-blog-authorization.aqua-stork-5437.chatgpt.site";

    // The popup returns to this origin to communicate even if an identity
    // provider has isolated its window and severed window.opener.
    window.publishBlogAnnotationBatch = async function (batch, reserve, signal) {
        const raw = JSON.stringify(batch);
        if (JSON.stringify({ annotation_batch: raw }).length > 65535) {
            throw new Error("这一批超过 GitHub 的长度限制，请减少所选批注。");
        }
        const channel = crypto.randomUUID();
        const bus = new BroadcastChannel("blog-publish-" + channel);
        const popup = window.open("about:blank", "_blank", "popup,width=640,height=740");
        if (!popup) {
            bus.close();
            throw new Error("请允许本站打开身份验证弹窗，再点发布。");
        }
        popup.opener = null;
        let timeout,
            reservation,
            ended = false;
        let onAbort;
        try {
            const bytes = new Uint8Array(
                await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw)),
            );
            const hash = Array.from(bytes, (n) => n.toString(16).padStart(2, "0")).join("");
            return await new Promise((resolve, reject) => {
                function complete(error, run) {
                    if (ended) return;
                    ended = true;
                    if (error) reject(new Error(error));
                    else resolve(run);
                }
                onAbort = () => complete("已停止等待，草稿仍在本机。已送达 GitHub 的批次会继续处理。");
                signal.addEventListener("abort", onAbort, { once: true });
                if (signal.aborted) {
                    onAbort();
                    return;
                }
                bus.onmessage = async ({ data }) => {
                    if (ended || data?.channel !== channel) return;
                    if (data.step === "ready") {
                        try {
                            reservation ??= Promise.resolve().then(reserve);
                            await reservation;
                            if (!ended) bus.postMessage({ step: "batch", channel, raw });
                        } catch (error) {
                            complete(error.message);
                        }
                    } else if (data.step === "sent" || data.step === "error") {
                        bus.postMessage({ step: "ack", channel });
                        if (data.step === "sent" && reservation) complete(null, data.run);
                        else
                            complete(
                                data.reason === "owner"
                                    ? "只有博客所有者的 GitHub 账号可以发布。"
                                    : data.reason === "cancelled"
                                      ? "已取消 GitHub 授权，草稿仍在本机。"
                                      : "尚未确认 GitHub 收到批注。草稿已保留，可以重试。",
                            );
                    }
                };
                timeout = setTimeout(
                    () => complete("验证窗口已超时。可以用同一批批注重试。"),
                    20 * 60 * 1000,
                );
                const url = new URL("/start", window.blogAnnotationPopupOrigin);
                url.search = new URLSearchParams({ channel, hash }).toString();
                popup.location.replace(url.href);
            });
        } finally {
            if (onAbort) signal.removeEventListener("abort", onAbort);
            clearTimeout(timeout);
            bus.close();
            try {
                popup.close();
            } catch {}
        }
    };
})();
