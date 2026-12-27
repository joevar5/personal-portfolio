"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));

// Everything is visible without this. It only runs when motion is allowed.
export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      all("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 32, opacity: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }),
      );
      // Columns leave in turn as a new section arrives.
      all(".wipe").forEach((wipe) =>
        gsap.to(wipe.children, { scaleY: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: wipe.parentElement, start: "top 85%", end: "top 25%", scrub: true } }),
      );
      const line = document.querySelector(".record-line");
      if (line) gsap.from(line, { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".record", start: "top 70%", end: "bottom 70%", scrub: true } });
    });

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)", () => {
      const cleanups: (() => void)[] = [];

      // Projects move sideways while the page scrolls down.
      const track = document.querySelector<HTMLElement>(".track");
      if (track) {
        const view = track.parentElement!;
        const distance = () => Math.max(0, track.scrollWidth - view.clientWidth);
        view.closest(".projects")!.classList.add("sideways");
        const slide = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: ".projects-pin", start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.4, invalidateOnRefresh: true } });
        // Keyboard users: bring a focused panel into view.
        const onFocus = (event: Event) => {
          const panel = (event.target as HTMLElement).closest<HTMLElement>(".panel");
          const st = slide.scrollTrigger;
          if (!panel || !st || !distance()) return;
          view.scrollLeft = 0;
          window.scrollTo({ top: st.start + Math.min(panel.offsetLeft, distance()) });
        };
        track.addEventListener("focusin", onFocus);
        cleanups.push(() => {
          track.removeEventListener("focusin", onFocus);
          view.closest(".projects")!.classList.remove("sideways");
        });
      }

      // One request crosses the timeline; each stop lights as it passes.
      const request = document.querySelector<HTMLElement>(".request");
      if (request) {
        const spans = all(".stop");
        request.classList.add("running");
        ScrollTrigger.create({
          trigger: request,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: true,
          onUpdate: ({ progress }) => {
            const at = Math.min(1, progress * 1.1);
            request.style.setProperty("--at", String(at));
            spans.forEach((stop, i) => stop.classList.toggle("passed", at >= i / spans.length));
          },
        });
        cleanups.push(() => request.classList.remove("running"));
      }
      return () => cleanups.forEach((undo) => undo());
    });

    return () => media.revert();
  }, []);
  return null;
}
