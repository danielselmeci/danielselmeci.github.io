/* Scroll choreography. Decoration only: every page is complete without this file. */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("anim")) return;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove("anim"); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out" });
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fine = matchMedia("(pointer: fine)").matches;

  /* Wrap each word so it can rise out of its own mask (links inside are kept). */
  const words = (el, masked = true) => {
    const out = [];
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 1) return walk(n);
      if (n.nodeType !== 3 || !n.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) { if (t) frag.append(" "); return; }
        const inner = document.createElement("span");
        inner.textContent = t;
        if (masked) {
          const mask = document.createElement("span");
          mask.className = "w";
          mask.append(inner);
          frag.append(mask);
        } else frag.append(inner);
        out.push(inner);
      });
      n.replaceWith(frag);
    });
    walk(el);
    return out;
  };

  /* ----- Home: dive through the branch ----- */
  const hero = $(".hero");
  if (hero) {
    const front = $(".hero-front"), back = $(".hero-back"), title = $(".hero-title"), water = $(".hero-water");
    gsap.set(front, { transformOrigin: "34% 58%" });
    gsap.set(back, { transformOrigin: "60% 60%" });
    gsap.set(title, { transformOrigin: "50% 60%" });
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".hero-track", start: "top top", end: "bottom bottom", scrub: 0.6 } })
      .to(".hero-copy", { autoAlpha: 0, y: -40, duration: 0.25 }, 0)
      .to(front, { scale: 4.2, ease: "power1.in", duration: 1 }, 0)
      .to(front, { autoAlpha: 0, duration: 0.25 }, 0.6)
      .to(back, { scale: 1.9, ease: "power1.in", duration: 1 }, 0)
      .to(water, { scale: 1.25, duration: 1 }, 0)
      .to(title, { scale: 1.5, ease: "power1.in", duration: 1 }, 0)
      .to(title, { autoAlpha: 0, duration: 0.2 }, 0.46)
      .fromTo(hero, { "--dive": 0 }, { "--dive": 1, duration: 0.45 }, 0.55);

    /* the branch hangs in a light wind */
    const sway = [gsap.fromTo(front, { rotation: -0.45 }, { rotation: 0.55, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      gsap.fromTo(back, { rotation: 0.3 }, { rotation: -0.35, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 })];

    /* anything that moves by itself can be stopped */
    const stop = document.createElement("button");
    stop.type = "button";
    stop.className = "motion-toggle";
    stop.textContent = "Stop background motion";
    stop.addEventListener("click", () => {
      const calm = root.classList.toggle("is-calm");
      sway.forEach((t) => t.paused(calm));
      stop.textContent = calm ? "Start background motion" : "Stop background motion";
    });
    $(".footer").append(stop);

    if (fine) {
      const layers = [[back, 10], [title, -12], [front, -34]].map(([el, d]) => [
        gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }), gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }), d,
      ]);
      hero.addEventListener("pointermove", (e) => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        layers.forEach(([qx, qy, d]) => { qx(x * d); qy(y * d * 0.6); });
      }, { passive: true });
    }
  }

  /* ----- Home: the statement lights up word by word ----- */
  const lead = $(".statement .lead");
  if (lead) {
    gsap.fromTo(words(lead, false), { opacity: 0.5 }, {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: lead, start: "top 78%", end: "bottom 45%", scrub: 0.4 },
    });
  }

  /* ----- Home: finalist plates turn past like slides of glass, the room changes with them ----- */
  const stage = $(".stage");
  if (stage) {
    const frames = $$(".frame", stage), n = frames.length;
    const plates = frames.map((f) => $(".plate", f)), rooms = frames.map((f) => $(".frame-room", f));
    /* each plate rests in front of the visitor for a while before the next one turns in */
    const settle = gsap.parseEase("power2.inOut");
    const show = (t) => {
      const i = Math.min(n - 1, Math.floor(t)), k = t - i;
      const at = i + settle(gsap.utils.clamp(0, 1, (k - 0.3) / 0.7));
      frames.forEach((f, j) => {
        const d = j - at, far = Math.abs(d);
        const on = far < 1.6;
        f.classList.toggle("is-live", far < 0.3);
        gsap.set(plates[j], {
          visibility: on ? "visible" : "hidden", transformPerspective: 1300,
          x: d * innerWidth * 0.84, z: -far * 380, rotationY: d * -52, zIndex: 20 - Math.round(far * 5),
        });
        const pic = $(".pic img", plates[j]);
        if (pic) gsap.set(pic, { scale: 1.12, xPercent: d * -5 });
        gsap.set(rooms[j], { autoAlpha: j === 0 ? 1 : gsap.utils.clamp(0, 1, 1 - d), scale: 1.08 + far * 0.1 });
      });
    };
    const pos = { t: 0 };
    show(0);
    const st = gsap.to(pos, {
      t: n - 1 + 0.3, ease: "none", onUpdate: () => show(pos.t),
      scrollTrigger: { trigger: ".frames", start: "top top", end: "bottom bottom", scrub: 0.6 },
    }).scrollTrigger;
    addEventListener("resize", () => show(pos.t));

    /* keyboard users: bring the focused plate to the front */
    stage.addEventListener("focusin", (e) => {
      const i = frames.indexOf(e.target.closest(".frame"));
      stage.scrollLeft = 0;
      if (i < 0 || !e.target.matches(":focus-visible")) return;
      window.scrollTo(0, st.start + ((i + 0.15) / (n - 0.7)) * (st.end - st.start));
    });
  }

  /* ----- Home: the globe flies to where each photograph was taken ----- */
  const world = $(".world");
  const canvas = world && $(".world-globe", world);
  const stops = world ? $$(".stop", world) : [];
  let globe = null;
  try { globe = canvas && window.makeGlobe && window.makeGlobe(canvas, stops.map((s) => [+s.dataset.lon, +s.dataset.lat])); } catch (e) { console.warn(e); }
  if (globe) {
    root.classList.add("has-globe");
    const g = globe.state, pins = $$(".pin", world), plane = $(".plane", world);
    const at = stops.map((s) => ({ lon: +s.dataset.lon, lat: +s.dataset.lat }));
    const START = 2.05, STAY = 0.75, FLY = 1.15;
    const arrive = (i) => START + i * (STAY + FLY);
    let tl;
    const build = () => {
      tl?.scrollTrigger.kill(); tl?.kill();
      globe.size();
      const W = canvas.clientWidth, H = canvas.clientHeight, wide = W >= 900;
      const far = wide ? Math.min(W * 0.27, H * 0.4) : Math.min(W * 0.41, H * 0.24);
      const near = wide ? Math.min(W * 0.46, H * 0.72) : Math.min(W * 0.95, H * 0.44);
      const home = wide ? { x: W * 0.72, y: H * 0.5 } : { x: W * 0.5, y: H * 0.36 };
      const spot = wide ? { x: W * 0.3, y: H * 0.42 } : { x: W * 0.5, y: H * 0.36 };
      const air = wide ? { x: W * 0.5, y: H * 0.5 } : { x: W * 0.5, y: H * 0.45 };
      /* the globe rises as a horizon, then draws back until the whole earth hangs there */
      Object.assign(g, { lon: -95, lat: 8, go: 0, r: Math.max(W, H) * 0.9, x: W * 0.5, y: H * 0.72 + Math.max(W, H) * 0.9 });
      gsap.set(".world-intro", { autoAlpha: 0, x: -40 });
      gsap.set(stops, { autoAlpha: 0 });
      gsap.set($$(".shot", world), { autoAlpha: 0 });
      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: world, start: "top 85%", end: "bottom bottom", scrub: 0.8 },
        onUpdate: () => { const t = tl.time(); stops.forEach((s, i) => s.classList.toggle("is-live", t > arrive(i) - 0.1 && t < arrive(i) + STAY + 0.05)); },
      });
      tl.to(g, { ...home, r: far, ease: "power2.inOut", duration: 0.85 }, 0)
        .to(g, { lon: -20, lat: 26, duration: 1.55 }, 0)
        .to(".world-intro", { autoAlpha: 1, x: 0, ease: "power2.out", duration: 0.2 }, 0.62)
        .to(".world-intro", { autoAlpha: 0, x: -40, duration: 0.18 }, 1.52)
        .to(g, { ...spot, r: near, lon: at[0].lon, lat: at[0].lat, ease: "power2.inOut", duration: 0.5 }, 1.55);
      stops.forEach((s, i) => {
        const t = arrive(i), shots = $$(".shot", s), last = i === stops.length - 1;
        tl.fromTo(s, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, t - 0.14)
          .fromTo($(".stop-name", s), { y: 60 }, { y: 0, ease: "power2.out", duration: 0.22 }, t - 0.14);
        /* photographs unfold out of the pin */
        shots.forEach((c, k) => {
          tl.fromTo(c, { autoAlpha: 0, scale: 0.08, xPercent: wide ? -190 - k * 60 : 0, yPercent: wide ? 10 : -170, rotationY: wide ? -80 : 0, rotation: (k - 1) * 14 },
            { autoAlpha: 1, scale: 1, xPercent: 0, yPercent: 0, rotationY: 0, rotation: 0, ease: "power3.out", duration: 0.34 }, t - 0.14 + k * 0.07);
        });
        tl.to(g, { r: near * 1.08, duration: STAY }, t);
        if (last) return;
        const off = t + STAY;
        tl.to(shots, { autoAlpha: 0, yPercent: -40, scale: 0.9, stagger: 0.03, ease: "power1.in", duration: 0.16 }, off - 0.12)
          .to(s, { autoAlpha: 0, duration: 0.14 }, off)
          .to(g, { lon: at[i + 1].lon, lat: at[i + 1].lat, ease: "sine.inOut", duration: FLY }, off)
          .to(g, { go: i + 1, ease: "sine.inOut", duration: FLY - 0.1 }, off + 0.05)
          .to(g, { ...air, r: far * 1.12, ease: "sine.inOut", duration: FLY / 2 }, off)
          .to(g, { ...spot, r: near, ease: "sine.inOut", duration: FLY / 2 }, off + FLY / 2);
      });
      tl.to({}, { duration: 0.12 });
    };
    build();
    let w0 = innerWidth, h0 = innerHeight;
    addEventListener("resize", () => {
      /* phone address bars change the height a little; only rebuild for a real resize */
      if (innerWidth === w0 && Math.abs(innerHeight - h0) < 140) return globe.size();
      w0 = innerWidth; h0 = innerHeight; build(); ScrollTrigger.refresh();
    });

    let seen = false;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(world);
    gsap.ticker.add(() => {
      if (!seen) return;
      globe.draw();
      const here = stops.findIndex((s) => s.classList.contains("is-live"));
      pins.forEach((p, i) => {
        const q = globe.project(i);
        p.style.transform = `translate(${q.x}px, ${q.y}px)`;
        p.firstChild.style.opacity = here < 0 || here === i ? 1 : 0;
        p.style.opacity = Math.max(0, Math.min(1, q.z * 5)) * (g.go >= i - 0.02 || g.go === 0 ? 1 : 0.4);
      });
      const h = globe.head(), up = Math.min(1, Math.min(h.t, 1 - h.t) * 14);
      plane.style.opacity = g.go > 0 && h.z > -0.05 ? up : 0;
      plane.style.transform = `translate(${h.x}px, ${h.y}px) rotate(${h.angle}deg) scale(${0.6 + up * 0.7})`;
    });

    /* turn it by hand; it swings back when let go */
    let held = null;
    canvas.addEventListener("pointerdown", (e) => {
      held = [e.clientX - g.dragLon * -1 * g.r / 57, e.clientY - g.dragLat * g.r / 57];
      gsap.killTweensOf(g, "dragLon,dragLat");
      canvas.setPointerCapture(e.pointerId); canvas.classList.add("is-held");
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!held) return;
      g.dragLon = (held[0] - e.clientX) * 57 / g.r;
      if (e.pointerType === "mouse") g.dragLat = Math.max(-60 - g.lat, Math.min(70 - g.lat, (e.clientY - held[1]) * 57 / g.r));
    });
    const drop = () => {
      if (!held) return;
      held = null; canvas.classList.remove("is-held");
      g.dragLon = ((g.dragLon + 540) % 360) - 180;
      gsap.to(g, { dragLon: 0, dragLat: 0, duration: 2.2, ease: "elastic.out(1, 0.75)", delay: 0.5 });
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => canvas.addEventListener(n, drop));

    /* keyboard users: fly to the focused photograph */
    world.addEventListener("focusin", (e) => {
      const i = stops.indexOf(e.target.closest(".stop"));
      const t = i >= 0 ? arrive(i) + STAY / 2 : 1.2;
      if (!e.target.matches(":focus-visible")) return;
      const st = tl.scrollTrigger;
      window.scrollTo(0, st.start + (t / tl.duration()) * (st.end - st.start));
    });
  }

  /* ----- Ventures: glass cards swing in, then lean towards the pointer ----- */
  const reveal = (el, vars) => ({ trigger: el, start: "top 84%", ...vars });
  if ($(".venture")) {
    const cards = $$(".venture");
    gsap.from(cards, {
      x: 220, rotationY: -42, autoAlpha: 0, transformOrigin: "0% 50%", duration: 1.3, stagger: 0.14, ease: "expo.out",
      scrollTrigger: reveal(".venture-grid"),
    });
    gsap.from(".venture > img", { scale: 0, rotation: -90, duration: 1.1, delay: 0.35, stagger: 0.14, ease: "back.out(1.6)", scrollTrigger: reveal(".venture-grid") });
    gsap.fromTo(".ventures-photo", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".ventures", start: "top bottom", end: "bottom top", scrub: true } });
    if (fine) cards.forEach((c) => {
      const lean = (rx, ry) => gsap.to(c, { rotationX: rx, rotationY: ry, transformOrigin: "50% 50%", duration: 0.7, overwrite: "auto" });
      c.addEventListener("pointermove", (e) => {
        const b = c.getBoundingClientRect();
        lean(((e.clientY - b.top) / b.height - 0.5) * -9, ((e.clientX - b.left) / b.width - 0.5) * 11);
      }, { passive: true });
      c.addEventListener("pointerleave", () => lean(0, 0));
    });
  }

  /* ----- Contact: the photograph opens from the berry ----- */
  const cp = $(".contact-photo");
  if (cp) {
    gsap.fromTo(cp, { clipPath: "circle(5% at 48% 50%)" }, {
      clipPath: "circle(100% at 48% 50%)", ease: "power1.inOut",
      scrollTrigger: { trigger: cp, start: "top 75%", end: "top 5%", scrub: 0.5 },
    });
    gsap.from(".contact-body", { y: 90, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: reveal(".contact-body", { start: "top 72%" }) });
  }

  /* ----- Every page: headlines rise word by word ----- */
  $$("main h2").filter((h) => !h.closest("dialog")).forEach((h) => {
    gsap.from(words(h), { yPercent: 112, rotation: 5, transformOrigin: "0 100%", duration: 1.1, stagger: 0.07, ease: "power4.out", scrollTrigger: reveal(h, { start: "top 88%" }) });
  });
  $$(".about-text h1, .press-top h1, .lost h1").forEach((h) => {
    gsap.from(words(h), { yPercent: 112, duration: 1.2, stagger: 0.1, ease: "power4.out" });
  });

  /* ----- Glass sheets slide up over the photograph ----- */
  $$(".sheet").forEach((s) => gsap.from(s, { y: 110, scale: 0.965, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "top 55%", scrub: 0.4 } }));
  if ($(".room:not(.room-blue)")) gsap.fromTo(".room", { scale: 1.02 }, { scale: 1.16, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.6 } });
  if ($("#blue-series")) gsap.fromTo(".room-blue", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: "#blue-series", start: "top 90%", end: "top 25%", scrub: true } });

  /* ----- Photography ----- */
  if ($(".duo")) {
    const wide = innerWidth > 700;
    gsap.from(".duo a", { clipPath: (i) => (wide ? (i ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)") : i ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)"), duration: 1.5, ease: "expo.inOut" });
    gsap.from(".duo img", { scale: 1.35, duration: 2.2, ease: "power3.out", clearProps: "scale" });
    gsap.from(".duo span", { yPercent: 60, autoAlpha: 0, duration: 1.1, stagger: 0.12, delay: 0.8 });
  }
  $$(".g-card").forEach((c) => {
    const btn = $(".g-open", c), img = $("img", c);
    gsap.timeline({ scrollTrigger: reveal(btn, { start: "top 86%" }) })
      .fromTo(btn, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" })
      .from($$("figcaption > *", c), { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.75);
    gsap.fromTo(img, { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { trigger: btn, start: "top bottom", end: "bottom 60%", scrub: true } });
  });

  /* ----- About ----- */
  if ($(".about-photo")) {
    gsap.from(".about-photo", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.5, ease: "expo.inOut" });
    gsap.from(".about-photo img", { scale: 1.25, duration: 2.2, ease: "power3.out" });
    gsap.from(".about-text .role", { y: 24, autoAlpha: 0, duration: 0.9, delay: 0.7 });
  }
  const markers = $$(".map-marker");
  if (markers.length) {
    const land = $(".map-land");
    gsap.timeline({ scrollTrigger: reveal(".exhibition-map", { start: "top 72%" }) })
      .fromTo(land, { opacity: 0 }, { opacity: 0.65, duration: 1.4 })
      .from(markers.map((m) => m.children).flatMap((c) => [...c]), { scale: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(3)", stagger: 0.05, clearProps: "transform" }, 0.35);
  }
  ScrollTrigger.batch(".rows > li, .exhibition-item, .facts > div, .platforms a, .three > div, .press-block .bio-card, .media-item, .angle-list li, .coverage-list li, .story-copy p", {
    start: "top 92%", once: true,
    onEnter: (els) => gsap.fromTo(els, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.06, clearProps: "transform,opacity,visibility" }),
  });

  /* ----- Links that jump within the page glide there ----- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]:not(.skip)');
    const to = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1));
    if (!to || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    to.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", a.hash);
  });

  /* The exhibitions list changes the page height */
  $("#exhibitionToggle")?.addEventListener("click", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => ScrollTrigger.refresh());
})();
