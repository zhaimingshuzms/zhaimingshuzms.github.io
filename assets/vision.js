(() => {
    const root = document.documentElement;
    const play = document.querySelector(".play-ending");
    const viewer = document.getElementById("screening");
    const screen = viewer.querySelector(".screen");
    const fallback = viewer.querySelector(".film-link");
    const back = viewer.querySelector(".return-vision");
    const page = document.querySelectorAll(".site-header, .vision-story");
    const videoId = new URL(fallback.href).searchParams.get("v");
    const host = "https://www.youtube-nocookie.com";
    let session, api;

    // The iframe can play independently if the optional player API is blocked.
    function prepare() {
        if (api) return;
        api = new Promise(resolve => {
            if (window.YT?.Player) return resolve(window.YT);
            window.onYouTubeIframeAPIReady = () => resolve(window.YT);
            const link = document.createElement("link");
            link.rel = "preconnect";
            link.href = host;
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            script.onerror = () => resolve(null);
            document.head.append(link, script);
        });
    }

    function close() {
        if (!session) return;
        const old = session;
        session = null;
        clearTimeout(old.fade);
        clearTimeout(old.timeout);
        old.player?.destroy();
        screen.replaceChildren();
        viewer.hidden = true;
        viewer.classList.remove("entering", "failed");
        fallback.hidden = true;
        root.classList.remove("watching");
        page.forEach(el => el.inert = false);
        if (old.fullscreen && document.fullscreenElement === root) {
            document.exitFullscreen().catch(() => {});
        }
        play.focus({preventScroll: true});
    }

    function showLink(current) {
        if (session !== current) return;
        clearTimeout(current.timeout);
        current.player?.destroy();
        current.player = null;
        screen.replaceChildren();
        viewer.classList.add("failed");
        fallback.hidden = false;
        fallback.focus({preventScroll: true});
    }

    function start(current) {
        if (session !== current) return;
        viewer.classList.remove("entering");
        const frame = document.createElement("iframe");
        const url = new URL("/embed/" + videoId, host);
        const scripted = !!window.YT?.Player;
        url.search = new URLSearchParams({
            autoplay: scripted ? "0" : "1", enablejsapi: "1", playsinline: "1", rel: "0", origin: location.origin
        });
        frame.title = viewer.getAttribute("aria-label");
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen; web-share";
        frame.allowFullscreen = true;
        frame.src = url.href;
        current.timeout = setTimeout(() => showLink(current), 18000);
        if (!scripted) frame.addEventListener("load", () => clearTimeout(current.timeout), {once:true});
        screen.replaceChildren(frame);
        api.then(yt => {
            if (!yt || session !== current || !frame.isConnected) return;
            current.player = new yt.Player(frame, {events: {
                onReady({target}) {
                    if (session !== current) return;
                    clearTimeout(current.timeout);
                    // Start after the fade. The browser may have consumed the
                    // original click when switching into fullscreen.
                    const state = target.getPlayerState();
                    if (state === yt.PlayerState.UNSTARTED || state === yt.PlayerState.CUED) {
                        target.playVideo();
                    }
                },
                onAutoplayBlocked({target}) {
                    if (session !== current || current.retried) return;
                    current.retried = true;
                    target.mute();
                    target.playVideo();
                },
                onError: () => showLink(current),
                onStateChange({data}) {
                    if (session === current && data === yt.PlayerState.ENDED) close();
                }
            }});
        });
    }

    function open() {
        if (session) return;
        const current = session = {};
        // Fullscreen requires the original click, before the fade or any await.
        if (document.fullscreenEnabled && !document.fullscreenElement) {
            root.requestFullscreen().catch(error => {
                console.info("Using the browser viewport for the ending video.", error.message);
            });
        }
        prepare();
        viewer.hidden = false;
        viewer.classList.add("entering");
        root.classList.add("watching");
        viewer.focus({preventScroll: true});
        page.forEach(el => el.inert = true);
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        current.fade = setTimeout(() => start(current), reduced ? 0 : 1050);
    }

    play.addEventListener("pointerenter", prepare, {once:true});
    play.addEventListener("focus", prepare, {once:true});
    play.addEventListener("click", open);
    back.addEventListener("click", close);
    document.addEventListener("fullscreenchange", () => {
        if (!session) return;
        if (document.fullscreenElement === root) session.fullscreen = true;
        else if (session.fullscreen && !document.fullscreenElement) close();
    });
    document.addEventListener("keydown", event => {
        if (session && event.key === "Escape") close();
    });
    window.addEventListener("pagehide", close);
})();

