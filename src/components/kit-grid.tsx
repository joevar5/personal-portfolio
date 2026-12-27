"use client";

import Link from "next/link";
import { useState } from "react";

export type KitCard = { slug: string; title: string; summary: string; topic: string; time: string; needs: string[] };

export function KitGrid({ kits, limit }: { kits: KitCard[]; limit?: number }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...new Set(kits.map((k) => k.topic).filter(Boolean))];
  const q = query.trim().toLowerCase();
  const found = kits.filter((k) => (topic === "All" || k.topic === topic) && `${k.title} ${k.summary} ${k.topic}`.toLowerCase().includes(q));
  const shown = limit ? found.slice(0, limit) : found;

  return (
    <>
      <div className="chips" role="group" aria-label="Filter by topic">
        {topics.map((t) => (
          <button type="button" key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      {!limit && (
        <input className="search" type="search" aria-label="Search guides" placeholder="Search guides" value={query} onChange={(e) => setQuery(e.target.value)} />
      )}
      <p className="sr-only" role="status">{found.length} guides</p>
      <ul className="cards">
        {shown.map((kit) => (
          <li key={kit.slug}>
            <Link href={`/kits/${kit.slug}`}>
              <span className="mono card-tag">{kit.topic}</span>
              <h3>{kit.title}</h3>
              <p>{kit.summary}</p>
              <span className="mono card-more">{[kit.time, kit.needs[0]].filter(Boolean).join(" / ")}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!shown.length && <p>No guide matches that. Try another word.</p>}
    </>
  );
}
