"use client";

import { useEffect, useRef } from "react";

export type Part = { id: string; title: string };

// The contents list. Without JavaScript it is a plain open list of links.
export function Toc({ parts, label }: { parts: Part[]; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const toc = ref.current!;
    const rail = toc.parentElement!;
    const find = <T extends HTMLElement = HTMLElement>(s: string) => rail.querySelector<T>(s)!;
    const body = rail.parentElement!.querySelector<HTMLElement>(".kit-body")!;
    const heads = body.querySelectorAll("h2");
    const links = toc.querySelectorAll("a");
    const summary = find("summary");
    const nav = find("nav");
    const bar = find(".kp-bar");
    const wide = matchMedia("(min-width: 980px)");
    let floating = false;
    let current = -1;

    function update() {
      // A heading counts as read once it is in the top third of the window.
      const line = innerHeight * 0.3;
      let now = -1;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top <= line) now = i;
      });
      const box = body.getBoundingClientRect();
      const read = Math.min(1, Math.max(0, (line - box.top) / box.height));
      const float = !wide.matches && rail.getBoundingClientRect().bottom < 88;
      if (float !== floating) {
        floating = float;
        // Holds the list's place so the page does not jump when it leaves.
        rail.style.minHeight = float ? `${rail.offsetHeight}px` : "";
        toc.classList.toggle("is-floating", float);
        toc.open = !float;
      }
      if (wide.matches) toc.open = true;
      summary.tabIndex = wide.matches ? -1 : 0;
      toc.classList.toggle("is-reading", now >= 0);
      toc.classList.toggle("is-away", float && box.bottom < innerHeight * 0.5);
      bar.classList.toggle("is-on", now >= 0 && read < 1);
      for (const el of [toc, bar]) el.style.setProperty("--read", String(read));

      const shown = Math.max(now, 0);
      links.forEach((a, i) => {
        a.classList.toggle("is-done", i < now);
        if (i === now) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      const link = links[shown];
      find(".kp-toc-door > span").textContent = String(shown + 1);
      find(".kp-toc-now").textContent = link.querySelector(".kp-toc-t")!.textContent;
      find(".kp-toc-label").textContent = float ? `Part ${shown + 1} of ${links.length}` : label;
      if (!toc.open) return;
      const item = link.parentElement!;
      toc.style.setProperty("--at", `${item.offsetTop}px`);
      toc.style.setProperty("--tall", `${link.offsetHeight}px`);
      // Keeps the current link in view in a long list, without moving the page.
      if (now !== current) {
        current = now;
        const a = link.getBoundingClientRect();
        const n = nav.getBoundingClientRect();
        if (a.top < n.top) nav.scrollTop -= n.top - a.top;
        else if (a.bottom > n.bottom) nav.scrollTop += a.bottom - n.bottom;
      }
    }

    function close(event: Event) {
      // A tap on the dimmed backdrop lands on the <details> itself.
      const hit = event.target === toc || (event.target as Element).closest("a");
      if (floating && hit) toc.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !floating || !toc.open) return;
      toc.open = false;
      summary.focus();
    }

    toc.classList.add("is-live");
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    addEventListener("keydown", escape);
    toc.addEventListener("toggle", update);
    toc.addEventListener("click", close);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      removeEventListener("keydown", escape);
      toc.removeEventListener("toggle", update);
      toc.removeEventListener("click", close);
    };
  }, [label]);

  return (
    <aside className="kp-rail">
      <span className="kp-bar" aria-hidden="true" />
      <details className="kp-toc" ref={ref} open>
        <summary>
          <span className="kp-toc-door" aria-hidden="true">
            <svg viewBox="0 0 32 38">
              <path d="M3 35V16a13 13 0 0 1 26 0v19z" />
              <path className="kp-toc-read" pathLength={1} d="M3 35V16a13 13 0 0 1 26 0v19z" />
            </svg>
            <span>1</span>
          </span>
          <span className="kp-toc-head">
            <span className="kp-toc-label">{label}</span>
            <span className="kp-toc-now" dangerouslySetInnerHTML={{ __html: parts[0].title }} />
          </span>
          <span className="kp-toc-n">{parts.length} parts</span>
          <span className="kp-toc-chev" aria-hidden="true" />
        </summary>
        <nav aria-label={label}>
          <ol>
            {parts.map((part, i) => (
              <li key={i}>
                <a href={`#${part.id}`}>
                  <span className="kp-toc-no">{String(i + 1).padStart(2, "0")}</span>
                  {/* Titles are render()'s own output with the tags removed, so they are already escaped. */}
                  <span className="kp-toc-t" dangerouslySetInnerHTML={{ __html: part.title }} />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </aside>
  );
}
