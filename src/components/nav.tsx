"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content";
import { Mark } from "./mark";

export function Nav() {
  const path = usePathname();
  const sheet = useRef<HTMLDialogElement>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => sheet.current?.close(), [path]);

  const links = nav.map((link) => (
    <Link key={link.href} href={link.href} aria-current={path.startsWith(link.href) ? "page" : undefined}>
      {link.label}
    </Link>
  ));

  return (
    <header className={docked ? "nav docked" : "nav"}>
      <nav aria-label="Primary">
        <Link href="/" className="nav-brand">
          <Mark />
          <span>{site.name}</span>
        </Link>
        <div className="nav-links">{links}</div>
        <button type="button" className="nav-toggle mono" onClick={() => sheet.current?.showModal()}>Menu</button>
      </nav>
      {/* showModal gives Escape to close and keeps focus inside. */}
      <dialog ref={sheet} className="sheet" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && sheet.current?.close()}>
        <div>
          {links}
          <button type="button" className="mono" onClick={() => sheet.current?.close()}>Close</button>
        </div>
      </dialog>
    </header>
  );
}
