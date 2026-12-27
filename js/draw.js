// The robot and the small drawing helpers shared by robots.js and projects.js.
const Draw = (() => {
const TAU = Math.PI * 2, AMBER = "#ffb94d", CHALK = "#eceff3", INK = "#0b1a30";
const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (n) => { n = clamp(n); return n * n * (3 - 2 * n); };
const rand = (n) => { const v = Math.sin(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
const fillRect = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const round = (c, x, y, w, h, r, col) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); };
const disc = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
const shape = (c, pts, col) => { c.beginPath(); pts.forEach((p, i) => c[i ? "lineTo" : "moveTo"](...p)); c.closePath(); c.fillStyle = col; c.fill(); };
const stroke = (c, pts, col, width) => { c.beginPath(); pts.forEach((p, i) => c[i ? "lineTo" : "moveTo"](...p)); c.strokeStyle = col; c.lineWidth = width; c.lineCap = c.lineJoin = "round"; c.stroke(); };
const fade = (c, y0, y1, ...stops) => { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
const glow = (c, x, y, r, a, rgb = "255,185,77") => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.35, `rgba(${rgb},${a * 0.38})`); g.addColorStop(1, `rgba(${rgb},0)`); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = "source-over"; };
const label = (c, str, x, y, size, col = CHALK, bg = "rgba(4,16,31,.85)") => { c.font = `500 ${size}px "DM Mono", monospace`; c.textAlign = "center"; c.textBaseline = "middle"; const w = c.measureText(str).width + size * 1.3; round(c, x - w / 2, y - size, w, size * 2, size, bg); c.fillStyle = col; c.fillText(str, x, y + 1); };
const archPath = (c, x, w, h) => { c.beginPath(); c.moveTo(x - w / 2, 0); c.lineTo(x - w / 2, -h + w / 2); c.arc(x, -h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, 0); c.closePath(); };
const sunrise = (c, h) => fade(c, -h, 0, "#f39a3c", "#ffb94d", "#ffdf9e");

const items = {
  book(c) { round(c, -17, -13, 34, 26, 3, "#5cc6b0"); round(c, -13, -10, 12, 20, 1, CHALK); round(c, 1, -10, 12, 20, 1, CHALK); },
  tool(c) { stroke(c, [[0, 18], [0, -6]], "#b9c6d6", 8); c.beginPath(); c.arc(0, -13, 9, -0.9, Math.PI + 0.9); c.strokeStyle = "#b9c6d6"; c.lineWidth = 7; c.lineCap = "butt"; c.stroke(); },
  tick(c) { disc(c, 0, 0, 15, "#5cc6b0"); stroke(c, [[-7, 0], [-2, 6], [8, -6]], INK, 4); },
  hat(c) { c.beginPath(); c.ellipse(0, 4, 43, 30, 0, Math.PI, 0); c.fillStyle = AMBER; c.fill(); round(c, -50, 1, 100, 8, 4, "#e59a2c"); round(c, -6, -26, 12, 28, 5, "#ffd38c"); },
};
const order = ["book", "tool", "tick", "hat"], holds = [[-37, -70], [45, -82], [0, -64], [0, -152]];
// The server a robot rides on. y = 0 is its base.
function drawServer(c, t, roll) {
  for (const x of [-32, 32]) { disc(c, x, -5, 7, "#061529"); stroke(c, [[x - Math.cos(roll) * 4, -5 - Math.sin(roll) * 4], [x + Math.cos(roll) * 4, -5 + Math.sin(roll) * 4]], "#8fa6c1", 2); }
  round(c, -50, -34, 100, 26, 5, "#2c5a92"); round(c, -50, -34, 100, 4, 2, "#7fa6d6"); round(c, -44, -27, 88, 14, 3, "#081c36");
  for (let q = 0; q < 6; q++) round(c, -39 + q * 9, -23, 6, 6, 1.5, rand(q + Math.floor(t * 1.5 + q / 6)) > 0.35 ? AMBER : "#5d7ea6");
  for (let q = 0; q < 2; q++) disc(c, 28 + q * 9, -20, 3, "#5cc6b0");
}
function drawRobot(c, stage, t, wave, seed) {
  const look = Math.sin(t * 0.9 + seed) * 4;
  for (const s of [-1, 1]) { stroke(c, [[s * 14, -40], [s * 14, -10]], "#8fa6c1", 10); round(c, s * 14 - 12, -11, 25, 11, 5, "#5d7ea6"); }
  c.save();
  stroke(c, [[-32, -84], [-44, -66], [-38, -56]], "#8fa6c1", 9);
  stroke(c, wave ? [[32, -84], [50, -96], [54, -122 + Math.sin(t * 9) * 5]] : [[32, -84], [45, -72], [45, -62]], "#8fa6c1", 9);
  round(c, -33, -97, 66, 60, 17, CHALK); round(c, 14, -97, 19, 60, [0, 17, 17, 0], "#c5cfdb"); round(c, -10, -108, 20, 14, 4, "#8fa6c1");
  round(c, -43, -164, 86, 62, 23, CHALK); round(c, 24, -164, 19, 62, [0, 23, 23, 0], "#c5cfdb"); round(c, -32, -151, 64, 36, 17, "#0b1f3a");
  const blink = Math.abs((t + seed) % 3.7) < 0.13 ? 0.12 : 1, awake = stage >= 1;
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 13 + look, -134, 6.5, (awake ? 8 : 1.6) * blink, 0, 0, TAU); c.fillStyle = awake ? AMBER : "#5d7ea6"; c.fill(); }
  if (stage >= 3) { c.beginPath(); c.arc(look, -128, 6, 0.3, Math.PI - 0.3); c.strokeStyle = AMBER; c.lineWidth = 2.6; c.stroke(); }
  if (stage < 4) { stroke(c, [[0, -164], [0, -178]], "#8fa6c1", 4); disc(c, 0, -182, 6, awake ? AMBER : "#5d7ea6"); }
  if (stage < 3) round(c, -16, -72, 32, 6, 3, "#c5cfdb");
  for (let i = 0; i < stage; i++) { c.save(); c.translate(...holds[i]); items[order[i]](c); c.restore(); }
  c.restore();
}
return { TAU, AMBER, CHALK, INK, clamp, lerp, ease, rand, fillRect, round, disc, shape, stroke, fade, glow, label, archPath, sunrise, items, order, holds, drawServer, drawRobot };
})();
