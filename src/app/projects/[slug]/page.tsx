import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/blocks";
import { entries } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return entries("projects").find((e) => e.slug === slug) ?? notFound();
};

export const generateStaticParams = () => entries("projects").map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await find(params);
  return { title: entry.title, description: entry.summary };
}

export default async function Page({ params }: Props) {
  return <Article entry={await find(params)} back="/projects" backLabel="All projects" />;
}
