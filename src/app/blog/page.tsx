import type { Metadata } from "next";
import { PostList } from "@/components/blocks";
import { entries } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Posts, ideas and build notes." };

export default function Page() {
  const posts = entries("blog");
  return (
    <main className="lists">
      <div className="wrap page">
        <p className="eyebrow">Blog</p>
        <h1 className="page-h1">Ideas and <em>build notes</em></h1>
        {posts.length ? <PostList posts={posts} /> : <p className="posts-none">The first post is not out yet.</p>}
      </div>
    </main>
  );
}
