// The Projects page: a map you scroll down, with a robot that drives to the project you pick.
(() => {
const { CHALK, INK, AMBER, ease, lerp, clamp, rand, round, disc, stroke, drawRobot, drawServer } = Draw;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const one = (s, el = document) => el.querySelector(s), all = (s, el = document) => [...el.querySelectorAll(s)];
const small = () => innerWidth < 900;
const wrap = (i) => (i + P.length) % P.length;
function ready(cv) {
  const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio); if (!w || !h) return null;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); return { c, w, h };
}
const box = (c) => { round(c, -33, -98, 66, 54, 6, "#2a1a05"); round(c, -30, -95, 60, 48, 4, "#f3c67a"); round(c, -5, -95, 10, 48, 0, "#ffffff77"); };

// The buttons on the map carry the project data; the list under it has the words.
const P = all(".map .spot").map((s) => ({ scene: s.dataset.id, tone: s.dataset.tone, name: s.getAttribute("aria-label"), image: s.dataset.image, bg: getComputedStyle(s).getPropertyValue("--bg").trim() || "#eceff3" }));
const words = all(".map-list > li");
const fill = (el, i) => { el.replaceChildren(...words[i].cloneNode(true).children); };

/* The map: a tall page. The canvas stays on screen and the camera follows the scroll. */
const map = (() => {
  const el = one(".map"), cv = one("canvas", el), info = one(".info", el), spots = all(".spot", el), bar = one(".bar", el), side = one(".side", el), picks = all("button", side), opener = one(".side-open", el), W = 960, H = 720;
  // Two in a row, always growing downward. The order comes from the project list.
  let at = {};
  const lay = () => { const x = small() ? 1450 : 1600, drop = small() ? 0 : 120; at = Object.fromEntries(P.map((p, i) => [p.scene, [(i % 2) * x, Math.floor(i / 2) * (small() ? 1010 : 940) + (i % 2) * drop]])); };
  const roads = JSON.parse(el.dataset.roads).filter(([a, b]) => [a, b].every((id) => P.some((p) => p.scene === id))).map(([a, b, name = "", col]) => [a, b, name, col ?? CHALK, !col]);
  // A project without a road of its own joins the one above it.
  P.forEach((p, i) => { if (i && !roads.some((r) => r.includes(p.scene))) roads.push([P[Math.max(0, i - 2)].scene, p.scene, "", "#eceff3", true]); });
  const road = (a, b) => { const [ax, ay] = at[a], [bx, by] = at[b]; if (ax === bx) return [[ax, ay], [bx, by]]; const m = (ax + bx) / 2, s = (Math.sign(bx - ax) * Math.abs(by - ay)) / 2; return [[ax, ay], [m - s, ay], [m + s, by], [bx, by]]; };
  const lens = (pts) => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const sum = (l) => l.reduce((x, y) => x + y, 0);
  const along = (pts, q) => { const ls = lens(pts); let d = q * sum(ls); for (let i = 0; i < ls.length; i++) { if (d <= ls[i] || i === ls.length - 1) { const f = clamp(d / (ls[i] || 1)); return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= ls[i]; } };
  const path = (a, b) => { const seen = { [a]: null }, line = [a]; while (line.length) { const n = line.shift(); if (n === b) break; for (const [x, y] of roads) { const o = x === n ? y : y === n ? x : null; if (o && !(o in seen)) { seen[o] = n; line.push(o); } } } const out = [b]; while (seen[out[0]]) out.unshift(seen[out[0]]); return out.slice(1).flatMap((n, i) => road(out[i], n).slice(i ? 1 : 0)); };
  let w = 1, h = 1, k0 = 1, top = 0, home = P[0].scene, goal = null, ride = null, robot = [0, 0], roll = 0, cam = null, fly = null, asked = 0;
  // The list takes the left edge on wide screens, so the map is centred in what is left.
  const edge = () => (innerWidth >= 1100 ? side.offsetLeft + side.offsetWidth : 0);
  const mark = () => picks.forEach((b) => { const here = P[b.dataset.i].scene === (goal ?? home); if (here && !b.hasAttribute("aria-current")) { b.setAttribute("aria-current", "true"); side.scrollTo({ top: b.offsetTop - side.clientHeight / 2 }); } else if (!here) b.removeAttribute("aria-current"); if (here) { side.style.setProperty("--at", `${b.offsetTop + b.offsetHeight / 2}px`); side.style.setProperty("--long", `${ride?.long ?? 0.5}s`); } });
  const list = (yes) => { el.classList.toggle("is-listing", yes); opener.setAttribute("aria-expanded", String(yes)); if (yes) picks[0].focus({ preventScroll: true }); };
  const scroll = () => clamp(-el.getBoundingClientRect().top, 0, Math.max(0, el.offsetHeight - h));
  const far = () => ({ x: (at[P[0].scene][0] + at[P[1].scene][0]) / 2 - edge() / 2 / k0, y: (scroll() - top + h / 2) / k0 - H / 2, k: k0 });
  const near = (n) => { const [x, y] = at[n], gap = small() ? 12 : 30, left = small() ? gap : info.offsetLeft + info.offsetWidth + gap, up = small() ? 84 : 104, low = small() ? h - info.offsetTop + 14 : 92; const right = small() ? gap : Math.max(gap, info.offsetLeft - edge()); const k = Math.min((w - left - right) / (W + 32), (h - up - low) / (H + 32)); return { x: x - (left - right) / 2 / k, y: y - (up - low) / 2 / k, k }; };
  const target = () => (goal ? near(goal) : far());
  const index = () => P.findIndex((p) => p.scene === goal);
  // Move the page behind the open project, so closing it lands on the same place in the map.
  const settle = () => { const y = el.getBoundingClientRect().top + window.scrollY + clamp(top + (at[goal][1] + H / 2) * k0 - h / 2, 0, el.offsetHeight - h); document.documentElement.style.overflow = ""; scrollTo({ top: Math.max(0, y), behavior: "instant" }); document.documentElement.style.overflow = "hidden"; };
  const show = () => {
    lay(); w = cv.clientWidth || 1; h = cv.clientHeight || 1; const L = edge(); el.style.setProperty("--card", `${L + Math.max(28, (w - L - 1200) / 2)}px`);
    const xs = at[P[1].scene][0]; k0 = Math.min((w - L - (small() ? 24 : 120)) / (xs + W + 32), 0.34);
    const title = one(".map-title", el); if (!small()) title.style.paddingLeft = `${(w + L) / 2 - ((xs + W) / 2) * k0}px`; else title.style.paddingLeft = ""; top = title.offsetTop + title.offsetHeight + (small() ? 34 : 56);
    const low = Math.max(...Object.values(at).map((p) => p[1])); el.style.height = `${top + (low + H) * k0 + 110}px`;
    spots.forEach((s, i) => { const [x, y] = at[P[i].scene]; Object.assign(s.style, { left: `${(w + L) / 2 + (x - xs / 2 - W / 2) * k0}px`, top: `${top + y * k0}px`, width: `${W * k0}px`, height: `${H * k0}px`, borderRadius: `${60 * k0}px` }); });
    // A new screen size changes the map height, so an open project needs its place again.
    if (goal) settle();
    robot = [...at[home]]; ride = fly = null; cam = target(); mark(); if (goal && !info.childElementCount) fill(info, index());
  };
  const send = (to, extra) => { const pts = [robot, ...path(home, to)], long = clamp(sum(lens(pts)) / 1500, 1.4, 3.8); ride = { pts, t: 0, long, off: goal === home ? 0 : 1, ...extra }; home = to; mark(); };
  function go(i, listed) {
    if (i !== null && P[i].scene === goal) return;
    const was = goal; goal = i === null ? null : P[i].scene; el.classList.toggle("is-near", !!goal); document.documentElement.style.overflow = goal ? "hidden" : ""; info.replaceChildren();
    if (goal) { info.dataset.tone = P[i].tone; }
    const from = { ...cam };
    if (goal) { settle(); if (!listed) one(".close", bar).focus({ preventScroll: true }); }
    else if (was) spots[P.findIndex((p) => p.scene === was)].focus({ preventScroll: true });
    mark();
    if (still) { if (goal) { home = goal; robot = [...at[goal]]; fill(info, i); } cam = target(); return; }
    if (goal && goal !== home) { fly = null; const off = was ? 0 : 1; send(goal, { i, from, off }); }
    else { ride = null; robot = [...at[home]]; fly = { from, t: 0, long: 1.1, i }; }
  }
  // While you read the map, the robot keeps up with the part you are looking at.
  const follow = (t) => {
    if (goal || ride || fly || t < asked) return; asked = t + 0.4;
    const sees = (n) => { const y = h / 2 + (at[n][1] - cam.y) * cam.k; return y > h * 0.1 && y < h * 0.9; };
    if (sees(home)) return; const near = P.map((p) => p.scene).sort((a, b) => Math.abs(at[a][1] - cam.y) - Math.abs(at[b][1] - cam.y))[0]; if (near !== home && sees(near)) send(near, { stroll: true, off: 1 });
  };
  const pics = Object.fromEntries(P.filter((p) => p.image).map((p) => [p.scene, Object.assign(new Image(), { src: p.image })]));
  function draw(t) {
    const r = ready(cv); if (!r) return; const c = r.c; c.translate(w / 2, h / 2); c.scale(cam.k, cam.k); c.translate(-cam.x, -cam.y);
    const x0 = cam.x - w / 2 / cam.k, x1 = cam.x + w / 2 / cam.k, y0 = cam.y - h / 2 / cam.k, y1 = cam.y + h / 2 / cam.k;
    // 1 on the map, 0 inside a project. Names and road labels fade with it.
    const out = goal ? clamp((near(goal).k - cam.k) / (near(goal).k * 0.25)) : 1;
    c.fillStyle = "#ffffff1c"; const g = 150; for (let x = Math.floor(x0 / g) * g; x < x1; x += g) for (let y = Math.floor(y0 / g) * g; y < y1; y += g) c.fillRect(x - 4, y - 4, 8, 8);
    const near_ = (pts) => pts.some((p) => p[1] > y0 - 1300 && p[1] < y1 + 1300), shown = roads.map((r, n) => [r, road(r[0], r[1]), n]).filter(([, pts]) => near_(pts));
    shown.forEach(([[, , , col, dash], pts, n]) => {
      stroke(c, pts, "#0a2747", 74); if (dash) c.setLineDash([70, 80]); stroke(c, pts, col, 46); c.setLineDash([]);
      for (let q = 0; q < 3; q++) { const [x, y] = along(pts, (t * 0.09 + q / 3 + n * 0.13) % 1); round(c, x - 26, y - 20, 52, 40, 7, INK); round(c, x - 21, y - 15, 42, 30, 4, "#f3c67a"); }
    });
    const rest = ride ? ride.off * (1 - ease((ride.t / ride.long) / 0.2)) : fly || goal ? out : 1, land = ride?.stroll ? ease((ride.t / ride.long - 0.85) / 0.15) : 0, beside = Math.max(rest, land);
    const drawBot = () => { c.save(); c.translate(robot[0] + (W / 2 + 40) * beside, robot[1] + 30 + (H / 2 + 30) * beside); c.scale(1.9, 1.9); drawServer(c, t, roll); c.translate(0, -30 + (ride ? Math.sin(t * 18) * 2 : 0)); drawRobot(c, 4, t, false, 2); box(c); c.restore(); };
    for (const p of P) {
      const [x, y] = at[p.scene]; if (x + W / 2 < x0 || x - W / 2 > x1 || y + H / 2 + 20 < y0 || y - H / 2 - 100 > y1) continue;
      // Neighbours would show around the card and behind the list, so they fade too.
      const seen = p.scene !== goal ? out : 1; if (!seen) continue; c.globalAlpha = seen;
      round(c, x - W / 2 - 16, y - H / 2 - 16, W + 32, H + 32, 74, p.scene === "million" ? "#2c5a92" : "#0a2747"); round(c, x - W / 2, y - H / 2, W, H, 60, p.bg);
      const s = 1 - (small() ? 0.1 : 0.02) * out;
      if (p.image) { const im = pics[p.scene]; if (im.naturalWidth) { const z = Math.max(W / im.naturalWidth, H / im.naturalHeight); c.save(); c.beginPath(); c.roundRect(x - W / 2, y - H / 2, W, H, 60); c.clip(); c.drawImage(im, x - W / 2, y - H / 2, im.naturalWidth * z, im.naturalHeight * z); c.restore(); } }
      else { c.save(); c.translate(x - 400 * s, y - 300 * s + 36 * out); c.scale(s, s); Scenes[p.scene]?.(c, t); c.restore(); }
      if (out) { c.save(); c.globalAlpha = out; const f = small() ? 128 : 84; c.font = `600 ${f}px "Bricolage Grotesque"`; c.letterSpacing = "-4px"; const tw = c.measureText(p.name).width; round(c, x - W / 2 + 40, y - H / 2 - f * 0.66, tw + 72, f * 1.24, f * 0.62, CHALK); c.fillStyle = INK; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(p.name, x - W / 2 + 76, y - H / 2); c.restore(); }
    }
    c.globalAlpha = out;
    shown.forEach(([[, , name, col], pts]) => {
      if (!name) return; const [x, y] = along(pts, 0.5), up = pts.length === 2 && pts[0][0] === pts[1][0], f = small() ? 84 : 46;
      // On a phone the gap between two projects is narrow, so the last word goes on a second line.
      const cut = small() && !up ? name.lastIndexOf(" ") : -1, lines = cut < 0 ? [name] : [name.slice(0, cut), name.slice(cut + 1)];
      c.font = `600 ${f}px "Instrument Sans"`; const tw = Math.max(...lines.map((l) => c.measureText(l).width)), th = f * (0.6 + lines.length), lx = up ? x + (small() && x > 0 ? -1 : 1) * (60 + tw / 2) : x, ly = up ? y : y - 93 - th / 2;
      round(c, lx - tw / 2 - 30, ly - th / 2, tw + 60, th, f * 0.8, INK); c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((l, i) => c.fillText(l, lx, ly + 3 + (i - (lines.length - 1) / 2) * f));
    });
    c.globalAlpha = out; if (out) drawBot(); c.globalAlpha = 1;
  }
  spots.forEach((s, i) => s.addEventListener("click", () => go(i)));
  picks.forEach((b) => b.addEventListener("click", () => { const phone = el.classList.contains("is-listing"); list(false); go(+b.dataset.i, !phone); }));
  opener.onclick = () => list(!el.classList.contains("is-listing"));
  el.addEventListener("pointerdown", (e) => { if (el.classList.contains("is-listing") && !e.target.closest(".side, .side-open")) list(false); });
  const step = (d) => goal && go(wrap(index() + d));
  one(".close", bar).onclick = () => go(null); one(".prev", bar).onclick = () => step(-1); one(".next", bar).onclick = () => step(1);
  let size = ""; new ResizeObserver(() => { const now = `${cv.clientWidth} ${cv.clientHeight}`; if (now !== size) { size = now; show(); if (still) draw(5.6); } }).observe(cv);
  return { show, step, esc: () => { if (el.classList.contains("is-listing")) { list(false); opener.focus(); } else if (goal) go(null); }, tick(t, dt) {
    if (ride) {
      ride.t += dt; const p = clamp(ride.t / ride.long), was = robot; robot = along(ride.pts, ease(p)); roll += (robot[0] - was[0]) / 14;
      if (ride.stroll) cam = far();
      // The robot fades out from 75% of the open project's zoom, so on short screens the drive stays below that.
      else { const end = near(goal), chase = { x: robot[0], y: robot[1] - 60, k: Math.min(0.55, w / 1700, end.k * 0.75) }, a = ease(p / 0.35), b = ease((p - 0.68) / 0.32), mix = (q) => { const s = q === "k" ? (x, y, f) => x * Math.pow(y / x, f) : lerp; return s(s(ride.from[q], chase[q], a), end[q], b); }; cam = { x: mix("x"), y: mix("y"), k: mix("k") }; }
      if (p >= 1) { if (!ride.stroll) fill(info, ride.i); ride = null; }
    } else if (fly) { fly.t += dt; const p = ease(fly.t / fly.long), e = target(); cam = { x: lerp(fly.from.x, e.x, p), y: lerp(fly.from.y, e.y, p), k: fly.from.k * Math.pow(e.k / fly.from.k, p) }; if (fly.t >= fly.long) { if (goal) fill(info, fly.i); fly = null; } }
    else if (still || !goal) cam = target();
    if (!still) follow(t); draw(t);
  } };
})();
map.show();
addEventListener("keydown", (e) => { if (one("dialog[open]")) return; if (e.key === "ArrowRight") map.step(1); else if (e.key === "ArrowLeft") map.step(-1); else if (e.key === "Escape") map.esc(); });
document.addEventListener("click", (e) => { const b = e.target.closest("[data-how]"); if (b) document.getElementById(`how-${b.dataset.how}`).showModal(); else if (e.target.matches("dialog")) e.target.close(); if (still) setTimeout(() => map.tick(5.6, 0), 30); });
document.fonts.ready.then(() => {
  map.show();
  if (still) { const again = () => map.tick(5.6, 0); again(); addEventListener("load", again); addEventListener("scroll", again); all("img").forEach(again); return; }
  let was = performance.now(); requestAnimationFrame(function frame(n) { const dt = Math.min(0.05, (n - was) / 1000); was = n; if (!one("dialog[open]")) map.tick(n / 1000, dt); requestAnimationFrame(frame); });
});
})();
