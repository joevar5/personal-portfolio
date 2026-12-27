"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

const all = (selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector));
const one = (selector: string, root: ParentNode = document) => {
  const el = root.querySelector<HTMLElement>(selector);
  if (!el) throw new Error(`Motion: "${selector}" is missing from the page`);
  return el;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (from: number, to: number, n: number) => {
  const t = clamp((n - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// Reveals a stage through an arched door that rises from the bottom, then widens to full screen.
function openDoor(stage: HTMLElement, progress: number) {
  if (progress >= 1) {
    stage.style.clipPath = "none";
    return;
  }
  const { clientWidth: w, clientHeight: h } = stage;
  const rise = clamp(progress / 0.6);
  const widen = clamp((progress - 0.6) / 0.4);
  const height = h * rise * (2 - rise);
  const narrow = Math.min(w, 0.56 * height);
  const width = narrow + (w - narrow) * widen * widen;
  const radius = (width / 2) * (1 - widen);
  const side = Math.max(0, (w - width) / 2);
  stage.style.clipPath = `inset(${h - height}px ${side}px 0 ${side}px round ${radius}px ${radius}px 0 0)`;
}

// Scene timelines use scroll units: one unit is 1svh of scrolling through that scene.
const pinned = (trigger: HTMLElement, onRefresh?: () => void): ScrollTrigger.Vars => ({
  trigger,
  start: "top top",
  end: "bottom bottom",
  scrub: 0.55,
  invalidateOnRefresh: true,
  onRefresh,
});

function heroScene() {
  const scene = one("#top");
  const stage = one(".stage", scene);
  const ring = one(".hero-ring", scene);
  const toCentre = (axis: "x" | "y") => () => {
    const s = stage.getBoundingClientRect();
    const r = ring.getBoundingClientRect();
    const moved = Number(gsap.getProperty(ring, axis));
    return axis === "x"
      ? s.left + s.width / 2 - (r.left + r.width / 2) + moved
      : s.top + window.innerHeight / 2 - (r.top + r.height / 2) + moved;
  };

  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(scene) })
    .to(".hero-copy", { yPercent: -14, opacity: 0, duration: 46, ease: "power1.in" }, 0)
    .to(".hero-hint", { opacity: 0, duration: 14 }, 0)
    .to(ring, { x: toCentre("x"), y: toCentre("y"), duration: 80, ease: "power2.inOut" }, 0)
    .to(
      ring,
      {
        scale: () => (1.05 * Math.max(window.innerWidth, window.innerHeight)) / (ring.offsetWidth || 1),
        duration: 170,
        ease: "power1.in",
      },
      0,
    )
    .to(".ring-hero", { rotation: 135, duration: 170, transformOrigin: "50% 50%" }, 0)
    .to(".hero-glow", { opacity: 0.35, duration: 170 }, 0);
}

function weekScene() {
  const scene = one("#week");
  const stage = one(".stage", scene);
  const board = one(".week-board", scene);
  const count = one(".week-num", scene);
  const steps = all(".week-step", scene);
  const open = all(".win-open", scene);
  const shut = all(".win-shut", scene).sort((a, b) => Number(a.dataset.rank) - Number(b.dataset.rank));
  const door = { p: 0 };
  let last = -1;

  const draw = () => {
    const t = timeline.time();
    openDoor(stage, door.p);
    const lit = Math.round(open.length * clamp((t - 128) / 44));
    const on = Math.round(shut.length * clamp((t - 250) / 58));
    board.classList.toggle("gap", t > 190 && on < shut.length);
    if (lit + on === last) return;
    last = lit + on;
    open.forEach((el, i) => el.classList.toggle("lit", i < lit));
    shut.forEach((el, i) => el.classList.toggle("lit", i < on));
    count.textContent = String(last);
  };

  const timeline = gsap.timeline({ defaults: { ease: "none" }, onUpdate: draw });
  timeline
    .to(door, { p: 1, duration: 78 }, 0)
    .from(board, { y: 40, duration: 78, ease: "power2.out" }, 0);
  [126, 188, 248].forEach((at, i) => {
    timeline
      .to(steps[i], { opacity: 0, y: -18, duration: 11, ease: "power1.in" }, at - 11)
      .fromTo(steps[i + 1], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 13, ease: "power2.out" }, at);
  });
  timeline.to({}, { duration: 0.01 }, 399.99);
  ScrollTrigger.create({ ...pinned(scene, draw), animation: timeline });
  draw();
}

function doorsScene() {
  const scene = one("#doors");
  const stage = one(".stage", scene);
  const turn = one(".doors-ring-turn", scene);
  const now = one(".doors-now", scene);
  const panels = all(".door-panel", scene);
  const ringDoors = all(".ring-door", turn);
  const ticks = all(".doors-tick", scene);
  const startOf = (i: number) => 84 + 55 * i;
  const door = { p: 0 };
  let last = -1;

  const draw = () => {
    openDoor(stage, door.p);
    let active = 0;
    while (active < panels.length - 1 && timeline.time() >= startOf(active + 1)) active++;
    if (active === last) return;
    last = active;
    now.textContent = String(active + 1).padStart(2, "0");
    [ringDoors, ticks].forEach((list) => list.forEach((el, i) => el.classList.toggle("is-on", i <= active)));
  };

  const timeline = gsap.timeline({ defaults: { ease: "none" }, onUpdate: draw });
  timeline
    .to(door, { p: 1, duration: 78 }, 0)
    .from(turn, { scale: 0.7, rotation: 45, duration: 90, ease: "power2.out" }, 0);
  for (let i = 1; i < panels.length; i++) {
    const at = startOf(i);
    timeline
      .to(panels[i - 1], { autoAlpha: 0, y: -26, duration: 9, ease: "power1.in" }, at - 9)
      .fromTo(panels[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 11, ease: "power2.out" }, at)
      .to(turn, { rotation: -45 * i, duration: 22, ease: "power2.inOut" }, at - 11);
  }
  timeline.to({}, { duration: 0.01 }, 549.99);
  ScrollTrigger.create({ ...pinned(scene, draw), animation: timeline });
  draw();
}

function workStack() {
  const cards = all(".stack-card");
  // A card taller than the screen sticks higher up, so its last line stays reachable.
  const place = () =>
    cards.forEach((card, i) =>
      card.style.setProperty("--top", `${Math.min(84 + 12 * i, window.innerHeight - card.offsetHeight - 16)}px`),
    );
  place();
  ScrollTrigger.addEventListener("refreshInit", place);
  cards.slice(0, -1).forEach((card, i) =>
    gsap.to(one(".stack-inner", card), {
      scale: 1 - (cards.length - 1 - i) * 0.028,
      ease: "none",
      scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
    }),
  );
  return () => ScrollTrigger.removeEventListener("refreshInit", place);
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
    if (active === last) return;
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

function countUp(el: HTMLElement, duration: number, trigger: ScrollTrigger.Vars) {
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

function aboutSection() {
  const section = one("#about");
  const space = one(".about-space", section);
  gsap.fromTo(
    ".about-orbit",
    { "--spin": "40deg" },
    { "--spin": "-320deg", ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 } },
  );
  gsap.from(".about-lamp", {
    yPercent: 34,
    ease: "none",
    scrollTrigger: { trigger: space, start: "top 95%", end: "top 25%", scrub: 0.6 },
  });
  gsap.from(".about-frame", {
    scale: 0.86,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.09,
    transformOrigin: "50% 100%",
    scrollTrigger: { trigger: space, start: "top 80%", once: true },
  });
  gsap.fromTo(
    ".about-bio span",
    { opacity: 0.22 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.4,
      scrollTrigger: { trigger: ".about-bio", start: "top 82%", end: "bottom 48%", scrub: 0.4 },
    },
  );
  all("[data-to]", section).forEach((el) => countUp(el, 1.6, { trigger: el, start: "top 90%" }));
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

  let cards: HTMLElement[] = [];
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
    const focus =
      middle - (1 - spin) * cards.length * 0.8 + (first - middle) * smooth(0.3, 1, unroll) + (end - first) * slide;

    cards.forEach((card, i) => {
      let along = (i - focus) * step;
      if (unroll === 0) along = ((((along + length / 2) % length) + length) % length) - length / 2;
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
    ringScale = Math.min(
      1,
      (w * (small ? 1.5 : 0.94)) / (2 * radius + card),
      (0.74 * h) / (1.25 * card + 2 * radius * Math.sin(15 * rad)),
    );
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
  all("[data-rise]").forEach((el) =>
    gsap.from(el, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    }),
  );
  gsap.set("[data-tile]", { opacity: 0, y: 20, scale: 0.96 });
  ScrollTrigger.batch("[data-tile]", {
    start: "top 92%",
    once: true,
    onEnter: (tiles) => gsap.to(tiles, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", stagger: 0.09 }),
  });
  gsap.fromTo(
    ".letter",
    { yPercent: -94 },
    { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".post-box", start: "top 76%", end: "top 20%", scrub: 0.5 } },
  );
  const dawn = { trigger: ".foot-dawn", start: "top bottom", end: "bottom bottom", scrub: true };
  gsap.from(".foot-sun", { yPercent: 62, ease: "none", scrollTrigger: dawn });
  gsap.from(".foot-word", { yPercent: 34, ease: "none", scrollTrigger: dawn });
}

function scrollToHash(hash: string) {
  const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!target) return false;
  // Scenes that open through a door start hidden, so land where the door is fully open.
  const opening = target.hasAttribute("data-enter") ? 92 * (one("#top").offsetHeight / 270) : 0;
  const navSpace = target.matches("section, header") ? 0 : 100;
  window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY + opening - navSpace) });
  return true;
}

function onAnchorClick(event: MouseEvent) {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  link.closest("details")?.removeAttribute("open");
  if (scrollToHash(link.hash)) {
    event.preventDefault();
    history.pushState(null, "", link.hash);
  }
}

export function Motion() {
  useEffect(() => {
    // Without the "motion" class the page is a normal, fully readable static layout.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    root.classList.add("motion");

    const context = gsap.context(() => {
      heroScene();
      weekScene();
      doorsScene();
      const stopStack = workStack();
      brandsScene();
      aboutSection();
      resourcesScene();
      reveals();
      return stopStack;
    });

    document.addEventListener("click", onAnchorClick);
    ScrollTrigger.refresh();
    scrollToHash(location.hash);

    let mounted = true;
    document.fonts.ready.then(() => mounted && ScrollTrigger.refresh());

    return () => {
      mounted = false;
      document.removeEventListener("click", onAnchorClick);
      context.revert();
      root.classList.remove("motion");
    };
  }, []);

  return null;
}
