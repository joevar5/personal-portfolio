import type { IconName } from "@/components/icon";

// Who you are. Projects, posts and guides live in /content as Markdown.

export const site = {
  name: "Joel Varghese",
  firstName: "Joel",
  role: "AI engineer",
  headline: "I make LLMs fast, affordable and safe to share.",
  email: "you@example.com",
  title: "Joel Varghese | AI engineer",
  description: "Projects, guides and notes from Joel Varghese, an AI engineer working on LLM apps, serving and security.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // A cut-out photo with a transparent background looks best, about 900 x 1490 px.
  photo: "/me.svg",
  social: [
    { label: "GitHub", icon: "flow", href: "https://github.com/joevar5" },
    { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/joel-eapen" },
  ] satisfies { label: string; icon: IconName; href: string }[],
};

export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "AI Builder Kit", href: "/kits" },
  { label: "About", href: "/#about" },
];

const dojo = "https://infradojo.joel-varghese.top/";

export const doors: { icon: IconName; title: string; body: string; example: string }[] = [
  { icon: "browser", title: "RAG pipelines", body: "Retrieval that hands the model the right context, with vector search and clear sources.", example: "Lessons on retrieval and context are part of InfraDojo." },
  { icon: "flow", title: "Multi-agent systems", body: "Agents built with LangGraph, MCP and A2A, with limits, memory and a human in the loop.", example: "Play SwarmOps, a six-level agent orchestration challenge." },
  { icon: "review", title: "Evaluation and monitoring", body: "Faithfulness, relevance and success measured, so a change can be judged and not guessed.", example: "The evals track in InfraDojo's GenAI Atlas." },
  { icon: "spark", title: "Fine-tuning", body: "Training, distilling and quantising models so they fit the job and the budget.", example: "A Text2SQL LoRA experiment, still in progress." },
  { icon: "pin", title: "Serving", body: "Inference services where speed, memory and cost are decided.", example: "Follow one request through the real code behind vLLM." },
  { icon: "calendar", title: "Cloud deployment", body: "AWS, Docker, Kubernetes and CI/CD, so the model runs somewhere dependable.", example: "A guide: put your app on AWS with Claude." },
  { icon: "chat", title: "AI security", body: "Threat modelling for agents: prompt injection, guardrail bypass and data exposure.", example: "Guides and lessons on keeping agents contained." },
  { icon: "posts", title: "Web apps", body: "Small, useful tools people can open in a browser.", example: "JSON Trace and Timebox are live." },
];

export const workIntro = "Open them, try them and read how they work.";

export const brandsIntro = {
  lead: "Work,",
  accent: "on record.",
  body: "IBM since 2023, two certifications, a recognition at IBM Tech 2026 and two research papers.",
};

// One plate each in the 3D stack. `logo` is optional: without it the first letter is shown.
export const brands: { name: string; group: string; role: string; what: string; color: string; logo?: string }[] = [
  { name: "IBM", group: "Work", role: "Software Engineer · 2023 to now", what: "Building LLM systems, after an AI/ML internship earlier in 2023.", color: "#0f4fe0" },
  { name: "Claude Architect", group: "Certification", role: "Anthropic", what: "Claude Certified Architect, Professional.", color: "#a3141c" },
  { name: "IBM ML Specialist", group: "Certification", role: "IBM", what: "IBM Machine Learning Specialist, Professional.", color: "#1c160a" },
  { name: "IBM Tech 2026", group: "Recognition", role: "Technical Excellence", what: "Selected to showcase AI engineering solutions in San Francisco.", color: "#2bb38d" },
  { name: "LLM responses", group: "Research paper", role: "IJARESM", what: "Personalization and customization of LLM responses.", color: "#4f40c9" },
  { name: "Cell images", group: "Research paper", role: "IJARESM", what: "White blood cell image classification with deep learning.", color: "#17553a" },
  { name: "B.Tech, CSE", group: "Study", role: "2019 to 2023", what: "APJ Abdul Kalam Technological University. Minor in VLSI and embedded systems.", color: "#f0c419" },
];

export const orbitText = "BUILD · MEASURE · SHARE · ";

export const about = {
  stats: [
    { value: 3, unit: "live", label: "projects you can open" },
    { value: 35, unit: "guides", label: "in the AI Builder Kit" },
    { value: 2, unit: "papers", label: "published research" },
  ],
  bio: [
    "I am Joel, an AI engineer in India and a software engineer at IBM.",
    "I work on the parts of LLM systems that decide whether they are useful: retrieval, agents, evaluation, serving and security.",
    "Outside work I build things people can try, such as InfraDojo. Also freelance: websites for Melody Music Centre and FYTRO.",
  ],
  beliefs: [
    { title: "Show the proof.", body: "A claim is worth more with the command that was run and what it printed." },
    { title: "Make it playable.", body: "People learn a system faster when they can break it safely." },
    { title: "Share the recipe.", body: "If something worked, write it down so someone else can copy it." },
  ],
  facts: [
    { label: "Based in", value: "India" },
    { label: "Day job", value: "IBM" },
    { label: "Focus", value: "LLM systems" },
    { label: "Building in public", value: "@joevar5" },
  ],
};

export const resourcesIntro = "Step-by-step guides with prompts and commands to copy.";

export const contact = {
  runs: ["a recruiter", "a founder", "an engineer", "a hiring manager", "a student"],
  wants: ["an AI engineering role", "a RAG system", "agent security", "LLM evaluation", "an open-source idea"],
  claim: "Claude Certified Architect and IBM engineer.",
  claimAccent: "Tell me the problem.",
  names: ["InfraDojo", "JSON Trace", "Timebox", "Software Factory"],
  steps: [
    { title: "Send a note", body: "Say what you are building or hiring for, and what is hard about it." },
    { title: "We talk", body: "A short call to understand the problem and what success looks like." },
    { title: "Start small", body: "A first working version you can try, before anything big." },
    { title: "Measure it", body: "We check it against the goal and keep what works." },
  ],
};
