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
      .to(title, { autoAlpha: 0, duration: 0.2 }, 0.72)
      .fromTo(hero, { "--dive": 0 }, { "--dive": 1, duration: 0.35 }, 0.65);

    /* the branch hangs in a light wind */
    gsap.fromTo(front, { rotation: -0.45 }, { rotation: 0.55, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.fromTo(back, { rotation: 0.3 }, { rotation: -0.35, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 });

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
    gsap.fromTo(words(lead, false), { opacity: 0.16 }, {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: lead, start: "top 78%", end: "bottom 45%", scrub: 0.4 },
    });
  }

  /* ----- Home: the finalist photographs approach out of the distance ----- */
  const stage = $(".stage");
  if (stage) {
    const frames = $$(".frame", stage);
    const track = $(".frames");
    const STEP = 1, HOLD = 0.34, IN = 1.15, OUT = 0.55;
    const total = IN + (frames.length - 1) * STEP + HOLD;
    const live = (t) => frames.forEach((f, i) => {
      const a = IN + i * STEP;
      f.classList.toggle("is-live", t > a - 0.3 && t < a + HOLD + 0.15);
    });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      onUpdate: () => live(tl.time()),
      scrollTrigger: { trigger: track, start: "top 60%", end: "bottom bottom", scrub: 0.7 },
    });
    frames.forEach((f, i) => {
      const at = IN + i * STEP, side = i % 2 ? 1 : -1, last = i === frames.length - 1;
      const text = f.lastElementChild;
      gsap.set(f, { zIndex: frames.length - i });
      tl.fromTo(f, { z: -3400, xPercent: side * 62, yPercent: side * -26, rotationY: side * -24 },
          { z: 0, xPercent: 0, yPercent: 0, rotationY: 0, ease: "power2.out", duration: IN }, at - IN)
        .fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, at - IN)
        .fromTo(text, { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.35 }, at - 0.32)
        .to(stage, { backgroundColor: getComputedStyle(f).getPropertyValue("--c").trim(), duration: 0.5 }, at - 0.55)
        .to(f, { z: 36, duration: HOLD }, at);
      if (!last) {
        tl.to(text, { autoAlpha: 0, duration: 0.2 }, at + HOLD)
          .to(f, { z: 940, xPercent: side * -30, yPercent: 8, rotationY: side * 14, ease: "power1.in", duration: OUT }, at + HOLD)
          .to(f, { autoAlpha: 0, duration: 0.13 }, at + HOLD + OUT - 0.14);
      }
    });
    tl.to({}, { duration: 0.001 }, total);

    /* keyboard users: bring the focused photograph to the camera */
    stage.addEventListener("focusin", (e) => {
      const i = frames.indexOf(e.target.closest(".frame"));
      if (i < 0 || frames[i].classList.contains("is-live") || !e.target.matches(":focus-visible")) return;
      const st = tl.scrollTrigger;
      window.scrollTo(0, st.start + ((IN + i * STEP + HOLD / 2) / tl.duration()) * (st.end - st.start));
    });
  }

  /* ----- Home: towers grow into the skyline ----- */
  if ($(".skyline")) {
    gsap.from(".skyline a", {
      clipPath: "inset(100% 0% 0% 0%)", yPercent: 14, duration: 1.5, ease: "expo.out", stagger: 0.14,
      scrollTrigger: { trigger: ".skyline", start: "top 80%" },
    });
    $$(".skyline img").forEach((img, i) => gsap.fromTo(img, { yPercent: -5 - i, scale: 1.16 }, {
      yPercent: 5 + i * 0.5, ease: "none", scrollTrigger: { trigger: ".skyline", start: "top bottom", end: "bottom top", scrub: true },
    }));
    gsap.set(".skyline img", { transition: "none" });
  }

  /* ----- Ventures: rules draw themselves, icons drop in ----- */
  const reveal = (el, vars) => ({ trigger: el, start: "top 84%", ...vars });
  $$(".venture").forEach((v) => {
    gsap.timeline({ scrollTrigger: reveal(v) })
      .from($("img", v), { scale: 0, rotation: -120, duration: 1.1, ease: "back.out(1.5)" })
      .from(words($("h3", v)), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "power4.out" }, 0.1)
      .from(v.lastElementChild.children, { y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.09 }, 0.25);
  });

  /* ----- Coloured sections open out to full width ----- */
  $$(".gold, section.berry:not(.contact)").forEach((s) => {
    if (s.previousElementSibling?.matches(".paper")) return; // dark corners would flash on white
    gsap.fromTo(s, { clipPath: "inset(0% 7% 0% 7% round 2.5rem)" }, {
      clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none",
      scrollTrigger: { trigger: s, start: "top bottom", end: "top 25%", scrub: true },
    });
  });

  /* ----- Contact: the photograph opens from the berry ----- */
  const cp = $(".contact-photo");
  if (cp) {
    gsap.fromTo(cp, { clipPath: "circle(7% at 50% 55%)" }, {
      clipPath: "circle(100% at 50% 55%)", ease: "power1.inOut",
      scrollTrigger: { trigger: cp, start: "top 65%", end: "top 0%", scrub: 0.5 },
    });
    gsap.from(".contact-body > :not(h2)", { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.1, scrollTrigger: reveal(".contact-body", { start: "top 45%" }) });
  }

  /* ----- Every page: headlines rise word by word ----- */
  $$("main h2").filter((h) => !h.closest("dialog")).forEach((h) => {
    gsap.from(words(h), { yPercent: 112, rotation: 5, transformOrigin: "0 100%", duration: 1.1, stagger: 0.07, ease: "power4.out", scrollTrigger: reveal(h, { start: "top 88%" }) });
  });
  $$(".about-text h1, .press-top h1, .lost h1").forEach((h) => {
    gsap.from(words(h), { yPercent: 112, duration: 1.2, stagger: 0.1, ease: "power4.out" });
  });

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
    const a = e.target.closest('a[href^="#"]');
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
