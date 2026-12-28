import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { esc } from "./html.mjs";

// `key: value` lines between --- fences. Values are JSON where they parse, plain text otherwise.
export function frontMatter(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  const data = {};
  if (!match) return { data, body: source };
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(":");
    if (at < 1) continue;
    const value = line.slice(at + 1).trim();
    try {
      data[line.slice(0, at).trim()] = JSON.parse(value);
    } catch {
      data[line.slice(0, at).trim()] = value;
    }
  }
  return { data, body: match[2] };
}

const text = (v) => (typeof v === "string" || typeof v === "number" ? String(v) : "");

// Everything published in content/blog, content/projects or content/kits.
// Drafts (`draft: true`) are left out. Own items first, then `order`, then newest `date`.
export function entries(kind) {
  const dir = join(import.meta.dirname, "../content", kind);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({ slug: file.slice(0, -3), ...frontMatter(readFileSync(join(dir, file), "utf8")) }))
    .filter(({ data }) => data.draft !== true)
    .map(({ slug, data, body }) => ({
      kind,
      slug,
      body,
      order: Number(data.order ?? 999),
      needs: Array.isArray(data.needs) ? data.needs.map(String) : [],
      own: data.own === true,
      page: data.page !== false,
      ...Object.fromEntries(["title", "summary", "name", "what", "problem", "fix", "date", "key", "art", "topic", "time", "status", "image", "link", "repo"].map((k) => [k, text(data[k])])),
    }))
    .sort((a, b) => Number(b.own) - Number(a.own) || a.order - b.order || b.date.localeCompare(a.date));
}

// Guides, with the number on their cover: the first in the list has the highest.
export const guides = () => entries("kits").map((kit, i, all) => ({ ...kit, tag: kit.key || kit.topic, n: all.length - i }));

const day = (date, options) => date && new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC", ...options });

// Posts, then guides, as cards. A post shows its date where a guide shows its number and time.
export const library = () => [
  ...entries("blog").map((post) => ({ ...post, tag: "Post", n: day(post.date), time: day(post.date, { year: "numeric" }) })),
  ...guides(),
];

// What the library holds, in words.
export const holds = (items) => (items.some((item) => item.kind === "blog") ? "guides and posts" : "guides");

const slug = (s) => s.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

const marked = new Marked({
  renderer: {
    // Raw HTML in a content file is shown as text, never run.
    html: ({ text }) => esc(text),
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      return `<h${depth} id="${slug(inner.replace(/<[^>]+>/g, ""))}">${inner}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      return /^(https?:\/\/|\/|#|mailto:)/i.test(href) ? `<a href="${esc(href)}">${inner}</a>` : inner;
    },
    image: ({ href, text }) => (/^(https:\/\/|\/)/i.test(href) ? `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy">` : esc(text)),
  },
});

// Renders Markdown, lists its h2s in `parts` and lets wide tables scroll on their own.
export function render(markdown) {
  const parts = [];
  const seen = {};
  const body = marked
    .parse(markdown)
    .replace(/<h2 id="([^"]*)">([\s\S]*?)<\/h2>/g, (_, name, inner) => {
      // A repeated title gets a number, so its link does not land on the first one.
      const n = (seen[name] = (seen[name] ?? 0) + 1);
      const id = n > 1 ? `${name}-${n}` : name;
      parts.push({ id, title: inner.replace(/<[^>]+>/g, "") });
      return `<h2 id="${id}">${inner}</h2>`;
    })
    .replace(/<table>[\s\S]*?<\/table>/g, (table) => `<div class="kp-table" role="region" aria-label="Table" tabindex="0" style="--cols:${table.match(/<th[ >]/g)?.length ?? 2}">${table}</div>`);
  return { body, parts };
}
