import Image from "next/image";
import Link from "next/link";
import { about, freelance, record, site } from "@/content";
import type { Entry } from "@/lib/content";
import { render } from "@/lib/markdown";
import { CopyButtons } from "./copy";

export const Wipe = () => (
  <div className="wipe" aria-hidden="true">
    {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
  </div>
);

export function ProjectPanel({ project }: { project: Entry }) {
  return (
    <li className="panel">
      <Link href={`/projects/${project.slug}`}>
        {project.image && <Image src={project.image} alt="" width={1200} height={750} sizes="(min-width: 900px) 60vw, 100vw" />}
        <span className="mono">{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </Link>
    </li>
  );
}

export function PostList({ posts }: { posts: Entry[] }) {
  return (
    <ul className="posts">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <time className="mono" dateTime={post.date}>{post.date}</time>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Record({ heading: H = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="section record" aria-labelledby="record-t">
      <div className="wrap">
        <H id="record-t" className="h2" data-reveal>Record</H>
        <div className="record-body">
          <span className="record-line" aria-hidden="true" />
          <ol>
            {record.map((item) => (
              <li key={item.title} data-reveal>
                <span className="mono">{item.when}</span>
                <h3>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-t">
      <div className="wrap about">
        <div data-reveal>
          <Image src={site.photo} alt={site.name} width={600} height={600} />
        </div>
        <div data-reveal>
          <h2 id="about-t" className="h2">About</h2>
          {about.map((p) => <p key={p}>{p}</p>)}
          <p className="freelance">{freelance}</p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact field" id="contact" aria-labelledby="contact-t">
      <div className="wrap">
        <h2 id="contact-t" className="h2">Say hello</h2>
        <ul>
          {site.email.startsWith("[") ? <li><span>{site.email}</span></li> : <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          {site.links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Article({ entry, back, backLabel }: { entry: Entry; back: string; backLabel: string }) {
  return (
    <article className="wrap article">
      <Link className="mono back" href={back}>← {backLabel}</Link>
      <h1 className="h2">{entry.title}</h1>
      <p className="lead">{entry.summary}</p>
      <p className="mono meta">{[entry.topic, entry.status, entry.time, entry.date].filter(Boolean).join(" / ")}</p>
      {(entry.link || entry.repo) && (
        <p className="actions">
          {entry.link && <a className="btn" href={entry.link} target="_blank" rel="noopener noreferrer">Open it</a>}
          {entry.repo && <a className="btn ghost" href={entry.repo} target="_blank" rel="noopener noreferrer">Source</a>}
        </p>
      )}
      {entry.needs.length > 0 && (
        <div className="needs">
          <h2 className="mono">You need</h2>
          <ul>{entry.needs.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      )}
      {entry.image && <Image className="shot" src={entry.image} alt={`Screenshot of ${entry.title}`} width={1200} height={750} />}
      <div className="prose" dangerouslySetInnerHTML={{ __html: render(entry.body) }} />
      <CopyButtons key={entry.slug} />
    </article>
  );
}
