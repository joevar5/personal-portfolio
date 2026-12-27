// The robot workshop behind the home page headline. Each stop adds one thing Joel builds, then the robot goes live.
(() => {
const { TAU, AMBER, CHALK, INK, clamp, lerp, ease, rand, fillRect, round, disc, shape, stroke, fade, glow, label, archPath, sunrise, items, order, holds, drawServer, drawRobot } = Draw;

function workshop(c, { w, h, t, e, small, copyEnd, mx }) {
  const door = 1370, stops = [772, 890, 1008, 1126, 1244], size = 0.9;
  // World units, y = 0 is the floor. Side by side the scene is 1440 wide and fixed to the right; stacked, it fills the space under the copy.
  const ground = h * (small ? 0.86 : 0.76);
  const k = small ? Math.max(0.2, Math.min(w / 770, (ground - copyEnd - 12) / 462)) : Math.min(w / 1440, h / 800);
  const left = small ? w / 2 - 1072 * k : w - 1440 * k;
  // Scrolling zooms into the door until its light covers the screen.
  const S = Math.pow(Math.max(w / (100 * k), h / (140 * k)), ease((e - 0.08) / 0.92)), m = ease(e / 0.6);
  c.translate(lerp(left + door * k, w / 2, m), lerp(ground - 112 * k, h / 2, m));
  c.scale(k * S, k * S);
  c.translate(-door, 112);
  // Wall
  for (let i = 0; i < 32; i++) fillRect(c, -900 + i * 110, -1600, 2, 1600, "rgba(214,221,231,.05)");
  if (!small) for (let i = 0; i < 3; i++) { const x = 780 + i * 170 + mx * 6; round(c, x, -545, 118, 116, 10, "#0a2344"); c.save(); c.beginPath(); c.roundRect(x, -545, 118, 116, 10); c.clip(); for (let q = 0; q < 9; q++) disc(c, x + rand(q + i * 9) * 118, -545 + rand(q + 40 + i * 9) * 116, 1.4, CHALK); if (i === 2) disc(c, x + 78, -503, 17, "#ffe9c4"); c.restore(); }
  fillRect(c, -2400, 0, 5200, 900, fade(c, 0, 300, "#0c2a4d", "#061a33"));
  // Door with morning light
  glow(c, door, -110, 360, 0.42);
  c.save(); archPath(c, door, 138, 252); c.fillStyle = "#0a2344"; c.fill(); archPath(c, door, 116, 238); c.fillStyle = sunrise(c, 238); c.fill(); c.clip(); disc(c, door, -88, 38, "#fff3d6"); c.restore();
  shape(c, [[door - 58, 0], [door + 58, 0], [door + 150, 130], [door - 230, 130]], "rgba(255,190,95,.22)");
  // Belt
  const period = 3.4, f = (t / period) % 1, move = ease(f / 0.32), n = Math.floor(t / period);
  // Racks under the belt power the whole line
  for (const [x, n0] of [[742, 0], [1008, 9]]) for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) {
    const u = x + q * 82, y = 34 + r * 17, id = n0 + r * 3 + q; round(c, u, y, 78, 15, 3, "#234b7d"); round(c, u + 4, y + 4, 70, 7, 2, "#081c36");
    for (let d = 0; d < 5; d++) round(c, u + 8 + d * 8, y + 5.5, 5, 4, 1, rand(id * 5 + d + Math.floor(t * 0.8 + rand(id + d))) > 0.4 ? AMBER : "#35608f");
    disc(c, u + 66, y + 7.5, 2.3, "#5cc6b0");
  }
  const cable = [[742, 94], [1290, 94], [1318, 94], [1318, 4]]; stroke(c, cable, "#061529", 5);
  for (let i = 0; i < 5; i++) { const q = (t * 0.24 + i / 5) % 1, x = 742 + 576 * Math.min(1, q * 1.18), y = 94 - 90 * clamp((q - 0.85) / 0.15); disc(c, x, y, 3, "#ffd98f"); glow(c, x, y, 20, 0.8); }
  round(c, 698, 0, 600, 28, 14, "#061529"); round(c, 698, 0, 600, 7, 3, "#5d7ea6");
  for (let i = 0; i < 19; i++) { const x = 714 + i * 31.6; disc(c, x, 17, 8, "#2f5d92"); const a = (n + move) * 7 + i; stroke(c, [[x - Math.cos(a) * 5, 17 - Math.sin(a) * 5], [x + Math.cos(a) * 5, 17 + Math.sin(a) * 5]], "#0a2344", 2); }
  for (const x of [724, 1000, 1276]) shape(c, [[x - 7, 28], [x + 7, 28], [x + 11, 88], [x - 11, 88]], "#0a1f3b");
  // Robots, each one stop further on. At the last stop a server lifts the robot, then drives it out.
  // They fade as the camera nears the door, so only its light meets the next scene.
  const crowd = 1 - ease((e - 0.42) / 0.2);
  if (crowd > 0) for (let i = 0; i < 6; i++) {
    const from = i ? stops[i - 1] : stops[0] - 100, x = lerp(from, i < 5 ? stops[i] : door, i < 5 ? move : ease(f / 0.6)), lift = i === 5 ? 1 : i === 4 ? ease((f - 0.4) / 0.3) : 0;
    if (i === 5 && f > 0.72) continue;
    c.save(); c.globalAlpha = crowd * (i === 0 ? clamp(move * 2) : i === 5 ? clamp((0.72 - f) * 9) : 1); c.translate(x, 0); c.scale(size, size);
    if (lift) { c.save(); c.beginPath(); c.rect(-90, -260, 180, 260); c.clip(); c.translate(0, 36 * (1 - lift)); drawServer(c, t, i === 5 ? f * 14 : 0); c.restore(); }
    c.translate(0, -34 * lift); drawRobot(c, Math.min(4, i + (f > 0.66 && i < 4 ? 1 : 0)), t, i === 5, (n - i) * 1.7); c.restore();
  }
  if (f > 0.4 && f < 0.95) glow(c, stops[4], -14, 90, 0.7 * Math.sin(((f - 0.4) / 0.55) * Math.PI));
  // Rail, claws and what each stop adds
  if (small) fillRect(c, -900, -344, 3200, 12, "#5d7ea6");
  else { round(c, 722, -344, 572, 12, 6, "#5d7ea6"); for (const x of [732, 1284]) fillRect(c, x - 4, -900, 8, 560, "#2f5d92"); }
  round(c, stops[4] - 25, -354, 50, 32, 7, "#2c5a92"); for (let q = 0; q < 3; q++) disc(c, stops[4] - 12 + q * 12, -338, 3.4, f > 0.4 + q * 0.1 ? "#5cc6b0" : "#0a2344");
  stops.slice(0, 4).forEach((x, i) => {
    const down = f < 0.34 ? 0 : f < 0.66 ? ease((f - 0.34) / 0.3) : 1 - ease((f - 0.68) / 0.26), [hx, hy] = holds[i].map((q) => q * size), cx = x + hx * ease(down), top = i === 3 ? -34 : -22, y = lerp(-296, hy + top, down);
    round(c, x - 25, -354, 50, 32, 7, "#d5623f"); stroke(c, [[cx, -326], [cx, y - 12]], "#8fa6c1", 5);
    round(c, cx - 15, y - 16, 30, 10, 4, "#b9c6d6"); stroke(c, [[cx - 12, y - 8], [cx - 17, y + 6]], "#b9c6d6", 4); stroke(c, [[cx + 12, y - 8], [cx + 17, y + 6]], "#b9c6d6", 4);
    if (f <= 0.66) { c.save(); c.translate(cx, y - top); c.scale(size, size); items[order[i]](c); c.restore(); }
    if (f > 0.66 && f < 0.86) { const q = (f - 0.66) / 0.2; for (let s = 0; s < 8; s++) { const a = (s / 8) * TAU; disc(c, x + hx + Math.cos(a) * (18 + q * 34), hy + Math.sin(a) * (18 + q * 34), 3 * (1 - q), AMBER); } }
  });
  c.globalAlpha = 1 - clamp(e * 3);
  if (c.globalAlpha > 0) { ["Knowledge", "Tools", "Tests", "Safety", small ? "Infra" : "Infrastructure"].forEach((s, i) => label(c, s, stops[i], small ? -386 - (i % 2) * 48 : -386, small ? 22 : 14)); label(c, "Live", door, -286, small ? 22 : 15, INK, AMBER); }
  c.globalAlpha = 1;
}

const scene = document.querySelector("#top"), canvas = scene.querySelector(".hero-art"), copy = scene.querySelector(".hero-copy"), button = scene.querySelector(".hero-pause");
const c = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let w, h, small, copyEnd, raf = 0, last = 0, t = 2.6, e = 0, mouse = 0, mx = 0, seen = false, paused = false;

const measure = () => {
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  small = w < 940 && h > w;
  copyEnd = copy.offsetTop + copy.offsetHeight;
  const d = Math.min(2, devicePixelRatio);
  canvas.width = Math.round(w * d);
  canvas.height = Math.round(h * d);
  c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
};
const draw = () => {
  c.clearRect(0, 0, w, h);
  c.save();
  workshop(c, { w, h, t, e, small, copyEnd, mx });
  c.restore();
};
// The zoom ends as the door to the next scene opens, 1.25 screens down.
const scrolled = () => clamp(-scene.getBoundingClientRect().top / (innerHeight * 1.25));
const frame = (ms) => {
  const step = Math.min(0.05, (ms - last) / 1000);
  last = ms;
  if (!paused) t += step;
  e = lerp(e, scrolled(), 1 - Math.exp(-step * 9));
  mx += (mouse - mx) * 0.06;
  draw();
  raf = seen ? requestAnimationFrame(frame) : 0;
};

new ResizeObserver(() => { measure(); draw(); }).observe(canvas);
document.fonts.ready.then(() => { measure(); draw(); });
if (still) return;
e = scrolled();
scene.addEventListener("pointermove", (event) => { mouse = event.clientX / innerWidth - 0.5; });
button.hidden = false;
button.addEventListener("click", () => {
  paused = !paused;
  button.classList.toggle("is-paused", paused);
  button.setAttribute("aria-label", paused ? "Play the animation" : "Pause the animation");
});
new IntersectionObserver(([entry]) => {
  seen = entry.isIntersecting;
  if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}).observe(canvas);
})();
