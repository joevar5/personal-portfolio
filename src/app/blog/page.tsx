import type { Metadata } from "next";
import { PostList } from "@/components/blocks";
import { entries } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Posts, ideas and build notes." };

export default function Page() {
  const posts = entries("blog");
  return (
    <div className="wrap page">
      <h1 className="h2">Blog</h1>
      <p className="lead">Ideas and build notes.</p>
      {posts.length ? <PostList posts={posts} /> : <p>The first post is not out yet.</p>}
    </div>
  );
}
