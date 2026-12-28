/* The home page photograph, its camera data, and the globe that flies to where it was taken.
   The globe is a plain 2D canvas: no WebGL context to lose on a phone, and it draws only when something changes.
   Land: Natural Earth 110m, one row per latitude as [lat, points in full circle, start, length, start, length, ...] */
(() => {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const $ = (s) => hero.querySelector(s);
  const holder = $(".hero-photo"), focus = $(".focus"), card = $(".where"), canvas = $(".globe"), strip = $(".frames");
  const buttons = [...strip.querySelectorAll("button")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const ctx = canvas.getContext("2d");
  const LAND = [[-54.85,180,55,3],[-53.7,185,55,3],[-52.55,190,56,3],[-51.4,195,57,4,65,2],[-50.25,200,59,3],[-49.1,205,60,5,142,1],[-47.95,210,62,5],[-46.8,214,63,5],[-45.65,219,65,4,211,3],[-44.5,223,66,6,216,2],[-43.35,228,68,5,207,1,222,2],[-42.2,232,69,6,210,2,227,2],[-41.05,236,70,7,213,1,215,1,231,3],[-39.9,240,71,8,237,2],[-38.75,244,73,9,221,1,241,2],[-37.6,248,74,11,221,7,245,1],[-36.45,252,75,12,224,8,248,1],[-35.3,255,77,10,226,9],[-34.15,259,78,13,143,3,213,3,227,1,229,10],[-33,263,80,14,145,7,217,6,230,13],[-31.85,266,81,14,147,8,219,10,231,15],[-30.7,269,82,15,148,10,221,28],[-29.55,272,83,16,149,11,223,29],[-28.4,275,84,17,150,13,225,30],[-27.25,278,85,17,151,14,228,30],[-26.1,281,86,17,153,13,230,31],[-24.95,284,87,18,154,15,177,3,232,31],[-23.8,286,88,19,155,17,178,3,234,30],[-22.65,289,89,22,157,17,180,3,236,30],[-21.5,291,89,24,157,18,181,4,239,28],[-20.35,294,90,25,158,18,184,3,244,25],[-19.2,296,91,25,159,19,185,4,248,21],[-18.05,298,91,26,159,21,186,4,251,19,296,1],[-16.9,300,90,28,160,23,187,5,254,12,268,4,299,1],[-15.75,301,89,29,161,24,190,3,255,10,269,4],[-14.6,303,88,31,162,24,192,2,258,2,261,5,271,3],[-13.45,304,88,32,163,24,194,1,262,5,272,2],[-12.3,306,88,33,165,23,265,5,274,1],[-11.15,307,88,34,166,23,275,1],[-10,308,88,36,166,23,257,1,260,1,281,2],[-8.85,309,87,38,166,23,255,2,258,1,262,2,276,2,281,2],[-7.7,310,87,39,167,22,248,6,274,9],[-6.55,311,86,40,167,23,247,3,276,8,290,1],[-5.4,312,86,40,167,23,247,1,260,1,276,7,286,2,290,1],[-4.25,312,86,38,166,25,245,3,260,1,262,1,273,9],[-3.1,313,87,36,166,26,245,4,254,4,260,3,268,2,272,2,275,6],[-1.95,313,87,31,165,28,245,3,253,5,261,2,272,2,276,2],[-0.8,313,87,29,165,29,244,3,252,7,261,1,263,1,268,1,271,2],[0.35,313,87,26,165,30,243,4,252,7,261,1,264,1,268,1],[1.5,313,88,26,165,31,243,3,247,1,252,8,268,1],[2.65,313,89,24,165,32,242,2,245,2,254,5],[3.8,312,90,22,164,34,240,2,244,2,255,3],[4.95,312,89,22,149,2,154,1,161,37,239,2,244,2,256,3],[6.1,311,89,18,147,10,160,38,225,1,243,1,256,2,263,2],[7.25,311,89,16,145,54,225,2,242,1,261,1,263,2],[8.4,310,84,3,88,16,144,55,222,1,224,2,240,2,261,1,263,1],[9.55,309,82,2,90,3,94,9,143,55,221,2,239,1,245,1,256,1,260,1],[10.7,308,81,2,90,6,101,1,142,50,193,5,220,3,239,1,243,4,256,1,260,2],[11.85,306,80,2,92,1,140,50,196,1,218,3,237,1,241,5],[13,305,79,3,139,50,190,1,216,5,236,10,255,1],[14.15,304,75,7,138,50,189,5,215,5,235,10,254,2],[15.3,302,73,8,137,48,187,8,214,5,233,10,252,1],[16.45,300,68,9,137,46,186,8,212,7,229,2,232,8,251,1],[17.6,298,65,11,136,45,184,11,210,8,228,10,249,2],[18.75,296,63,7,73,3,89,3,135,44,182,13,208,10,226,10,238,1],[19.9,294,20,1,61,8,74,2,84,1,134,44,181,14,207,11,223,11,237,1],[21.05,292,61,7,73,3,83,2,133,44,178,16,204,13,221,13,235,1],[22.2,290,60,7,77,1,80,3,132,43,177,17,201,17,219,18],[23.35,287,56,1,59,7,131,41,175,16,199,38,240,1],[24.5,285,58,8,81,1,131,40,173,11,186,2,196,41],[25.65,282,56,9,78,1,130,38,170,12,185,1,187,48],[26.8,279,52,1,55,10,76,2,79,1,129,37,168,11,181,2,184,49],[27.95,277,51,1,53,11,75,2,129,36,166,10,179,53],[29.1,274,50,1,52,13,74,2,130,44,176,54],[30.25,270,51,17,71,3,128,99],[31.4,267,48,1,50,24,127,19,149,5,156,2,160,64],[32.55,264,47,27,126,17,148,1,158,63,228,1],[33.7,260,45,29,125,13,156,62,226,3],[34.85,257,43,32,124,13,152,1,155,59,219,1,223,6],[36,253,42,32,127,7,152,60,216,2,223,3],[37.15,250,41,32,119,5,132,1,135,1,140,1,144,17,163,48,213,2,220,3],[38.3,246,39,33,117,6,134,1,138,2,142,15,160,44,209,2,219,1],[39.45,242,38,33,115,6,127,1,132,1,135,2,139,16,157,45,203,1,206,1,216,1],[40.6,238,37,33,114,6,125,1,129,2,132,3,139,13,154,45,200,5,212,1],[41.75,234,37,35,112,7,123,1,125,3,130,6,139,2,145,4,153,49,208,1],[42.9,229,36,34,109,8,122,2,126,7,141,4,148,52,204,3],[44.05,225,35,35,72,1,112,6,119,2,123,8,137,6,145,53,201,3],[45.2,221,35,35,71,2,110,19,131,2,134,6,143,52],[46.35,216,34,37,108,19,128,2,131,7,140,51,194,1],[47.5,211,33,35,73,2,104,84,189,1],[48.65,207,32,32,65,2,70,3,101,84],[49.8,202,30,1,32,32,65,1,69,1,102,78,181,1],[50.95,197,29,38,96,3,100,76,177,1],[52.1,192,28,25,54,13,91,2,94,3,99,74,180,1],[53.25,187,27,24,53,12,89,2,92,2,97,70,175,2],[54.4,182,26,24,51,12,87,2,90,1,96,1,100,61,170,3],[55.55,177,9,1,24,23,51,8,87,1,93,3,99,57,165,4],[56.7,172,10,1,23,21,50,7,84,1,90,1,92,2,97,56,161,3],[57.85,167,11,1,22,19,48,7,81,1,89,3,95,54,157,2],[59,161,9,3,19,20,46,4,51,2,83,2,86,3,91,54,149,1,152,2],[60.15,156,6,6,13,1,16,22,45,3,50,1,59,1,81,6,88,1,91,55,148,3],[61.3,150,6,30,43,3,55,3,78,5,84,57,142,1,144,4],[62.45,145,6,30,39,1,45,1,53,3,75,5,82,62],[63.6,139,8,27,36,3,42,3,50,4,62,1,73,5,79,60],[64.75,134,2,1,6,1,8,29,38,5,48,4,59,3,72,3,77,3,81,1,83,51],[65.9,128,0,4,5,29,38,2,41,1,46,5,56,3,69,8,79,49],[67.05,122,0,2,6,28,37,3,43,7,66,9,76,1,78,8,87,35],[68.2,116,0,1,5,17,24,1,27,3,31,1,35,2,41,8,64,7,75,5,81,1,83,33],[69.35,110,6,7,14,5,20,4,25,1,27,1,29,2,32,3,40,8,61,5,74,1,76,31,108,2],[70.5,104,6,3,20,3,25,1,27,6,37,8,59,2,72,27],[71.65,99,16,5,25,5,35,9,64,1,69,16,86,1,88,3],[72.8,93,15,1,19,1,21,2,24,3,33,8,65,1,68,12,83,1],[73.95,87,14,2,21,1,30,9,57,1,65,6],[75.1,80,16,1,18,5,27,9,53,1,60,6,71,3],[76.25,74,12,1,16,1,18,1,23,10,50,2,58,3],[77.4,68,12,1,18,2,22,9,37,1,54,1],[78.55,62,12,2,15,13,34,1,49,1],[79.7,56,14,3,18,8,30,1,32,1,43,1],[80.85,50,12,11,32,1,38,1],[82,44,11,8]];
  const RAD = Math.PI / 180;
  const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
  const land = [];
  LAND.forEach(([lat, n, ...runs]) => {
    for (let i = 0; i < runs.length; i += 2)
      for (let k = 0; k < runs[i + 1]; k++) land.push(...vec(-180 + (360 * (runs[i] + k)) / n, lat));
  });
  const pts = buttons.map((b) => vec(+b.dataset.lon, +b.dataset.lat));

  /* ----- the yellow box over the subject, placed the same way the browser crops the photo ----- */
  let current = 0;
  const place = () => {
    const d = buttons[current].dataset;
    const [w, h] = d.size.split(" ").map(Number), [fx, fy] = d.focus.split(" ").map(Number);
    const [px, py] = d.pos.split(" ").map((v) => parseFloat(v) / 100);
    const cw = holder.clientWidth, ch = holder.clientHeight, k = Math.max(cw / w, ch / h);
    const x = (cw - w * k) * px + fx * w * k, y = (ch - h * k) * py + fy * h * k;
    focus.style.translate = `${x}px ${y}px`;
    /* never let it sit on the globe or the name */
    focus.hidden = false;
    const box = focus.getBoundingClientRect();
    /* measure the words themselves, not the full-width blocks around them */
    const range = document.createRange();
    const words = [...hero.querySelectorAll(".hero-id h1 > *, .hero-id p")].map((el) => {
      range.selectNodeContents(el);
      const r = range.getBoundingClientRect(), air = parseFloat(getComputedStyle(el).fontSize) * 0.18; /* space above the capitals */
      return { left: r.left, right: r.right, width: r.width, top: r.top + air, bottom: r.bottom };
    });
    const hits = [card.getBoundingClientRect(), $(".film").getBoundingClientRect(), ...words].some((r) =>
      r.width && box.left < r.right - 8 && box.right > r.left + 8 && box.top < r.bottom - 8 && box.bottom > r.top + 8);
    focus.hidden = hits;
  };

  /* ----- globe ----- */
  const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const slerp = (a, b, t) => {
    const w = angle(a, b);
    if (w < 1e-4) return b.slice();
    const p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w);
    return a.map((v, i) => v * p + b[i] * q);
  };
  /* a leg lifts off the ground in proportion to its length */
  const along = (a, b, t) => {
    const h = 1.004 + 0.13 * angle(a, b) * Math.sin(Math.PI * t);
    return slerp(a, b, t).map((v) => v * h);
  };

  let view = pts[0].slice(), from = null, flight = null, frame = 0;
  let W = 0, R = 0, zoom = 1, cosA = 1, sinA = 0, cosB = 1, sinB = 0;
  const screen = (x, y, z) => {
    const px = x * cosA - z * sinA, z1 = x * sinA + z * cosA;
    return [W / 2 + px * R, W / 2 - (y * cosB - z1 * sinB) * R, y * sinB + z1 * cosB];
  };
  const PLANE = new Path2D("M22 12c0-.9-.9-1.5-2-1.5h-5.2L9.5 2H7.4l2.6 8.5H5.3L3.6 8.2H2L3.1 12 2 15.8h1.6l1.7-2.3H10L7.4 22h2.1l5.3-8.5H20c1.1 0 2-.6 2-1.5z");
  const SHADES = [0.12, 0.38, 0.65, 0.9];

  const leg = (a, b, upTo) => {
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 64; i++) {
      const [x, y, z] = screen(...along(a, b, (upTo * i) / 64));
      const hidden = z < 0 && Math.hypot(x - W / 2, y - W / 2) < R;
      if (!hidden) pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      pen = !hidden;
    }
    ctx.strokeStyle = "#ffd45a"; ctx.lineWidth = Math.max(1.5, W * 0.008); ctx.lineCap = "round"; ctx.stroke();
  };

  const draw = () => {
    if (!W) return;
    const lat = Math.asin(Math.max(-1, Math.min(1, view[1]))), lon = Math.atan2(view[0], view[2]);
    cosA = Math.cos(lon); sinA = Math.sin(lon); cosB = Math.cos(lat); sinB = Math.sin(lat);
    R = W * 0.43 * zoom;
    const c = W / 2;
    ctx.clearRect(0, 0, W, W);

    const halo = ctx.createRadialGradient(c, c, R * 0.98, c, c, R * 1.15);
    halo.addColorStop(0, "rgba(255,212,90,0.38)"); halo.addColorStop(1, "rgba(255,212,90,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(c, c, R * 1.15, 0, 7); ctx.fill();
    const body = ctx.createRadialGradient(c - R * 0.45, c - R * 0.5, R * 0.1, c, c, R);
    body.addColorStop(0, "#3a4456"); body.addColorStop(0.65, "#141a26"); body.addColorStop(1, "#1d2433");
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.fill();

    /* dots are grouped by depth: one colour change per group */
    const dot = Math.max(1, R * 0.0125), groups = SHADES.map(() => []);
    for (let i = 0; i < land.length; i += 3) {
      const [x, y, z] = screen(land[i], land[i + 1], land[i + 2]);
      if (z > 0) groups[Math.min(3, (z * 4) | 0)].push(x, y, dot * (0.55 + 0.45 * z));
    }
    groups.forEach((g, i) => {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + SHADES[i] * 0.6})`;
      for (let k = 0; k < g.length; k += 3) ctx.fillRect(g[k] - g[k + 2] / 2, g[k + 1] - g[k + 2] / 2, g[k + 2], g[k + 2]);
    });

    if (from) leg(from, flight ? flight.to : pts[current], flight ? flight.e : 1);

    const unit = Math.max(0.6, W / 260);
    pts.forEach((p, i) => {
      const [x, y, z] = screen(...p);
      if (z <= 0) return;
      const on = i === current && !flight;
      ctx.fillStyle = "rgba(255,212,90,0.3)"; ctx.beginPath(); ctx.arc(x, y, (on ? 11 : 6) * unit, 0, 7); ctx.fill();
      ctx.fillStyle = "#ffd45a"; ctx.beginPath(); ctx.arc(x, y, (on ? 4.5 : 2.5) * unit, 0, 7); ctx.fill();
    });

    if (flight) {
      const t = flight.e;
      const a = screen(...along(from, flight.to, Math.max(0, t - 0.01))), b = screen(...along(from, flight.to, Math.min(1, t + 0.01))), p = screen(...along(from, flight.to, t));
      const size = unit * (1 + 0.4 * Math.sin(Math.PI * t));
      ctx.save();
      ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); ctx.scale(size, size); ctx.translate(-12, -12);
      ctx.strokeStyle = "rgba(0,0,0,0.55)"; ctx.lineWidth = 2.5; ctx.stroke(PLANE); ctx.fillStyle = "#fff"; ctx.fill(PLANE);
      ctx.restore();
    }
  };

  const tick = (now) => {
    const f = flight;
    if (!f) return;
    f.start ??= now;
    const t = Math.min(1, (now - f.start) / f.ms);
    f.e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    view = slerp(f.look, f.to, f.e);
    zoom = 1 - 0.1 * Math.min(1, f.far) * Math.sin(Math.PI * f.e);
    if (t === 1) { flight = null; zoom = 1; draw(); return; }
    draw();
    frame = requestAnimationFrame(tick);
  };

  const fly = (origin, to) => {
    cancelAnimationFrame(frame);
    const far = angle(origin, to);
    zoom = 1;
    if (calm.matches || far < 0.02) { flight = null; from = far < 0.02 ? null : origin; view = to.slice(); draw(); return; }
    from = origin;
    flight = { to, look: view.slice(), e: 0, far, ms: 1200 + 600 * Math.min(2, far) };
    frame = requestAnimationFrame(tick);
  };

  /* ----- choosing a frame changes the photograph, its camera data and the globe ----- */
  let wanted = 0;
  const choose = (i) => {
    if (i === wanted) return;
    wanted = i;
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    const d = buttons[i].dataset;
    const img = new Image();
    img.sizes = d.sizes; img.srcset = d.srcset; img.src = d.src; img.alt = d.alt;
    img.draggable = false; img.style.objectPosition = d.pos;
    const origin = flight ? slerp(from, flight.to, flight.e) : pts[current];
    const show = () => {
      if (wanted !== i) return;
      current = i;
      holder.append(img);
      const old = [...holder.children].slice(0, -1);
      const drop = () => old.forEach((o) => o.remove());
      if (calm.matches || !img.animate) drop();
      else img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease" }).finished.then(drop, drop);
      $(".ex-title").textContent = d.title;
      $(".ex-camera").textContent = d.camera;
      $(".ex-date").textContent = d.date;
      $(".ex-link").href = `photography/#${d.slug}`;
      card.querySelector("b").textContent = d.city;
      card.querySelector("figcaption span").textContent = d.coords;
      focus.querySelector("span").textContent = d.subject;
      $(".hero-glow").src = buttons[i].querySelector("img").src;
      place();
      fly(origin, pts[i]);
    };
    img.decode().then(show, show);
  };
  buttons.forEach((b, i) => b.addEventListener("click", () => choose(i)));

  /* drag to turn: sideways on touch (vertical swipes still scroll the page), any direction with a mouse */
  let held = null;
  canvas.addEventListener("pointerdown", (e) => { held = [e.clientX, e.clientY]; });
  canvas.addEventListener("pointermove", (e) => {
    if (!held) return;
    const dx = e.clientX - held[0], dy = e.clientY - held[1];
    if (Math.abs(dx) + Math.abs(dy) < 3) return;
    if (!canvas.hasPointerCapture(e.pointerId)) canvas.setPointerCapture(e.pointerId);
    held = [e.clientX, e.clientY];
    cancelAnimationFrame(frame); flight = null; from = null; zoom = 1;
    const lon = Math.atan2(view[0], view[2]) / RAD - (dx / R) / RAD;
    let lat = Math.asin(view[1]) / RAD;
    if (e.pointerType === "mouse") lat = Math.max(-70, Math.min(75, lat + (dy / R) / RAD));
    view = vec(lon, lat);
    draw();
  });
  ["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => (held = null)));

  const size = () => {
    const next = canvas.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
    if (!next) return;
    W = next;
    canvas.width = canvas.height = Math.round(W * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  card.hidden = false;
  strip.hidden = false;
  new ResizeObserver(size).observe(canvas);
  const settle = new ResizeObserver(place);
  [holder, $(".hero-id"), $(".film")].forEach((el) => settle.observe(el));
  document.fonts?.ready.then(place);
  /* phones may discard a canvas while the page is in the background */
  addEventListener("pageshow", size);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) size(); });
  canvas.addEventListener("contextrestored", size);

  /* one flight on arrival, then it waits for you */
  if (!calm.matches) {
    const havana = pts[1];
    view = havana.slice();
    setTimeout(() => { if (wanted === 0 && !flight && !held) fly(havana, pts[0]); }, 700);
  }
})();
