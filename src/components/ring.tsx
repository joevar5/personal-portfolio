import type { CSSProperties } from "react";

export function Ring({ className = "" }: { className?: string }) {
  return (
    <svg className={`ring ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3.8">
        {Array.from({ length: 8 }, (_, d) => (
          <path
            key={d}
            className="ring-door"
            pathLength={1}
            style={{ "--d": d } as CSSProperties}
            d="M28.8 17V8.5a3.2 3.2 0 0 1 6.4 0V17"
          />
        ))}
      </g>
      <circle className="ring-halo" cx="32" cy="32" r="6.5" />
      <circle className="ring-lamp" cx="32" cy="32" r="6.5" />
    </svg>
  );
}
