// The moving pictures of the six projects, their "How it works" panels, and the pass.
(() => {
const { TAU, AMBER, CHALK, INK, clamp, lerp, ease, rand, fillRect, round, disc, stroke, label, drawRobot } = Draw;
const TEAL = "#5cc6b0", CORAL = "#ff8a6b", SKY = "#7fb0ee";
const say = (c, s, x, y, size, col, align = "left", font = "DM Mono", weight = 500) => { c.font = `${weight} ${size}px "${font}", sans-serif`; c.textAlign = align; c.textBaseline = "middle"; c.fillStyle = col; c.fillText(s, x, y); };
const typed = (s, p) => s.slice(0, Math.round(s.length * clamp(p)));
const at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(); c.restore(); };
const alpha = (c, a, fn) => { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); fn(); c.restore(); };
function person(c, t, coat = "#ffb94d") {
  for (const d of [-1, 1]) { stroke(c, [[0, -58], [d * 8, -6]], "#1c2f4d", 13); round(c, d * 8 - 7, -8, 21, 8, 4, "#0b1a30"); }
  round(c, -21, -108, 42, 56, 15, coat); stroke(c, [[-14, -96], [-36, -84], [-52, -94 + Math.sin(t * 3) * 3]], coat, 10); stroke(c, [[16, -96], [22, -66]], coat, 10);
  round(c, -6, -118, 12, 16, 4, "#c98d63"); disc(c, 0, -130, 18, "#c98d63"); c.beginPath(); c.arc(0, -133, 19, Math.PI * 0.98, Math.PI * 2.05); c.fillStyle = "#3a2417"; c.fill(); disc(c, -9, -129, 2, INK);
}
// Every scene is drawn in an 800 x 600 box.
const scenes = {
  gradic(c, t) {
    const p = t % 8;
    round(c, 80, 40, 640, 70, 35, CHALK); say(c, typed("Which stores lost sales last week?", p / 1.6) + (p < 1.9 && t % 0.6 < 0.3 ? "|" : ""), 116, 76, 24, INK, "left", "Instrument Sans", 600);
    disc(c, 682, 75, 23, AMBER); stroke(c, [[674, 75], [690, 75]], INK, 4); stroke(c, [[683, 67], [691, 75], [683, 83]], INK, 4);
    const hits = [13, 26, 38], scan = clamp((p - 1.7) / 1.2), found = clamp((p - 2.8) / 0.4);
    for (let i = 0; i < 44; i++) { const x = 82 + (i % 11) * 58.4, y = 146 + Math.floor(i / 11) * 44, near = scan > 0 && scan < 1 && Math.abs((i % 11) / 10 - scan) < 0.09, hit = found && hits.includes(i); round(c, x, y, 50, 36, 7, hit ? AMBER : near ? "#7fb0ee" : "#ffffff1c"); for (let q = 0; q < 2; q++) round(c, x + 8, y + 11 + q * 10, q ? 22 : 33, 4, 2, hit ? "#0b1a3099" : "#ffffff40"); }
    hits.forEach((i) => { const x = 107 + (i % 11) * 58.4, y = 182 + Math.floor(i / 11) * 44; alpha(c, found, () => stroke(c, [[x, y], [x, lerp(y, 344, found)]], AMBER, 3)); });
    round(c, 80, 344, 640, 58, 14, "#061529"); say(c, typed("SELECT store, change FROM sales WHERE week = 'last'", (p - 3.2) / 1.3), 104, 374, 18, "#9fd0ff");
    [0.62, -0.3, 0.78, 0.46, -0.44, 0.9, 0.58].forEach((v, i) => { const g = ease((p - 4.6 - i * 0.09) / 0.6), x = 104 + i * 88; round(c, x, v > 0 ? 512 - v * 88 * g : 516, 62, Math.max(2, Math.abs(v) * 88 * g), 8, v > 0 ? "#7fb0ee" : CORAL); }); fillRect(c, 80, 512, 640, 3, "#ffffff55");
  },
  swarm(c, t) {
    const names = ["Billing", "Orders", "Tech", "Refunds"], xs = [120, 300, 480, 660];
    for (const x of xs) stroke(c, [[330, 300], [330, 360], [x, 360], [x, 420]], "#ffffff40", 4);
    stroke(c, [[0, 120], [230, 120]], "#ffffff40", 4);
    round(c, 215, 278, 230, 18, 9, "#4a1a10"); round(c, 560, 278, 190, 18, 9, "#4a1a10");
    at(c, 330, 280, 1.2, () => drawRobot(c, 4, t, false, 2)); at(c, 660, 280, 1.15, () => person(c, t));
    xs.forEach((x, i) => { round(c, x - 66, 556, 132, 14, 7, "#4a1a10"); at(c, x, 558, 0.72, () => drawRobot(c, 3, t, false, i * 1.3 + 1)); label(c, names[i], x, 586, 14); });
    const step = 1.25, n = Math.floor(t / step); let ask = 0, ok = 0;
    for (let i = n; i > n - 6 && i >= 0; i--) {
      const a = t - i * step, refund = i % 4 === 1, k = refund ? 3 : i % 3; let x, y;
      if (a < 1) { x = lerp(-60, 210, ease(a)); y = 120; }
      else if (refund && a < 2) { x = lerp(210, 560, ease(a - 1)); y = 120 - Math.sin((a - 1) * Math.PI) * 74; }
      else if (refund && a < 4) { x = 560; y = 120; ask = clamp((a - 2) * 5) * clamp((4 - a) * 5); ok = a > 3.1 ? 1 : 0; }
      else { const q = ease(a - (refund ? 4 : 1)); if (a > (refund ? 5 : 2)) continue; x = lerp(refund ? 560 : 330, xs[k], clamp(q * 1.6)); y = lerp(refund ? 300 : 320, 470, q); }
      round(c, x - 30, y - 20, 60, 40, 8, refund ? AMBER : CHALK); round(c, x - 20, y - 9, 40, 5, 2, "#0b1a3088"); round(c, x - 20, y + 4, 26, 5, 2, "#0b1a3055");
    }
    alpha(c, ask, () => { round(c, 500, 18, 280, 66, 16, CHALK); say(c, "Refund $240?", 522, 51, 20, INK, "left", "Instrument Sans", 600); round(c, 668, 31, 96, 40, 20, ok ? TEAL : AMBER); say(c, ok ? "Done ✓" : "Approve", 716, 52, 16, INK, "center", "Instrument Sans", 600); });
  },
  million(c, t) {
    const f = (q) => Math.round(10 + 114 * Math.pow((1 + Math.sin(q * TAU - Math.PI / 2)) / 2, 3)), day = (t / 9) % 1, n = f(day);
    for (let i = 0; i < 130; i++) { const q = (t * (0.24 + rand(i) * 0.2) + rand(i + 9)) % 1, x0 = rand(i + 40) * 800, on = rand(i + 77) < 0.12 + n / 135; if (!on) continue; alpha(c, Math.min(1, q * 5) * (1 - q * q), () => disc(c, lerp(x0, 400 + (x0 - 400) * 0.72, q * q), lerp(10, 178, q), 3.4, i % 5 ? "#9fc7ff" : AMBER)); }
    for (let i = 0; i < 124; i++) { const col = i % 16, row = Math.floor(i / 16), x = 84 + col * 40, y = 186 + row * 30, r = (i * 37) % 124, on = r < n; round(c, x, y, 34, 24, 5, on ? AMBER : "#ffffff14"); if (on) { round(c, x + 9, y + 6, 16, 12, 2, "#a3630c"); } }
    say(c, `${n} GPUs on`, 84, 452, 22, CHALK, "left", "Bricolage Grotesque", 600); say(c, "peak 124", 718, 452, 15, "#9fc7ff", "right");
    c.beginPath(); c.moveTo(84, 570); for (let i = 0; i <= 100; i++) c.lineTo(84 + i * 6.34, 570 - f(i / 100) * 0.72); c.lineTo(718, 570); c.closePath(); c.fillStyle = "#7fb0ee33"; c.fill();
    const pts = []; for (let i = 0; i <= 100; i++) pts.push([84 + i * 6.34, 570 - f(i / 100) * 0.72]); stroke(c, pts, SKY, 4); const y47 = 570 - 47 * 0.72; for (let x = 84; x < 718; x += 14) fillRect(c, x, y47, 7, 2, "#ffb94d99"); say(c, "average 47", 92, y47 - 13, 14, AMBER);
    disc(c, 84 + day * 634, 570 - n * 0.72, 9, AMBER);
  },
  flex(c, t) {
    const d = 0.5 + 0.5 * Math.sin(t * 0.7 - 1.2), users = Math.round(2 + d * 16), up = 1 + d * 4;
    for (let i = 0; i < 18; i++) { const on = clamp(users - i), x = 58 + (i % 3) * 46, y = 372 - Math.floor(i / 3) * 52; alpha(c, on, () => { disc(c, x, y - 12, 10, "#c98d63"); round(c, x - 14, y, 28, 24, [12, 12, 3, 3], [AMBER, CHALK, CORAL][i % 3]); }); }
    say(c, "Queue", 104, 426, 15, "#bfeee4", "center"); fillRect(c, 212, 396, 540, 6, "#04312c");
    for (let i = 0; i < 5; i++) { const on = ease(clamp(up - i) * 1.4), x = 272 + i * 104; c.save(); c.setLineDash([7, 7]); c.strokeStyle = "#ffffff38"; c.lineWidth = 2; c.strokeRect(x - 42, 128, 84, 266); c.restore(); c.save(); c.beginPath(); c.rect(x - 50, 100, 100, 296); c.clip(); c.translate(x, 396 + (1 - on) * 290); round(c, -43, -268, 86, 268, 8, "#0b2445"); for (let r = 0; r < 7; r++) { round(c, -36, -258 + r * 36, 72, 29, 4, "#2c5a92"); for (let q = 0; q < 4; q++) round(c, -29 + q * 11, -248 + r * 36, 7, 9, 2, rand(i * 9 + r * 4 + q + Math.floor(t * 1.4 + r)) > 0.3 ? AMBER : "#5d7ea6"); disc(c, 27, -243 + r * 36, 4, TEAL); } c.restore(); }
    say(c, "Always on", 58, 486, 17, CHALK, "left", "Instrument Sans", 600); round(c, 190, 470, 440, 32, 8, "#ffffff40"); say(c, "$2,336", 646, 487, 21, CHALK, "left", "Bricolage Grotesque", 600);
    say(c, "On demand", 58, 542, 17, CHALK, "left", "Instrument Sans", 600); round(c, 190, 526, 139, 32, 8, AMBER); say(c, "$738", 345, 543, 21, AMBER, "left", "Bricolage Grotesque", 600);
  },
  token(c, t) {
    const cols = ["#0b1a30", "#b8431f", "#1c5a9c", "#0d6b5c"], words = ["The", "GPU", "fills", "each", "free", "block", "with", "work", "then", "moves", "on", "now"], prog = (i) => ((t / (5 + i * 1.3) + i * 0.27) % 1.12);
    say(c, "Memory", 70, 40, 17, INK, "left", "Instrument Sans", 600);
    for (let i = 0; i < 112; i++) { const v = (i * 45 + 7) % 112, own = v % 4, p = prog(own), on = p < 1 && Math.floor(v / 4) < p * 28, x = 70 + (i % 16) * 41.6, y = 64 + Math.floor(i / 16) * 34; round(c, x, y, 36, 28, 6, on ? cols[own] : "#0b1a3017"); }
    say(c, "Answers, streaming", 70, 336, 17, INK, "left", "Instrument Sans", 600);
    for (let i = 0; i < 4; i++) { const p = prog(i), y = 364 + i * 55; round(c, 70, y, 660, 43, 12, "#ffffff70"); disc(c, 94, y + 21.5, 9, cols[i]); let x = 116; const n = p >= 1 ? 12 : Math.floor(p * 12.99); c.font = '500 16px "DM Mono"'; for (let q = 0; q < n; q++) { const s = words[(q + i * 5) % 12], w = c.measureText(s).width + 12; if (x + w > 720) break; if (q === n - 1 && p < 1) round(c, x - 2, y + 8, w, 27, 6, AMBER + "aa"); say(c, s, x + 4, y + 22, 16, INK); x += w; } }
  },
  runwell(c, t) {
    const p = t % 9, xs = [100, 300, 500, 700], names = ["Build", "Scan", "Canary", "Live"], bad = p > 2.4 && p < 4.2; let x, broken = false;
    if (p < 2.4) x = lerp(100, 500, p / 2.4); else if (p < 3.3) { x = 500 + Math.sin(p * 60) * 3; broken = true; } else if (p < 4.4) { x = lerp(500, 100, ease((p - 3.3) / 1.1)); broken = true; } else x = lerp(100, 700, clamp((p - 4.6) / 2.6));
    fillRect(c, 60, 234, 680, 10, "#0b1a30"); xs.forEach((q, i) => { const hot = i === 2 && bad; round(c, q - 62, 244, 124, 54, [0, 0, 14, 14], hot ? "#d5623f" : i === 3 ? "#0d6b5c" : "#205391"); say(c, names[i], q, 272, 19, CHALK, "center", "Instrument Sans", 600); });
    round(c, x - 34, 172, 68, 60, 8, broken ? "#d5623f" : AMBER); fillRect(c, x - 5, 172, 10, 60, "#0b1a3033"); say(c, broken ? "!" : "v2", x, 203, 22, broken ? CHALK : INK, "center", "Bricolage Grotesque", 600);
    at(c, 700, 162, 0.78, () => drawRobot(c, 4, t, p > 7.1, 1)); round(c, 640, 160, 120, 10, 5, "#0b1a30"); for (const q of [650, 744]) fillRect(c, q, 168, 6, 66, "#0b1a30");
    if (p > 3.2 && p < 5) label(c, "Rolled back", 300, 120, 18, CHALK, "#d5623f"); if (p > 7.1) label(c, "Released safely", 420, 120, 18, CHALK, "#0d6b5c");
    round(c, 60, 346, 680, 210, 18, "#0b1a30"); say(c, "Health", 86, 378, 16, "#9fc7ff"); const pts = []; for (let i = 0; i <= 156; i++) { const q = p - (156 - i) * 0.045, beat = ((q * 1.6) % 1 + 1) % 1, dip = q > 2.6 && q < 4.3 ? Math.sin(((q - 2.6) / 1.7) * Math.PI) * 66 : 0; pts.push([88 + i * 4, 448 + dip - (beat < 0.12 ? Math.sin((beat / 0.12) * Math.PI) * 44 : beat < 0.2 ? -Math.sin(((beat - 0.12) / 0.08) * Math.PI) * 18 : 0)]); } stroke(c, pts, bad ? CORAL : TEAL, 4); disc(c, ...pts[156], 7, bad ? CORAL : TEAL);
  },
};

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("canvas[data-scene]").forEach((cv) => {
  const c = cv.getContext("2d"); let seen = false, raf = 0;
  const frame = (ms) => {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio);
    if (w) {
      if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      const k = Math.min(w / 800, h / 600); c.setTransform(d * k, 0, 0, d * k, (d * (w - 800 * k)) / 2, (d * (h - 600 * k)) / 2);
      c.clearRect(-2000, -2000, 5000, 5000); scenes[cv.dataset.scene](c, still ? 5.6 : ms / 1000);
    }
    raf = seen && !still ? requestAnimationFrame(frame) : 0;
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame); }).observe(cv);
  if (still) addEventListener("still", () => frame(0));
});
// A still picture has to be drawn again once the fonts are there, or when its size changes.
if (still) { const again = () => dispatchEvent(new Event("still")); document.fonts.ready.then(again); addEventListener("resize", again); }

document.querySelectorAll("[data-how]").forEach((button) => button.addEventListener("click", () => document.getElementById(`how-${button.dataset.how}`).showModal()));
document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));

// The pass turns over on a tap, and swings a little when a mouse arrives on it. home.js gives it the first swing.
const hang = document.querySelector(".pass-hang"), pass = document.querySelector(".pass");
const swing = (angles, duration) => hang.animate(angles.map((a) => ({ transform: `rotate(${a}deg)`, easing: "ease-in-out" })), duration);
pass.addEventListener("click", () => pass.setAttribute("aria-pressed", String(pass.getAttribute("aria-pressed") !== "true")));
if (!still) {
  hang.addEventListener("first-swing", () => swing([4, -2.4, 1.2, -0.5, 0], 2600), { once: true });
  pass.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse" && !hang.getAnimations().length) swing([0, 1.6, -1.1, 0.5, 0], 1600); });
}
})();
