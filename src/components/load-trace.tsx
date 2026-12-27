"use client";

import { useEffect, useState } from "react";

type Span = { name: string; start: number; end: number };

function measure(): Span[] {
  const [n] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!n) return [];
  const paint = performance.getEntriesByName("first-contentful-paint")[0];
  const spans = [
    { name: "find the server", start: n.domainLookupStart, end: n.domainLookupEnd },
    { name: "connect", start: n.connectStart, end: n.connectEnd },
    { name: "wait for reply", start: n.requestStart, end: n.responseStart },
    { name: "download", start: n.responseStart, end: n.responseEnd },
    { name: "build the page", start: n.responseEnd, end: n.domContentLoadedEventEnd },
    { name: "first content", start: 0, end: paint?.startTime ?? 0 },
  ];
  return spans.filter((s) => s.end > 0 && s.end >= s.start);
}

const ms = (value: number) => (value < 1 ? "<1 ms" : `${Math.round(value)} ms`);

// The visitor's own page load, as their browser measured it. No made-up numbers.
export function LoadTrace() {
  const [spans, setSpans] = useState<Span[]>([]);
  useEffect(() => {
    let timer = 0;
    const read = () => (timer = window.setTimeout(() => setSpans(measure()), 50));
    if (document.readyState === "complete") read();
    else window.addEventListener("load", read, { once: true });
    return () => {
      window.removeEventListener("load", read);
      clearTimeout(timer);
    };
  }, []);
  const total = Math.max(1, ...spans.map((s) => s.end));

  return (
    <figure className="trace">
      <figcaption className="mono">
        <span>Your visit, traced by your browser</span>
        <span>{spans.length ? ms(total) : "measuring"}</span>
      </figcaption>
      <ol>
        {spans.map((span, i) => (
          <li key={span.name} className="mono">
            <span>{span.name}</span>
            <span className="trace-lane" aria-hidden="true">
              <i style={{ left: `${(span.start / total) * 100}%`, width: `max(2px, ${((span.end - span.start) / total) * 100}%)`, animationDelay: `${i * 80}ms` }} />
            </span>
            <span>{ms(span.end - span.start)}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
