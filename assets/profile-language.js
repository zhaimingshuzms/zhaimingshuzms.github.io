(() => {
    const pageLanguage = document.documentElement.lang === "zh-CN" ? "zh" : "en";
    const storageKey = "mingshu:profile-language";
    const url = new URL(location.href);
    const parameter = url.searchParams.get("lang");
    const explicit = parameter === "en" || parameter === "zh";
    let preferred;
    try {
        preferred = localStorage.getItem(storageKey);
    } catch { /* Static language links also work without storage. */ }

    // A direct Chinese link always opens in Chinese. The original paths use
    // English on first visit and honor an explicitly chosen language thereafter.
    const language = explicit ? parameter : (pageLanguage === "zh" || preferred === "zh" ? "zh" : "en");
    if (language !== pageLanguage) {
        const tag = language === "zh" ? "zh-CN" : "en";
        const alternate = document.querySelector('link[rel="alternate"][hreflang="' + tag + '"]');
        url.pathname = new URL(alternate.href).pathname;
        location.replace(url.href);
        return;
    }
    if (explicit || pageLanguage === "zh") {
        try {
            localStorage.setItem(storageKey, pageLanguage);
        } catch { /* The localized path keeps the choice for in-page links. */ }
    }
    if (explicit) {
        url.searchParams.delete("lang");
        history.replaceState(history.state, "", url);
    }

    function updateSwitchLinks() {
        for (const link of document.querySelectorAll(".language-switch a")) {
            const target = new URL(link.href);
            target.search = location.search;
            if (link.hreflang === "en") target.searchParams.set("lang", "en");
            target.hash = location.hash;
            link.href = target.href;
        }
    }
    document.addEventListener("DOMContentLoaded", updateSwitchLinks);
    window.addEventListener("hashchange", updateSwitchLinks);
})();
