import Link from "next/link";
import { nav, site } from "@/content";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Footer">
          {nav.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          {site.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
          <a href="/feed.xml">RSS</a>
        </nav>
      </div>
    </footer>
  );
}
