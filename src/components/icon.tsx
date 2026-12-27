const dot = { fill: "var(--open)", stroke: "none" };

const icons = {
  arrow: <path d="M7 16h18M18 9l7 7-7 7" />,
  up: <path d="M16 25V7M9 14l7-7 7 7" />,
  browser: (
    <>
      <rect x="4" y="6" width="24" height="20" rx="3" />
      <path d="M4 11h24M13 26v-6a3 3 0 0 1 6 0v6" />
      <circle cx="8" cy="8.6" r="1.2" {...dot} />
    </>
  ),
  pin: (
    <>
      <path d="M16 28s-8-7.4-8-14a8 8 0 0 1 16 0c0 6.6-8 14-8 14Z" />
      <circle cx="16" cy="13.5" r="2.4" {...dot} />
    </>
  ),
  chat: (
    <>
      <path d="M6 8.5A3.5 3.5 0 0 1 9.5 5h13A3.5 3.5 0 0 1 26 8.5v8a3.5 3.5 0 0 1-3.5 3.5H14l-6 5v-5.2a3.5 3.5 0 0 1-2-3.3Z" />
      <path d="m12 12.5 3 3 5.5-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="5" y="7" width="22" height="20" rx="3" />
      <path d="M5 13h22M11 4v5M21 4v5" />
      <circle cx="20.5" cy="20" r="2.2" {...dot} />
    </>
  ),
  flow: (
    <>
      <rect x="4" y="5" width="9" height="6" rx="2" />
      <rect x="4" y="13" width="9" height="6" rx="2" />
      <rect x="4" y="21" width="9" height="6" rx="2" />
      <path d="M13 8h4a3 3 0 0 1 3 3v2M13 16h7M13 24h4a3 3 0 0 0 3-3v-2M20 19.5v-4a3.5 3.5 0 0 1 7 0v4Z" />
    </>
  ),
  review: (
    <>
      <path d="M26 16a10 10 0 1 1-3.5-7.6M23 3.5v5h-5" />
      <path d="m16 11.5 1.4 2.9 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4Z" />
    </>
  ),
  posts: (
    <>
      <rect x="4" y="9" width="15" height="15" rx="3" />
      <path d="M8 6h13a3 3 0 0 1 3 3v12M11.5 13.5v5l4-2.5Z" />
      <circle cx="26" cy="25.5" r="2" {...dot} />
    </>
  ),
  spark: (
    <>
      <path d="M8 27V13a8 8 0 0 1 16 0v14M5 27h22" />
      <path d="M16 11.5c.5 2.7 1.3 3.5 4 4-2.7.5-3.5 1.3-4 4-.5-2.7-1.3-3.5-4-4 2.7-.5 3.5-1.3 4-4Z" {...dot} />
    </>
  ),
  mail: (
    <>
      <rect x="4" y="7" width="24" height="18" rx="3" />
      <path d="m5 9 11 9 11-9" />
    </>
  ),
  instagram: (
    <>
      <rect x="5" y="5" width="22" height="22" rx="6.5" />
      <circle cx="16" cy="16" r="5" />
      <circle cx="22.4" cy="9.6" r="1.4" {...dot} />
    </>
  ),
  linkedin: (
    <>
      <rect x="5" y="5" width="22" height="22" rx="5" />
      <path d="M11 14.5V22M11 10.2v.1M15.5 22v-4.2a3 3 0 0 1 6 0V22M15.5 14.5V22" />
    </>
  ),
  x: <path d="M7 6.5 25 25.5M25 6.5 7 25.5" />,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
