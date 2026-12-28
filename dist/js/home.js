// The home page animations. Needs js/vendor/gsap.min.js and ScrollTrigger.min.js.

const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const one = (selector, root = document) => {
  const el = root.querySelector(selector);
  if (!el)
    throw new Error(`Motion: "${selector}" is missing from the page`);
  return el;
};

const clamp = (n) => Math.min(1, Math.max(0, n));
const smooth = (from, to, n) => {
  const t = clamp((n - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// Reveals a stage through an arched door that rises from the bottom, then widens to full screen.
function openDoor(stage, progress) {
  if (progress >= 1) {
    stage.style.clipPath = "none";
    return;
  }
  const w = stage.clientWidth;
  const h = window.innerHeight;
  const rise = clamp(progress / 0.6);
  const widen = clamp((progress - 0.6) / 0.4);
  const height = h * rise * (2 - rise);
  const narrow = Math.min(w, 0.56 * height);
  const width = narrow + (w - narrow) * widen * widen;
  const radius = (width / 2) * (1 - widen);
  const side = Math.max(0, (w - width) / 2);
  stage.style.clipPath = `inset(${h - height}px ${side}px ${stage.clientHeight - h}px ${side}px round ${radius}px ${radius}px 0 0)`;
}

// Scene timelines use scroll units: one unit is 1svh of scrolling through that scene.
const pinned = (trigger, onRefresh) => ({
  trigger,
  start: "top top",
  end: "bottom bottom",
  scrub: 0.55,
  invalidateOnRefresh: true,
  onRefresh,
});

// The workshop behind the copy zooms by itself, in robots.js.
function heroScene() {
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(one("#top")) })
    .to(".hero-copy", { yPercent: -14, autoAlpha: 0, duration: 40, ease: "power1.in" }, 0)
    .to(".hero-hint", { autoAlpha: 0, duration: 14 }, 0)
    .to({}, { duration: 130 }, 40);
}

// The pass opens through the door at the end of the robot line, then scrolls on like a normal section.
function aboutScene() {
  const scene = one("#about");
  const stage = one(".stage", scene);
  const door = { p: 0 };
  let swung = false;
  const draw = () => {
    openDoor(stage, door.p);
    if (door.p > 0.8 && !swung) {
      swung = true;
      one(".pass-hang", scene).dispatchEvent(new Event("first-swing"));
    }
  };
  const timeline = gsap.timeline({ onUpdate: draw })
    .to(door, { p: 1, duration: 78, ease: "none" })
    .to({}, { duration: 12 });
  ScrollTrigger.create({ ...pinned(scene, draw), end: () => `+=${one("#top").offsetHeight / 3}`, animation: timeline });
  draw();
}

function brandsScene() {
  const scene = one("#brands");
  const wrap = one(".plates-rigwrap", scene);
  const rig = one(".plates-rig", scene);
  const shadow = one(".plates-shadow", scene);
  const plates = all(".plate", scene);
  const brands = all(".brand", scene);
  const pages = all(".plates-pages span", scene);
  const final = plates.length - 1;
  let size = 132;
  let gap = 22;
  let visible = 6;
  let last = -1;

  const timeline = gsap.timeline({ onUpdate: () => draw() }).to({}, { duration: 440 });

  const draw = () => {
    const position = Math.min(final, Math.max(0, (timeline.time() - 26) / (376 / final)));
    plates.forEach((plate, i) => {
      const d = position - i;
      const lift = smooth(-0.6, -0.05, d);
      const leave = i === final ? 0 : smooth(0.42, 0.96, d);
      const opacity = (1 - leave) * clamp(visible + 0.5 + d);
      plate.style.transform = `translate3d(${leave * size * 1.5}px, ${-d * gap - 12 * lift - 34 * leave}px, 0)`;
      plate.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      plate.style.setProperty("--o", opacity.toFixed(3));
      plate.style.setProperty("--lo", smooth(-1.5, -0.8, d).toFixed(3));
    });
    const active = Math.min(final, Math.floor(position + 0.3));
    if (active === last)
      return;
    last = active;
    brands.forEach((el, i) => el.classList.toggle("is-on", i === active));
    pages.forEach((el, i) => {
      el.classList.toggle("is-on", i === active);
      el.classList.toggle("is-past", i < active);
    });
  };

  const measure = () => {
    size = one(".pf-top", scene).offsetWidth || 132;
    gap = (one(".pf-front", scene).offsetHeight || 15) + 5;
    const room = wrap.clientHeight;
    const face = 0.66 * size;
    visible = Math.max(2, Math.min(7, Math.floor((room - face - 56) / (0.88 * gap))));
    const pile = visible * gap * 0.88;
    const top = Math.max(face / 2 + 30, (room - face - pile) / 2 + face / 2 + 12);
    rig.style.top = `${top}px`;
    shadow.style.top = `${top + pile - shadow.offsetHeight / 2 + 0.12 * size}px`;
    draw();
  };

  ScrollTrigger.create({ ...pinned(scene, measure), animation: timeline });
  measure();
}

function countUp(el, duration, trigger) {
  const counter = { n: 0 };
  const to = Number(el.dataset.to);
  el.textContent = "0";
  gsap.to(counter, {
    n: to,
    duration,
    ease: "power2.out",
    onUpdate: () => void (el.textContent = String(Math.round(counter.n))),
    scrollTrigger: { once: true, ...trigger },
  });
}

function resourcesScene() {
  const scene = one("#resources");
  const stage = one(".stage", scene);
  const ring = one(".kits-ring", scene);
  const head = one(".kits-head", scene);
  const tag = one(".kits-tag", scene);
  const count = one(".kits-count", scene);
  const num = one(".kits-num", scene);
  const rad = Math.PI / 180;

  let cards = [];
  let ringStep = 190; // card spacing around the ring
  let rowStep = 150; // card spacing once flattened into a row
  let radius = 240;
  let ringScale = 1;
  let ringY = 0;
  let rowY = 0;
  let middle = 0;
  let first = 0;
  let end = 0;

  const timeline = gsap.timeline({ onUpdate: () => draw() }).to({}, { duration: 330 });

  // 0-150: the ring spins. 150-214: it unrolls into a row. 218-318: the row slides to its last card.
  const draw = () => {
    const t = timeline.time();
    const spin = clamp(t / 150);
    const unroll = clamp((t - 150) / 64);
    const flat = smooth(0, 1, unroll);
    const slide = clamp((t - 218) / 100);
    const step = ringStep + (rowStep - ringStep) * flat;
    const length = cards.length * step;
    const curve = ((2 * Math.PI) / length) * (1 - flat);
    const focus = middle - (1 - spin) * cards.length * 0.8 + (first - middle) * smooth(0.3, 1, unroll) + (end - first) * slide;

    cards.forEach((card, i) => {
      let along = (i - focus) * step;
      if (unroll === 0)
        along = ((((along + length / 2) % length) + length) % length) - length / 2;
      const angle = along * curve;
      const straight = curve < 1e-6;
      const x = straight ? along : Math.sin(angle) / curve;
      const z = straight ? 0 : (Math.cos(angle) - 1) / curve;
      // Cards at the back turn around so their titles still face the visitor.
      const turn = angle / rad + (Math.cos(angle) < 0 ? 180 : 0);
      card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${turn}deg)`;
    });

    ring.style.transformOrigin = `0 0 ${-radius * (1 - flat)}px`;
    ring.style.transform = `translate3d(0, ${ringY + (rowY - ringY) * flat}px, 0) rotateX(${-15 * (1 - flat)}deg) scale(${ringScale + (1 - ringScale) * flat})`;
    ring.style.setProperty("--cap", clamp((unroll - 0.72) / 0.28).toFixed(3));

    const gone = clamp(unroll / 0.4);
    count.style.transform = `translate3d(0, 0, ${-radius}px) rotateX(15deg) scale(${1 - 0.2 * gone})`;
    count.style.opacity = String(1 - gone);
    tag.style.opacity = String(1 - clamp(unroll / 0.3));

    const shown = clamp((unroll - 0.45) / 0.45);
    head.style.opacity = String(shown);
    head.style.visibility = shown > 0 ? "visible" : "hidden";
    head.style.transform = `translateY(${(1 - shown) * 22}px)`;
  };

  const measure = () => {
    cards = all(".kit", scene).filter((card) => getComputedStyle(card).display !== "none");
    const { clientWidth: w, clientHeight: h } = stage;
    const small = w < 700;
    const card = cards[0].offsetWidth || 132;
    rowStep = 1.11 * card;
    ringStep = card * (small ? 1.32 : 1.46);
    radius = (cards.length * ringStep) / (2 * Math.PI);
    ringScale = Math.min(1, (w * (small ? 1.5 : 0.94)) / (2 * radius + card), (0.74 * h) / (1.25 * card + 2 * radius * Math.sin(15 * rad)));
    ringY = 0.035 * h;
    middle = (cards.length - 1) / 2;
    first = (w / 2 - (parseFloat(getComputedStyle(head).paddingLeft) || 20) - card / 2) / rowStep;
    end = Math.max(first, cards.length - 1 - first);
    const headEnd = head.offsetTop + head.offsetHeight;
    const tallest = Math.max(...cards.map((el) => el.offsetHeight));
    rowY = headEnd + Math.max(18, (h - headEnd - tallest) / 2) + (1.25 * card) / 2 - h / 2;
    draw();
  };

  ScrollTrigger.create({ ...pinned(scene, measure), animation: timeline });
  measure();
  countUp(num, 1.8, { trigger: scene, start: "top 55%" });
}

function reveals() {
  all("[data-rise]").forEach((el) => gsap.from(el, {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 90%", once: true },
  }));
  gsap.set("[data-tile]", { opacity: 0, y: 20, scale: 0.96 });
  ScrollTrigger.batch("[data-tile]", {
    start: "top 92%",
    once: true,
    onEnter: (tiles) => gsap.to(tiles, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", stagger: 0.09 }),
  });
  gsap.fromTo(".letter", { yPercent: -94 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".post-box", start: "top 76%", end: "top 20%", scrub: 0.5 } });
  const dawn = { trigger: ".foot-dawn", start: "top bottom", end: "bottom bottom", scrub: true };
  gsap.from(".foot-sun", { yPercent: 62, ease: "none", scrollTrigger: dawn });
  gsap.from(".foot-word", { yPercent: 34, ease: "none", scrollTrigger: dawn });
}

// Slow enough for the door to open as it does when you scroll. Any input from the visitor stops it.
function glideTo(top) {
  const at = { y: window.scrollY };
  const move = gsap.to(at, { y: top, duration: 1.2, ease: "power1.inOut", onUpdate: () => window.scrollTo(0, at.y) });
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((type) => addEventListener(type, () => move.kill(), { once: true, passive: true }));
}

function scrollToHash(hash, glide) {
  const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!target)
    return false;
  // Scenes that open through a door start hidden, so land where the door is fully open.
  const opening = target.hasAttribute("data-enter") ? 84 * (one("#top").offsetHeight / 270) : 0;
  const navSpace = target.matches("section, header") ? 0 : 100;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + opening - navSpace);
  if (glide && opening) {
    glideTo(top);
    return true;
  }
  window.scrollTo({ top });
  // Arriving from a link lands with the scene in place instead of racing to catch up.
  ScrollTrigger.update();
  ScrollTrigger.getAll().forEach((trigger) => trigger.getTween()?.tween?.progress(1));
  return true;
}

function onAnchorClick(event) {
  const link = event.target.closest('a[href*="#"]');
  if (!link || link.origin + link.pathname !== location.origin + location.pathname || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return;
  if (scrollToHash(link.hash, true)) {
    event.preventDefault();
    history.pushState(null, "", link.hash);
  }
}

// Without the "motion" class the page is a normal, fully readable static layout.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  document.documentElement.classList.add("motion");
  heroScene();
  aboutScene();
  if (document.querySelector("#brands")) brandsScene();
  resourcesScene();
  reveals();
  document.addEventListener("click", onAnchorClick);
  ScrollTrigger.refresh();
  scrollToHash(location.hash);
  // The browser jumps to the link itself once the page has loaded, so go to the right place again.
  addEventListener("load", () => setTimeout(scrollToHash, 0, location.hash));
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
