(async () => {
    const params = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, "", location.pathname);
    const channel = params.get("channel"),
        step = params.get("step");
    const status = document.getElementById("status");
    if (!/^[a-f0-9-]{36}$/i.test(channel || "") || !["ready", "sent", "error"].includes(step)) {
        status.textContent = "请从博客文章的发布按钮打开验证窗口。";
        return;
    }
    const helper = window.blogAnnotationPopupOrigin;
    const bus = new BroadcastChannel("blog-publish-" + channel);
    const message = { channel, step, run: params.get("run"), reason: params.get("reason") };
    const timer = setInterval(() => bus.postMessage(message), 450);
    const timeout = setTimeout(() => {
        clearInterval(timer);
        bus.close();
        status.textContent =
            step === "sent"
                ? "GitHub 已收到批注。可以关闭此窗口，回到文章查看状态。"
                : "未连接到原文章。请保留文章标签页并重新点发布。";
    }, 15000);
    function stop() {
        clearTimeout(timeout);
        clearInterval(timer);
        bus.close();
    }
    const base64 = (a) => {
        let out = "";
        for (let n = 0; n < a.length; n += 8192) out += String.fromCharCode(...a.subarray(n, n + 8192));
        return btoa(out).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    };
    bus.onmessage = async ({ data }) => {
        if (data?.channel !== channel) return;
        if (data.step === "ack") {
            stop();
            status.textContent = "可以关闭此窗口，回到文章。";
            window.close();
            return;
        }
        if (step !== "ready" || data.step !== "batch" || typeof data.raw !== "string") return;
        stop();
        try {
            const keyBytes = Uint8Array.from(
                atob(params.get("key").replaceAll("-", "+").replaceAll("_", "/")),
                (c) => c.charCodeAt(0),
            );
            const key = await crypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["encrypt"]);
            const iv = crypto.getRandomValues(new Uint8Array(12)),
                encoder = new TextEncoder();
            const encrypted = await crypto.subtle.encrypt(
                { name: "AES-GCM", iv, additionalData: encoder.encode(channel) },
                key,
                encoder.encode(data.raw),
            );
            const url = new URL("/confirm", helper);
            url.searchParams.set("channel", channel);
            url.hash = base64(iv) + "." + base64(new Uint8Array(encrypted));
            location.replace(url.href);
        } catch {
            status.textContent = "批注传输失败，请回文章重试。";
        }
    };
    bus.postMessage(message);
})();
