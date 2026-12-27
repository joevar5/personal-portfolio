// Plays the project pictures on the home page, and runs the "How it works" panels and the pass.
(() => {
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("canvas[data-scene]").forEach((cv) => {
  const c = cv.getContext("2d"); let seen = false, raf = 0;
  const frame = (ms) => {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio);
    if (w) {
      if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      const k = Math.min(w / 800, h / 600); c.setTransform(d * k, 0, 0, d * k, (d * (w - 800 * k)) / 2, (d * (h - 600 * k)) / 2);
      c.clearRect(-2000, -2000, 5000, 5000); Scenes[cv.dataset.scene](c, still ? 5.6 : ms / 1000);
    }
    raf = seen && !still ? requestAnimationFrame(frame) : 0;
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame); }).observe(cv);
  if (still) addEventListener("still", () => frame(0));
});
// A still picture has to be drawn again once the fonts are there, or when its size changes.
if (still) { const again = () => dispatchEvent(new Event("still")); document.fonts.ready.then(again); addEventListener("resize", again); }

const heights = new ResizeObserver((list) => list.forEach(({ target }) => target.style.setProperty("--h", `${target.offsetHeight}px`)));
document.querySelectorAll(".floor").forEach((floor) => heights.observe(floor));

// The InfraDojo arcade machine: a short silent clip on hover, or in view on a touch screen. Start and the four buttons play the full video with sound.
const cab = document.querySelector(".cab"), video = cab.querySelector("video"), parts = [...cab.querySelectorAll("[data-at]")];
const full = video.src, touch = matchMedia("(hover: none)");
let on = false, inView = false, covered = false;
const demo = () => { on = false; cab.classList.remove("cab-on"); video.controls = false; video.muted = video.loop = true; video.src = video.dataset.src; };
const silent = () => { if (!on && !still) video.play().catch(() => {}); };
const start = (at) => {
  if (!on) { on = true; cab.classList.add("cab-on"); video.controls = true; video.muted = video.loop = false; video.src = full; }
  const jump = () => { video.currentTime = at; };
  if (video.readyState) jump(); else video.addEventListener("loadedmetadata", jump, { once: true });
  video.play().catch(() => {});
};
demo();
cab.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") silent(); });
cab.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse" && !on && !touch.matches) video.pause(); });
cab.querySelector(".cab-start").addEventListener("click", () => { start(0); video.focus({ preventScroll: true }); });
parts.forEach((part) => part.addEventListener("click", () => start(Number(part.dataset.at))));
video.addEventListener("ended", demo);
video.addEventListener("timeupdate", () => {
  const now = video.currentTime < Number(cab.dataset.end) ? parts.findLast((part) => video.currentTime >= Number(part.dataset.at)) : null;
  parts.forEach((part) => part.classList.toggle("now", part === now));
});
// The next card slides over this one, so the video also stops once that card is past the middle of the screen.
const look = () => { if (!inView || covered) video.pause(); else if (touch.matches) silent(); };
new IntersectionObserver(([e]) => { inView = e.isIntersecting; look(); }, { threshold: 0.4 }).observe(cab.querySelector(".cab-screen"));
new IntersectionObserver(([e]) => { covered = e.isIntersecting; look(); }, { rootMargin: "0px 0px -50% 0px" }).observe(cab.closest(".floor").nextElementSibling);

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
