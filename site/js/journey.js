/* History as a journey: a still world map fills the screen. Scrolling flies the view from
   stop to stop, draws the path behind a pen, and pops up a card at each stop.
   Scroll is split into units: an intro, one unit per stop, and an outro.
   In a stop's unit the first part is travel; the rest holds the stop with its card up. */
(() => {
  const { esc, icon } = window.JW;
  const root = document.querySelector(".jr");
  if (!root) return;
  const H = window.HISTORY || [];
  const known = (v) => v && v !== "TBC" && v !== "?";

  /* ---- map projection: Natural Earth, centred on the Pacific. Must match assets/history/world.svg ---- */
  const MAP = { w: 2000, h: 1040, k: 358.55132439842356, tx: 1000, ty: 520, rot: 152 };
  const DEG = Math.PI / 180, DEG_PX = MAP.k * DEG * 0.8707; // map px per degree of longitude at the equator
  function project(lon, lat) {
    const l = (((lon + MAP.rot + 540) % 360) - 180) * DEG, p = lat * DEG, p2 = p * p, p4 = p2 * p2;
    const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [MAP.tx + MAP.k * x, MAP.ty - MAP.k * y];
  }

  const pts = H.map((h) => project(h.lon, h.lat));
  const spans = H.map((h) => (h.span || 10) * DEG_PX);

  // whole-route view for the intro and outro
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  const overview = { c: [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2], w: Math.max(bb[2] - bb[0], (bb[3] - bb[1]) * 1.6) * 1.35, centred: true };
  const cam = (i) => (i < 0 || i >= H.length ? { ...overview, w: overview.w * (narrow ? 1.75 : 1) } : { c: pts[i], w: spans[i] });

  // each leg is a quadratic curve that bows away from the equator line, like a flight path
  const legs = pts.slice(1).map((b, i) => {
    const a = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    let nx = -dy / d, ny = dx / d;
    if (ny > 0) { nx = -nx; ny = -ny; } // bow upward on screen
    const bow = d * 0.22;
    return { a, b, c: [(a[0] + b[0]) / 2 + nx * bow, (a[1] + b[1]) / 2 + ny * bow], d };
  });
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerp2 = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
  function legAt(L, t) { // de Casteljau split: the drawn part of the curve, and where the pen is
    const p01 = lerp2(L.a, L.c, t), p12 = lerp2(L.c, L.b, t), pen = lerp2(p01, p12, t);
    return { d: `M${L.a[0]},${L.a[1]} Q${p01[0]},${p01[1]} ${pen[0]},${pen[1]}`, pen };
  }
  const full = (L) => `M${L.a[0]},${L.a[1]} Q${L.c[0]},${L.c[1]} ${L.b[0]},${L.b[1]}`;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (t) => Math.max(0, Math.min(1, t));

  /* ---- build the DOM ---- */
  const stage = root.querySelector(".jr-stage"), svg = root.querySelector(".jr-map"), land = svg.querySelector(".jr-land");
  const routeG = svg.querySelector(".jr-route"), pinsEl = root.querySelector(".jr-pins"), cardsEl = root.querySelector(".jr-cards");
  routeG.innerHTML = legs.map(() => `<path class="jr-leg"/>`).join("");
  const legEls = [...routeG.children];
  pinsEl.innerHTML = H.map((h) => `<span class="jr-pin"><i></i><b>${esc(h.label || (known(h.place) ? h.place.split(",")[0] : h.title))}</b></span>`).join("") + `<span class="jr-pen"></span>`;
  const pinEls = [...pinsEl.querySelectorAll(".jr-pin")], penEl = pinsEl.querySelector(".jr-pen");

  cardsEl.innerHTML = H.map((h, i) => {
    const ph = (h.photos || [])[0];
    return `<li class="jr-card" id="stop-${i + 1}">
      ${ph ? `<div class="jr-photo"><img src="${esc(ph.src)}" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async"></div>` : ""}
      <div class="jr-text">
        <div class="jr-meta"><span class="jr-num">${String(i + 1).padStart(2, "0")}</span>${known(h.when) ? `<span>${esc(h.when)}</span>` : ""}</div>
        <h2 class="jr-title">${esc(h.title)}</h2>
        ${known(h.place) ? `<div class="jr-place">${esc(h.place)}</div>` : ""}
        ${h.note ? `<p class="jr-note">${esc(h.note)}</p>` : ""}
        ${h.project ? `<a class="jr-link" data-press href="projects.html#${esc(h.project)}">See project${icon.chev}</a>` : ""}
      </div>
    </li>`;
  }).join("");
  const cardEls = [...cardsEl.children];
  const bar = root.querySelector(".jr-bar");
  bar.innerHTML = H.map(() => "<i></i>").join("");
  const segs = [...bar.children];
  const intro = root.querySelector(".jr-intro"), outro = root.querySelector(".jr-outro");

  fetch("assets/history/world.svg?v=1").then((r) => r.text()).then((t) => {
    const doc = new DOMParser().parseFromString(t, "image/svg+xml");
    land.append(...[...doc.documentElement.children].map((n) => document.importNode(n, true)));
  }).catch(() => {});

  /* ---- scroll -> state ---- */
  const UNITS = H.length + 2, TRAVEL = 0.5; // share of a stop's unit spent travelling
  root.style.setProperty("--units", UNITS);
  let vw = 0, vh = 0, narrow = false, current = -2, queued = false;

  function view(c, w, centred) {
    // w = map px that fill the reference width; the stop sits at the focal point, clear of the card
    const ref = narrow ? Math.min(vw * 1.6, vh) : Math.min(vw, vh * 1.7), s = ref / w;
    const fx = centred ? 0.5 : narrow ? 0.5 : 0.66, fy = centred ? 0.5 : narrow ? 0.3 : 0.5;
    return { x: c[0] - (fx * vw) / s, y: c[1] - (fy * vh) / s, s };
  }

  function camera(i, t) { // flying from stop i-1 to stop i, t in 0..1
    const A = cam(i - 1), B = cam(i);
    const d = Math.hypot(B.c[0] - A.c[0], B.c[1] - A.c[1]);
    const wa = Math.log(A.w), wb = Math.log(B.w), wm = Math.log(Math.max(A.w, B.w, d * 1.25));
    const w = Math.exp((1 - t) * (1 - t) * wa + 2 * t * (1 - t) * wm + t * t * wb);
    const fA = view(A.c, w, A.centred), fB = view(B.c, w, B.centred);
    return { x: lerp(fA.x, fB.x, t), y: lerp(fA.y, fB.y, t), s: fA.s };
  }

  function update() {
    queued = false;
    if (!vw) return;
    const r = root.getBoundingClientRect(), stageH = stage.offsetHeight;
    // how far the pinned stage has slid through its section, 0..1, times the units
    const u = clamp01((stage.getBoundingClientRect().top - r.top) / Math.max(1, r.height - stageH)) * UNITS;
    const unit = Math.min(UNITS - 1, Math.floor(u)), f = u - unit;
    // unit 0: intro. unit 1..N: stop unit-1. unit N+1: outro.
    const i = unit - 1;
    let cv, active = -1, legT = new Array(legs.length).fill(0);
    if (unit === 0) {
      cv = view(overview.c, overview.w, true);
    } else {
      const k = Math.min(i, H.length); // index of the camera target (H.length = overview)
      const t = ease(clamp01(f / TRAVEL));
      cv = camera(k, t);
      for (let j = 0; j < legs.length; j++) legT[j] = j < k - 1 ? 1 : j === k - 1 ? t : 0;
      if (k >= H.length) legT.fill(1);
      if (i < H.length && f >= TRAVEL) active = i;
    }
    svg.setAttribute("viewBox", `${cv.x} ${cv.y} ${vw / cv.s} ${vh / cv.s}`);

    let pen = null;
    legs.forEach((L, j) => {
      const t = legT[j];
      if (t <= 0) { legEls[j].removeAttribute("d"); return; }
      const g = t >= 1 ? { d: full(L), pen: L.b } : legAt(L, t);
      legEls[j].setAttribute("d", g.d);
      if (t < 1) pen = g.pen;
    });
    const reached = unit === 0 ? -1 : Math.min(H.length - 1, f >= TRAVEL || unit > H.length ? i : i - 1);
    const scr = (p) => [(p[0] - cv.x) * cv.s, (p[1] - cv.y) * cv.s];
    pinEls.forEach((el, j) => {
      const [x, y] = scr(pts[j]);
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.classList.toggle("on", j <= reached);
      el.classList.toggle("here", j === active);
    });
    if (pen) { const [x, y] = scr(pen); penEl.style.transform = `translate(${x}px, ${y}px)`; }
    penEl.classList.toggle("on", !!pen);

    if (active !== current) {
      if (active >= 0 && active > current) window.JW.tick(0.4);
      current = active;
      cardEls.forEach((c, j) => c.classList.toggle("on", j === active));
    }
    segs.forEach((g, j) => g.classList.toggle("on", j <= reached));
    intro.classList.toggle("on", unit === 0 && f < 0.6);
    outro.classList.toggle("on", unit === UNITS - 1 && f > 0.5);
  }

  function layout() {
    vw = stage.clientWidth; vh = stage.clientHeight;
    narrow = vw < 760;
    update();
  }
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", req, { passive: true });
  new ResizeObserver(layout).observe(stage);
  layout();
})();
