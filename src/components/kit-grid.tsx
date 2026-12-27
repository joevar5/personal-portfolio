"use client";

import Link from "next/link";
import { useState } from "react";
import type { KitCard } from "@/lib/content";
import { Cover } from "./cover";

export function KitTile({ kit }: { kit: KitCard }) {
  return (
    <Link className="kit-tile" href={`/kits/${kit.slug}`}>
      <Cover title={kit.title} tag={kit.tag} art={kit.art} n={kit.n} />
      <span className="kit-kw">{kit.tag}</span>
      <strong>{kit.title}</strong>
      <span className="kit-sum">{kit.summary}</span>
    </Link>
  );
}

export function KitGrid({ kits }: { kits: KitCard[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...new Set(kits.map((k) => k.topic).filter(Boolean))];
  const q = query.trim().toLowerCase();
  const found = kits.filter((k) => (topic === "All" || k.topic === topic) && `${k.title} ${k.summary} ${k.topic} ${k.tag}`.toLowerCase().includes(q));

  return (
    <>
      <div className="kit-tools">
        <div className="chips" role="group" aria-label="Filter by topic">
          {topics.map((t) => (
            <button type="button" key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
          ))}
        </div>
        <input className="search" type="search" aria-label="Search guides" placeholder="Search guides" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <p className="sr-only" role="status">{found.length} guides</p>
      <ul className="kit-grid">
        {found.map((kit) => <li key={kit.slug}><KitTile kit={kit} /></li>)}
      </ul>
      {!found.length && <p>No guide matches that. Try another word.</p>}
    </>
  );
}
