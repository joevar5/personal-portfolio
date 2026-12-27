import type { Metadata } from "next";
import { ProjectPanel } from "@/components/blocks";
import { entries } from "@/lib/content";

export const metadata: Metadata = { title: "Projects", description: "Things Joel has built that you can try." };

export default function Page() {
  return (
    <div className="wrap page">
      <h1 className="h2">Projects</h1>
      <p className="lead">Things you can open and try.</p>
      <ul className="grid">
        {entries("projects").map((p) => <ProjectPanel key={p.slug} project={p} />)}
      </ul>
    </div>
  );
}
