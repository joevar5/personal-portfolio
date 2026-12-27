import type { Metadata } from "next";
import { ProjectPanel } from "@/components/blocks";
import { workIntro } from "@/content";
import { entries } from "@/lib/content";

export const metadata: Metadata = { title: "Projects", description: "Things Joel has built that you can try." };

export default function Page() {
  const projects = entries("projects");
  return (
    <main className="lists">
      <div className="wrap page">
        <p className="eyebrow">Work · {projects.length} projects</p>
        <h1 className="page-h1">Things you can <em>try</em></h1>
        <p className="page-lead">{workIntro}</p>
        <ul className="shots">
          {projects.map((p) => <ProjectPanel key={p.slug} project={p} />)}
        </ul>
      </div>
    </main>
  );
}
