import type { Metadata } from "next";
import { About, Contact, Record } from "@/components/blocks";
import { Motion } from "@/components/motion";

export const metadata: Metadata = { title: "About", description: "Who Joel is, and the record behind it." };

export default function Page() {
  return (
    <>
      <div className="page-top"><Record heading="h1" /></div>
      <About />
      <Contact />
      <Motion />
    </>
  );
}
