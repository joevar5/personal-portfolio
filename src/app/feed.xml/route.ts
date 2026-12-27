import { site } from "@/content";
import { entries } from "@/lib/content";

export const dynamic = "force-static";

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = entries("blog")
    .map((p) => `<item><title>${x(p.title)}</title><link>${site.url}/blog/${p.slug}</link><guid>${site.url}/blog/${p.slug}</guid><description>${x(p.summary)}</description>${p.date ? `<pubDate>${new Date(p.date).toUTCString()}</pubDate>` : ""}</item>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${x(site.name)}</title><link>${site.url}</link><description>${x(site.description)}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
