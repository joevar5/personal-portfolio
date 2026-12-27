import Image from "next/image";
import Link from "next/link";
import type { Entry } from "@/lib/content";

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
