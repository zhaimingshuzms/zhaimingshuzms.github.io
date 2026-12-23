(() => {
    "use strict";
    const $ = (s, base = document) => base.querySelector(s);
    const $$ = (s, base = document) => Array.from(base.querySelectorAll(s));
    const body = document.body;
    const md = matchMedia("(max-width:710px),(max-aspect-ratio:9/10)");
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");

    const search = $("#blogSearch"),
        inside = $("#inside"),
        home = $("#home"),
        folio = $("#folio");
    const routes = new Map($$("[data-route]").map((node) => [node.dataset.route, node]));
    const savedY = new Map();
    let current,
        place = "home";

    function render() {
        if (current) savedY.set(current, inside.scrollTop);
        const prior = place,
            target = location.hash.slice(1);
        current = routes.has(target) ? target : "home";
        place = current.split("/")[0];
        const page = routes.get(current),
            detail = current.includes("/");
        body.dataset.place = place;
        body.classList.toggle("reading", detail);
        inside.classList.toggle("past", detail);
        document.title = (page ? $("h1", page).textContent : "博客") + " · Mingshu Zhai";
        home.hidden = !!page;
        inside.hidden = !page;
        $$(".doors .on,.beacons .on").forEach((a) => a.classList.remove("on"));
        if (page) {
            for (const section of routes.values()) section.hidden = section !== page;
            folio.classList.remove("enter");
            void folio.offsetWidth;
            folio.classList.add("enter");
            inside.scrollTop = savedY.get(current) || 0;
            folio.focus({ preventScroll: true });
        } else if (prior !== "home") {
            $('.doors [href="#' + prior + '"]').focus({ preventScroll: true });
        }
        resizeWorld();
    }
    document.addEventListener("keydown", (event) => {
        if (
            event.defaultPrevented ||
            event.isComposing ||
            event.altKey ||
            event.repeat ||
            event.ctrlKey ||
            event.metaKey ||
            search.open ||
            $(".sky-header [aria-expanded=true]")
        )
            return;
        if (event.target.closest?.("input,textarea,select,[contenteditable],#xiaoshu,dialog")) return;
        if (event.key === "Escape" && place !== "home") {
            event.preventDefault();
            location.hash = current.includes("/") ? place : "home";
        } else if (["ArrowLeft", "ArrowRight"].includes(event.key) && !current.includes("/")) {
            const sequence = ["home", "projects", "marginalia", "essays"];
            location.hash = sequence[(sequence.indexOf(place) + (event.key === "ArrowRight" ? 1 : 3)) % 4];
        }
    });
    $$(".beacons a,.doors a").forEach((a) => {
        const other = $(
            a.closest(".doors") ? '.beacons [href="' + a.hash + '"]' : '.doors [href="' + a.hash + '"]',
        );
        a.onpointerenter = (ev) => {
            if (ev.pointerType === "mouse") other.classList.add("on");
        };
        a.onpointerleave = () => other.classList.remove("on");
    });
    window.addEventListener("hashchange", render);
    const cv = $("#life"),
        ctx = cv.getContext("2d");
    let w,
        h,
        scale,
        cover,
        rings = [],
        frame,
        then = 0,
        lastTouch = 0,
        twinkle = [],
        dust = [],
        lights = [];
    const rr = (lo, hi) => lo + Math.random() * (hi - lo);
    function resizeWorld() {
        w = window.innerWidth;
        h = window.innerHeight;
        scale = Math.min(1.6, devicePixelRatio || 1);
        cv.width = w * scale;
        cv.height = h * scale;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        const scene = place === "marginalia" ? $("#room") : place === "essays" ? $("#dusk") : $("#night");
        const style = getComputedStyle(scene);
        const sh = scene.clientHeight,
            sw = scene.clientWidth,
            factor = Math.max(sw / 1672, sh / 941),
            aw = 1672 * factor,
            ah = 941 * factor;
        const x0 = ((sw - aw) * parseFloat(style.backgroundPositionX)) / 100,
            y0 = ((sh - ah) * parseFloat(style.backgroundPositionY)) / 100;
        const point = (x, y) => [x0 + x * factor, y0 + y * factor];
        cover = { point, sh, ah, factor, x0, y0 };
        if (place === "home") {
            const coords = [point(1180, 209), point(1286, 484), point(780, 704)];
            $$(".beacons a").forEach((a, i) => {
                let [x, y] = coords[i];
                if (i === 0 && md.matches) {
                    x = w * 0.805;
                    y = h * 0.167;
                }
                if (i === 2 && w / h < 1.1) {
                    x = w * 0.31;
                    y = Math.min(h * 0.715, h - 232);
                }
                if (i === 1 && w / h < 0.75) {
                    x = Math.min(w * 0.86, x);
                    y = h * 0.514;
                }
                if (i === 2 && w / h > 2.05) {
                    x = w * 0.57;
                    y = h * 0.7;
                }
                if (i === 0) {
                    y = Math.max(y, Math.min(120, h * 0.215));
                    $(".star-map").style.setProperty("--focus-x", x + "px");
                    $(".star-map").style.setProperty("--focus-y", y + "px");
                }
                a.style.left = x + "px";
                a.style.top = y + "px";
                a.hidden = x > sw - 12 || x < 12 || y > h * 0.79 || y < 32 || h < 470;
            });
        }
        const randomLights = (count, fy) =>
            Array.from({ length: count }, () => [
                rr(0, w),
                rr(0, Math.max(0, fy)),
                rr(0.3, 1.45),
                rr(0, 6.283),
                rr(0.6, 2.25),
            ]);
        twinkle = randomLights(120, point(0, 353)[1]);
        dust = randomLights(68, sh);
        lights = Array.from({ length: 62 }, (_, i) => {
            let x, y;
            if (place === "essays") {
                x = rr(1250, 1345);
                y = rr(465, 790);
                x += (y - 475) * rr(-0.1, 0.1);
            } else if (place === "marginalia") {
                x = rr(1030, 1410);
                y = rr(442, 505);
            } else {
                x = i % 4 === 0 ? rr(980, 1490) : rr(1237, 1330);
                y = rr(706, 879);
            }
            return [...point(x, y), rr(1, 6) * factor, rr(0, 6.28), rr(1, 3)];
        });
        rings = [];
        restart();
    }
    function bead(x, y, r, color, opacity) {
        if (!opacity || x < 0 || y < 0 || x > w || y > h) return;
        ctx.globalAlpha = opacity;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }
    function paint(ms) {
        frame = 0;
        if (ms - then < 38 && !reduced.matches) {
            frame = requestAnimationFrame(paint);
            return;
        }
        then = ms;
        ctx.clearRect(0, 0, w, h);
        const t = ms * 0.001;
        if (!reduced.matches) {
            if (place === "home" || place === "projects" || place === "essays") {
                for (const [x, y, r, p, v] of twinkle) {
                    if (place === "essays" && y > cover.sh * 0.22) continue;
                    const a = Math.pow(0.5 + 0.5 * Math.cos(p + t * v * 0.68), 3);
                    bead(x, y, r * 0.9, "#edfbff", a * 0.74);
                    if (r > 1.15 && a > 0.63) bead(x, y, r * 2.8, "#97c9ff", (a - 0.63) * 0.29);
                }
            } else {
                for (const [x, y, r, p, v] of dust) {
                    const sx = x + 12 * Math.sin(t * 0.33 + p) + 4 * Math.cos(t * v * 0.2 + p),
                        sy = (y + cover.sh - ((t * 4 * v) % cover.sh)) % cover.sh;
                    bead(sx, sy, r * 1.05, "#fff0bd", 0.3 + 0.26 * Math.sin(t * 0.7 + p));
                    bead(sx, sy, r * 2.6, "#ffd897", 0.07);
                }
            }
            if (place !== "projects") {
                ctx.lineCap = "round";
                for (const [x, y, r, p, v] of lights) {
                    const a = Math.pow(0.5 + 0.5 * Math.cos(t * v + p), 3);
                    ctx.strokeStyle = place === "home" || place === "projects" ? "#ffe39b" : "#fff4e0";
                    ctx.globalAlpha = a * 0.54;
                    ctx.lineWidth = 0.95 * cover.factor + 0.35;
                    ctx.beginPath();
                    ctx.moveTo(x - r * a, y);
                    ctx.lineTo(x + r * a, y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
        rings = rings.filter((wv) => ms - wv.at < 2350);
        for (const wave of rings) {
            for (let k = 0; k < 3; k++) {
                const q = (ms - wave.at - 235 * k) / 1800;
                if (q <= 0 || q >= 1) continue;
                const r = 3 + wave.radius * (1 - Math.pow(1 - q, 1.9));
                ctx.globalAlpha = 0.69 * Math.sin(Math.PI * Math.pow(q, 0.55)) * (1 - q);
                ctx.strokeStyle = "#b6e6ec";
                ctx.lineWidth = 1.25;
                ctx.beginPath();
                ctx.ellipse(wave.x, wave.y, r, r * 0.235, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.strokeStyle = "#2b355b";
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.ellipse(wave.x, wave.y + 1.4, r, r * 0.235, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
        ctx.globalAlpha = 1;
        if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(paint);
    }
    function restart() {
        cancelAnimationFrame(frame);
        frame = 0;
        then = 0;
        if (!document.hidden) frame = requestAnimationFrame(paint);
    }
    function ripple(ev, hover = false) {
        if (place !== "essays" && place !== "home") return;
        if (reduced.matches || search.open || ev.target.closest("button,a,header,#folio,.doors,#xiaoshu"))
            return;
        const x = ev.clientX,
            y = ev.clientY;
        if (
            y < cover.point(0, place === "essays" ? 459 : 678)[1] ||
            y > cover.sh ||
            x > cover.point(place === "essays" ? 1450 : 1560, 0)[0]
        )
            return;
        const ms = performance.now();
        if (hover && ms - lastTouch < 1150) return;
        lastTouch = ms;
        rings.push({ x, y, at: ms, radius: Math.min(hover ? 65 : 136, w * 0.25) });
        if (rings.length > 10) rings.shift();
    }
    document.addEventListener("pointerdown", (e) => ripple(e));
    document.addEventListener("pointermove", (e) => {
        if (e.pointerType === "mouse" && place === "essays") ripple(e, true);
    });
    document.addEventListener("visibilitychange", restart);
    reduced.addEventListener("change", restart);
    window.addEventListener("resize", resizeWorld);
    window.addEventListener("pageshow", resizeWorld);
    render();
})();
