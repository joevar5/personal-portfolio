import type { Metadata } from "next";
import { KitGrid } from "@/components/kit-grid";
import { kitCards } from "@/lib/content";

export const metadata: Metadata = { title: "AI Builder Kit", description: "Step-by-step guides with prompts and commands to copy." };

export default function Page() {
  const kits = kitCards();
  return (
    <main className="lists">
      <div className="wrap page">
        <p className="eyebrow">Resources · {kits.length} guides</p>
        <h1 className="page-h1">AI Builder <em>Kit</em></h1>
        <p className="page-lead">Step-by-step guides with prompts and commands to copy.</p>
        <KitGrid kits={kits} />
      </div>
    </main>
  );
}
