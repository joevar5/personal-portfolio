import Image from "next/image";
import Link from "next/link";
import type { Entry } from "@/lib/content";
import { render } from "@/lib/markdown";
import { CopyButtons } from "./copy";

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

export function Article({ entry, back, backLabel }: { entry: Entry; back: string; backLabel: string }) {
  return (
    <article className="wrap article">
      <Link className="mono back" href={back}>← {backLabel}</Link>
      <h1 className="h2">{entry.title}</h1>
      <p className="lead">{entry.summary}</p>
      <p className="mono meta">{[entry.topic, entry.status, entry.time, entry.date].filter(Boolean).join(" / ")}</p>
      {(entry.link || entry.repo) && (
        <p className="actions">
          {entry.link && <a className="btn btn-open" href={entry.link} target="_blank" rel="noopener noreferrer">Open it</a>}
          {entry.repo && <a className="btn btn-ghost" href={entry.repo} target="_blank" rel="noopener noreferrer">Source</a>}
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
