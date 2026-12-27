import type { Metadata } from "next";
import { KitGrid } from "@/components/kit-grid";
import { entries } from "@/lib/content";

export const metadata: Metadata = { title: "AI Builder Kit", description: "Step-by-step guides with prompts and commands to copy." };

export default function Page() {
  const kits = entries("kits").map(({ slug, title, summary, topic, time, needs }) => ({ slug, title, summary, topic, time, needs }));
  return (
    <div className="wrap page">
      <h1 className="h2">AI Builder Kit</h1>
      <p className="lead">Step-by-step guides with prompts and commands to copy.</p>
      <KitGrid kits={kits} />
    </div>
  );
}
