import Image from "next/image";
import Link from "next/link";
import { site } from "@/content";
import { kitCards, type Entry, type Kind } from "@/lib/content";
import { render } from "@/lib/markdown";
import "@/app/article.css";
import { CopyButtons } from "./copy";
import { Cover } from "./cover";
import { SubscribeForm } from "./forms";
import { Icon } from "./icon";
import { KitTile } from "./kit-grid";
import { Ring } from "./ring";
import { Toc, type Part } from "./toc";

const sections = { kits: "AI Builder Kit", projects: "Projects", blog: "Blog" };

// Renders the Markdown, lists its h2s and lets wide tables scroll on their own.
function prepare(markdown: string) {
  const parts: Part[] = [];
  const seen: Record<string, number> = {};
  const html = render(markdown)
    .replace(/<h2 id="([^"]*)">([\s\S]*?)<\/h2>/g, (_, slug: string, inner: string) => {
      // A repeated title gets a number, so its link does not land on the first one.
      const n = (seen[slug] = (seen[slug] ?? 0) + 1);
      const id = n > 1 ? `${slug}-${n}` : slug;
      parts.push({ id, title: inner.replace(/<[^>]+>/g, "") });
      return `<h2 id="${id}">${inner}</h2>`;
    })
    .replace(/<table>[\s\S]*?<\/table>/g, (table) => `<div class="kp-table" role="region" aria-label="Table" tabindex="0" style="--cols:${table.match(/<th[ >]/g)?.length ?? 2}">${table}</div>`);
  return { html, parts };
}

export function Article({ entry, kind }: { entry: Entry; kind: Kind }) {
  const { html, parts } = prepare(entry.body);
  const cards = kind === "kits" ? kitCards() : [];
  const card = cards.find((c) => c.slug === entry.slug);
  const related = card
    ? cards
        .filter((c) => c !== card)
        .sort((a, b) => Number(a.topic !== card.topic) - Number(b.topic !== card.topic) || Math.abs(a.n - card.n) - Math.abs(b.n - card.n))
        .slice(0, 3)
    : [];
  const kicker = card ? [entry.topic, `Guide ${card.n}`].filter(Boolean).join(" · ") : kind === "blog" ? "Blog" : entry.status;
  const hasToc = parts.length > 2;

  return (
    <main className="kp" key={entry.slug}>
      <article>
        <header className="kp-hero">
          <div className="wrap kp-hero-grid">
            <div className="kp-hero-copy">
              <nav className="kp-crumbs" aria-label="Breadcrumb">
                <ol>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href={`/${kind}`}>{sections[kind]}</Link></li>
                  <li aria-current="page">{(card && entry.key) || entry.title}</li>
                </ol>
              </nav>
              {kicker && <p className="kp-kicker"><span className="pulse" aria-hidden="true" />{kicker}</p>}
              <h1 className="kp-h1">{entry.title}</h1>
              {entry.summary && <p className="kp-promise">{entry.summary}</p>}
              {card && entry.time && (
                <dl className="kp-facts">
                  <div><dt>Takes</dt><dd>{entry.time}</dd></div>
                </dl>
              )}
              {kind === "blog" && entry.date && (
                <dl className="kp-facts">
                  <div><dt>Published</dt><dd><time dateTime={entry.date}>{entry.date}</time></dd></div>
                </dl>
              )}
              {card && parts.length > 0 && (
                <div className="kp-start">
                  <a className="btn btn-chalk" href={`#${parts[0].id}`}>Start the guide <Icon name="arrow" className="i" /></a>
                </div>
              )}
              {kind === "projects" && (entry.link || entry.repo) && (
                <div className="kp-start">
                  {entry.link && <a className="btn btn-chalk" href={entry.link} target="_blank" rel="noopener noreferrer">Open it</a>}
                  {entry.repo && <a className="btn btn-ghost on-dark" href={entry.repo} target="_blank" rel="noopener noreferrer">Source</a>}
                </div>
              )}
            </div>
            {card && (
              <div className="kp-door" aria-hidden="true">
                <span className="kp-door-arch" />
                <span className="kp-door-glow" />
                <Cover className="kp-cover" title={card.title} tag={card.tag} art={card.art} n={card.n} />
                <span className="kp-door-floor" />
              </div>
            )}
            {kind === "projects" && entry.image && (
              <Image className="kp-shot" src={entry.image} alt={`Screenshot of ${entry.title}`} width={1200} height={750} sizes="(min-width: 900px) 500px, 100vw" loading="eager" />
            )}
          </div>
          {entry.needs.length > 0 && (
            <div className="wrap">
              <div className="kp-needs">
                <p>You need</p>
                <ul>
                  {entry.needs.map((need) => (
                    <li key={need}>
                      <svg className="i" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 16.5 6 6L25 10" /></svg>
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </header>
        <div className={hasToc ? "wrap kp-main" : "wrap kp-main is-solo"}>
          {hasToc && <Toc parts={parts} label={kind === "kits" ? "In this guide" : "On this page"} />}
          <div className="kp-col">
            <div className="kit-body" dangerouslySetInnerHTML={{ __html: html }} />
            <CopyButtons />
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="kp-related" aria-labelledby="kp-related-t">
          <div className="wrap">
            <div className="kp-related-head">
              <div>
                <p className="eyebrow">Related guides</p>
                <h2 className="h2" id="kp-related-t">Keep <em>building.</em></h2>
              </div>
              <Link className="btn btn-ghost" href="/kits">See all {cards.length} guides <Icon name="arrow" className="i" /></Link>
            </div>
            <ul className="kit-grid kp-related-grid">
              {related.map((kit) => <li key={kit.slug}><KitTile kit={kit} /></li>)}
            </ul>
          </div>
        </section>
      )}
      <section className="kp-end" aria-label="What next">
        <div className="wrap kp-end-grid">
          <div className="kp-cta kp-wwm">
            <Ring className="kp-wwm-ring ring-loop" />
            <p className="eyebrow on-dark">Contact</p>
            <h2 className="kp-cta-t">Tell me what you are <em>building.</em></h2>
            <div className="kp-cta-row">
              <Link className="btn btn-open btn-lg" href="/#work-with-me">Say hello <Icon name="arrow" className="i" /></Link>
              <Link className="kp-cta-link" href="/#doors">What I build</Link>
            </div>
          </div>
          <div className="kp-cta kp-sub">
            <p className="eyebrow on-dark">Subscribe</p>
            <h2 className="kp-cta-t">New guides, <em>by email.</em></h2>
            <p className="kp-cta-s">New guides and build notes, sent when there is something worth reading. You can leave any time.</p>
            <div className="letter">
              <div className="letter-top">
                <p><span className="mono">From</span><b>{site.name}</b></p>
                <span className="letter-stamp" aria-hidden="true"><Ring /></span>
              </div>
              <p className="letter-hi">Hi. I write when I have built something worth your time.</p>
              <SubscribeForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
