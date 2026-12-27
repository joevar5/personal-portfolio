import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { frontMatter } from "./front-matter";

export type Kind = "blog" | "projects" | "kits";
export type Entry = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  order: number;
  date: string;
  key: string;
  art: string;
  topic: string;
  time: string;
  needs: string[];
  status: string;
  image: string;
  link: string;
  repo: string;
  own: boolean;
};

const text = (v: unknown) => (typeof v === "string" || typeof v === "number" ? String(v) : "");

// Drafts (`draft: true`) are never listed or built. Own items first, then `order`, then newest `date`.
export function entries(kind: Kind): Entry[] {
  const dir = join(process.cwd(), "content", kind);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .flatMap((file) => {
      const { data, body } = frontMatter(readFileSync(join(dir, file), "utf8"));
      if (data.draft === true) return [];
      return [{
        slug: file.slice(0, -3),
        title: text(data.title),
        summary: text(data.summary),
        body,
        order: Number(data.order ?? 999),
        date: text(data.date),
        key: text(data.key),
        art: text(data.art),
        topic: text(data.topic),
        time: text(data.time),
        needs: Array.isArray(data.needs) ? data.needs.map(String) : [],
        status: text(data.status),
        image: text(data.image),
        link: text(data.link),
        repo: text(data.repo),
        own: data.own === true,
      }];
    })
    .sort((a, b) => Number(b.own) - Number(a.own) || a.order - b.order || b.date.localeCompare(a.date));
}

// What a guide's card needs. `n` is the number on its cover: the newest guide has the highest.
export const kitCards = () =>
  entries("kits").map(({ slug, title, summary, topic, time, key, art }, i, all) => ({ slug, title, summary, topic, time, tag: key || topic, art, n: all.length - i }));
export type KitCard = ReturnType<typeof kitCards>[number];