(() => {
    const field = document.getElementById("starfield");
    const sky = document.getElementById("constellations");
    const base = field.getContext("2d");
    const ctx = sky.getContext("2d");
    if (!base || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const rail = document.querySelector(".chapter-nav");
    const links = [...rail.querySelectorAll("a")];
    const scenes = [...document.querySelectorAll(".overture, .chapter, .coda")];
    const tau = Math.PI * 2;
    const mix = (a, b, t) => a + (b - a) * t;
    function ease(x) {
        const t = Math.max(0, Math.min(1, x));
        return t * t * (3 - 2 * t);
    }

    // Reuse the same sky across resizes and language changes.
    let seed;
    function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    }
    let w, h, portrait, centers, frame;
    const gold = "255,187,97", blue = "103,206,255";
    const colors = [gold, blue, "207,153,255", "255,167,153", "126,250,216", "211,222,255"];

    function glow(c, x, y, radius, color, alpha) {
        const g = c.createRadialGradient(x, y, 0, x, y, radius);
        g.addColorStop(0, 'rgba(' + color + ',' + alpha + ')');
        g.addColorStop(.22, 'rgba(' + color + ',' + alpha * .42 + ')');
        g.addColorStop(1, 'rgba(' + color + ',0)');
        c.fillStyle = g;
        c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }

    function star(c, x, y, r, color) {
        c.save();
        c.translate(x,y);
        c.globalCompositeOperation = "lighter";
        glow(c, 0, 0, 14*r, color, .28);
        glow(c, 0, 0, 5*r, color, .66);
        glow(c, 0, 0, 1.7*r, color, 1);
        c.fillStyle = "#fff8ea";
        c.beginPath();
        c.arc(0, 0, r*.56, 0, tau);
        c.fill();
        for (let i = 0; i < 8; i++) {
            const length = r*(i % 2 ? 2.75 : i % 4 ? 8 : 6);
            const ray = c.createLinearGradient(0, 0, length, 0);
            ray.addColorStop(0, "#fff");
            ray.addColorStop(.35, 'rgba(' + color + ',.75)');
            ray.addColorStop(1, 'rgba(' + color + ',0)');
            c.fillStyle = ray;
            c.beginPath();
            c.moveTo(0, -.4*r);
            c.quadraticCurveTo(r*.68, -.06*r, length, 0);
            c.quadraticCurveTo(r*.68, .06*r, 0, .4*r);
            c.fill();
            c.rotate(tau/8);
        }
        c.restore();
    }

    // A low-resolution cloud layer is sampled once, never in the scroll loop.
    function dust() {
        const layer = document.createElement("canvas");
        const scale = Math.min(1, 880 / Math.max(w, h));
        const width = layer.width = Math.ceil(w*scale);
        const height = layer.height = Math.ceil(h*scale);
        const c = layer.getContext("2d");
        const pixels = c.createImageData(width,height);
        const lattice = Float32Array.from({length: 256*256}, random);
        function noise(x,y) {
            const i = Math.floor(x), j = Math.floor(y);
            const a = (i & 255) + ((j & 255) << 8);
            const b = ((i+1) & 255) + ((j & 255) << 8);
            const dx = ease(x-i), dy = ease(y-j);
            return mix(mix(lattice[a], lattice[b], dx),
                       mix(lattice[(a+256)&65535], lattice[(b+256)&65535], dx), dy);
        }
        for (let y = 0, p = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const u = x/width, v = y/height, cold = ease((u-.1)/.8);
                const a = x/height*4, b = v*4;
                const warp = noise(a+40,b)*.8 + noise(3*a, 3*b)*.2;
                let n = 0;
                for (let k = 1, m = .46; k <= 64; k *= 2, m *= .61) {
                    n += m*(noise((a + .4*warp)*k, (b + .85*warp)*k) - .5);
                }
                const d = v - .84 + .68*u + .24*(warp-.5) + .17*n;
                const band = Math.exp(-d*d*46);
                const spine = Math.exp(-Math.abs(d)*28);
                const haze = (band*.55 + spine*.7) * Math.max(0, n+.28)**1.7;
                const rim = (.32+Math.pow(Math.abs(u-.5)*2,.9)) * (.6+Math.sin(v*Math.PI)*.4);
                const light = rim*(band*15 + haze*162 + 7*n) + random()*2;
                pixels.data[p++] = 5 + light*(1.06 - cold*.6);
                pixels.data[p++] = 12 + light*(.56 + cold*.36);
                pixels.data[p++] = 30 + light*(.64 + cold*.86) + 18*band;
                pixels.data[p++] = 255;
            }
        }
        c.putImageData(pixels,0,0);
        base.drawImage(layer,0,0,w,h);
    }

    function starfield() {
        seed = 170717;
        dust();
        const area = Math.min(w*h, 2400000);
        const count = Math.round(area/360);
        for (let i=0; i<count*3; i++) {
            const x=random(), band=i>=count;
            const y=band ? .84-.68*x+(random()+random()+random()-1.5)*.19 : random();
            const radius = .22 + random()**7 * (band ? .6 : 1.04);
            const rgb = colors[Math.floor(random()*colors.length)];
            base.fillStyle = 'rgba('+rgb+','+(.16 + random()*(band ? .36 : .78))+')';
            base.beginPath();
            base.arc(x*w,y*h,radius,0,tau);
            base.fill();
            if (!band && i%87===0) {
                const size = .52+random()*.86;
                if (y>.18 && y<.82 && (Math.abs(x-.5)>.27 || Math.abs(y-.5)>.22)) {
                    star(base,x*w,y*h,size,rgb);
                }
            }
        }
        // Ecliptic and meridian, echoed from the celestial chart on Home.
        base.save();
        base.translate(w*.5,h*.5);
        base.rotate(-Math.atan2(.52*h,w));
        const radius = Math.min(w*.415,h*.63);
        base.lineWidth=.7;
        for (const [rx,ry,tilt,opacity] of [[1,1,0,.16],[.96,.96,0,.095],[1.85,.45,-.02,.32],[1.65,.52,.1,.17],[.41,1.32,-.2,.12]]) {
            base.strokeStyle='rgba(177,211,252,'+opacity+')';
            base.beginPath();
            base.ellipse(0,0,radius*rx,radius*ry,tilt,0,tau);
            base.stroke();
        }
        base.strokeStyle="#c1e7ff61";
        base.beginPath();
        for (let i=0; i<240; i++) {
            base.rotate(tau/240);
            base.moveTo(radius,0);
            base.lineTo(radius-(i%10 ? 2 : 8),0);
        }
        base.stroke();
        base.restore();
    }

    // Each point has a place in the margin of the essay and in the final sky.
    // The last few stars remain on their own, outside every constellation.
    const points = [
        [.64,.62,.15,.69], [.86,.33,.84,.27],
        [.69,.32,.12,.25], [.78,.21,.35,.16], [.82,.53,.72,.16],
        [.88,.66,.90,.73], [.73,.73,.43,.86], [.64,.41,.07,.48],
        [.89,.43,.95,.49], [.66,.79,.29,.74], [.78,.64,.64,.81],
        [.75,.45,.51,.22], [.92,.26,.96,.14], [.86,.80,.81,.89],
        [.74,.14,.19,.12], [.59,.52,.025,.59], [.93,.58,.975,.8],
        [.62,.25,.29,.35], [.81,.86,.55,.86], [.69,.52,.74,.67],
        [.91,.73,.075,.84], [.84,.14,.63,.065], [.71,.88,.4,.66],
        [.58,.34,.055,.35], [.87,.52,.93,.37]
    ];
    const edges = [
        [0,1],[0,7],[1,4],[2,3],[3,11],[1,8],[4,10],[7,2],
        [9,0],[10,6],[1,12],[8,5],[13,5],[2,14],[15,7],[3,14],
        [0,15],[6,9],[3,17],[10,19],[10,13],[5,16],[11,4],[18,6],[9,20]
    ];
    function compose(stage) {
        const intoText = ease((stage-.1)/.8);
        const end = ease((stage-4.05)/.87);
        const reading = intoText*(1-end);
        field.style.opacity = 1 - reading*.45;
        ctx.clearRect(0,0,w,h);
        const stars = points.map(([x,y,ex,ey],i) => {
            if (portrait) {
                x = .11 + (x-.58)*2.32;
                y = .04 + y*.15;
                if (i===0) ey=.74;
                if (i===1) ey=.23;
            }
            const rise = i<2 ? 1 : ease((stage - 2.05 - i*.076)*2.4);
            const size = i<2 ? mix(1,.54,end) * Math.min(10,Math.max(5,w*.0075)) :
                (1.6 + (i*13%9)*.25) * (portrait ? .7 : 1);
            return {x:w*mix(ex,x,reading), y:h*mix(ey,y,reading), size, rise};
        });
        // Hold the first two lights apart until the second chapter.
        edges.forEach(([a,b],i) => {
            const start=stars[a], target=stars[b];
            const length = Math.min(start.rise,target.rise, i ? ease((stage-2.36-i*.067)*2.2) : ease((stage-1.1)/.85));
            if (!length) return;
            const acrossTitle = i===0 || (a===4 && b===10);
            ctx.globalAlpha = (i ? .46 : .8)*length*(acrossTitle ? 1-end : 1);
            const g=ctx.createLinearGradient(start.x,start.y,target.x,target.y);
            g.addColorStop(0, 'rgb('+colors[a%colors.length]+')');
            g.addColorStop(1, 'rgb('+colors[b%colors.length]+')');
            ctx.lineWidth = i ? .8 : 1.2;
            ctx.strokeStyle = g;
            ctx.beginPath();
            ctx.moveTo(start.x,start.y);
            ctx.lineTo(mix(start.x,target.x,length),mix(start.y,target.y,length));
            ctx.stroke();
        });
        stars.forEach(({x,y,size,rise},i) => {
            if (!rise) return;
            ctx.globalAlpha = rise;
            star(ctx,x,y,size,colors[i%colors.length]);
        });
        ctx.globalAlpha = 1;
        clearType();
        ctx.save();
        ctx.globalCompositeOperation = "destination-over";
        const shade = ctx.createLinearGradient(0,portrait ? h*.08 : 0,portrait ? 0 : w*.78,portrait ? h*.36 : 0);
        shade.addColorStop(0, portrait ? "transparent" : "#040b1c");
        shade.addColorStop(1, portrait ? "#040b1c" : "transparent");
        ctx.globalAlpha = .83*reading;
        ctx.fillStyle = shade;
        ctx.fillRect(0,0,w,h);
        ctx.globalAlpha = 1;
        ctx.restore();
    }

    // Keep lights clear of the paragraphs as the reader scrolls past them.
    function clearType() {
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        for (const el of scenes) {
            const r = el.firstElementChild.getBoundingClientRect();
            if (r.bottom < -50 || r.top > h+50) continue;
            const fade = ctx.createLinearGradient(0, r.top-45, 0, r.bottom+45);
            const edge = 45/(r.height+90);
            fade.addColorStop(0,"transparent");
            fade.addColorStop(edge,"#000");
            fade.addColorStop(1-edge,"#000");
            fade.addColorStop(1,"transparent");
            ctx.fillStyle = fade;
            if (portrait && el.classList.contains("chapter")) {
                ctx.fillRect(0,r.top-45,w,r.height+90);
            } else {
                ctx.fillRect(r.left-12,r.top-45,r.width+24,r.height+90);
            }
        }
        ctx.restore();
    }

    function paint() {
        frame = null;
        const center = scrollY + h/2;
        const index = centers.findIndex(y=>y>center);
        const stage = index<0 ? centers.length-1 : index===0 ? 0 :
            index - 1 + (center-centers[index-1])/(centers[index]-centers[index-1]);
        const active = Math.round(stage)-1;
        rail.hidden = active<0 || active>=links.length;
        links.forEach((link,i) => {
            if (i===active) link.setAttribute("aria-current","location");
            else link.removeAttribute("aria-current");
        });
        compose(reduced.matches ? 4 : stage);
        if (reduced.matches) return;
        scenes.slice(0,-1).forEach((el,i) => {
            const distance = Math.abs(center-centers[i]) - el.offsetHeight/2;
            el.firstElementChild.style.opacity = 1-ease((distance/h+.18)/.42);
        });
    }
    function queue() {
        if (frame==null) frame=requestAnimationFrame(paint);
    }
    function resize() {
        const newWidth = sky.clientWidth, newHeight = sky.clientHeight;
        // Reuse the expensive dust layer when a phone's address bar moves.
        const redrawSky = !w || w !== newWidth || Math.abs(newHeight-h)>140;
        w = newWidth;
        h = newHeight;
        if (!w || !h) return;
        portrait = w<=820;
        const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4000000/(w*h)));
        for (const canvas of redrawSky ? [field, sky] : [sky]) {
            canvas.width = Math.round(w*ratio);
            canvas.height = Math.round(h*ratio);
            canvas.getContext("2d").setTransform(ratio,0,0,ratio,0,0);
        }
        if (redrawSky) starfield();
        centers = scenes.map(el=>el.offsetTop+el.offsetHeight/2);
        queue();
    }
    window.addEventListener("scroll", queue, {passive:true});
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", queue);
    resize();
})();
