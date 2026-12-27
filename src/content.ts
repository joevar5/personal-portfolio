// Who you are. Replace every [bracketed] value. Projects, posts and guides live in /content as Markdown.

export const site = {
  name: "Joel Varghese",
  role: "AI engineer",
  employer: "Software Engineer at IBM",
  location: "India",
  headline: "I make LLMs fast, affordable and safe to share.",
  title: "Joel Varghese | AI engineer",
  description: "Projects, guides and notes from Joel Varghese, an AI engineer working on LLM apps, serving and security.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "[you@example.com]",
  cv: "", // put the file in /public, then "/joel-varghese-cv.pdf"
  photo: "/portrait.svg",
  links: [
    { label: "GitHub", href: "https://github.com/joevar5" },
    { label: "LinkedIn", href: "https://linkedin.com/in/joel-eapen" },
  ],
};

export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Kits", href: "/kits" },
  { label: "About", href: "/about" },
];

// One request, five stops. Each stop points at public work.
export const stops: { name: string; title: string; body: string; href: string; link: string }[] = [
  { name: "guard", title: "Is this safe to run?", body: "Prompt injection, guardrail bypass and data exposure are the checks I care about before a model sees anything.", href: "https://infradojo.joel-varghese.top/", link: "Lessons on InfraDojo" },
  { name: "queue", title: "Who goes first?", body: "Serving is where cost and waiting time are decided: batching, memory and what happens when requests pile up.", href: "https://infradojo.joel-varghese.top/", link: "Deep dives on InfraDojo" },
  { name: "read", title: "Give it the right context", body: "Retrieval decides what the model reads. I build RAG pipelines and agents that fetch only what helps.", href: "https://infradojo.joel-varghese.top/#atlas/agents/p1/01-what-is-an-ai-agent", link: "AI agents course" },
  { name: "write", title: "Answer well, for less", body: "Fine-tuning and smaller models. My current experiment is Text2SQL with LoRA, still in progress.", href: "https://infradojo.joel-varghese.top/#infra/p2/projects/project-102-text-to-sql-finetuning/arena", link: "The Text2SQL arena" },
  { name: "check", title: "Was it any good?", body: "Evaluation closes the loop: faithfulness, relevance and failures you can see and replay.", href: "https://infradojo.joel-varghese.top/#atlas/agents/project-arena/agent-orchestration-arena", link: "Play SwarmOps" },
];

export const toolbox = [
  { title: "LLM apps", items: ["RAG", "LangGraph", "MCP", "Vector databases", "FastAPI"] },
  { title: "Agents and evals", items: ["Multi-agent systems", "LLM evaluation", "Monitoring"] },
  { title: "Tuning and serving", items: ["PyTorch", "Hugging Face", "Fine-tuning", "Distillation"] },
  { title: "Cloud", items: ["AWS", "Docker", "Kubernetes", "CI/CD"] },
  { title: "AI security", items: ["Threat modelling", "Prompt injection", "Guardrails"] },
];

export const record: { when: string; title: string; detail: string; href?: string }[] = [
  { when: "2023 to now", title: "Software Engineer, IBM", detail: "After an AI/ML internship at IBM earlier in 2023." },
  { when: "Certification", title: "Claude Certified Architect, Professional", detail: "Anthropic." },
  { when: "Certification", title: "IBM Machine Learning Specialist, Professional", detail: "IBM." },
  { when: "IBM Tech 2026", title: "Technical Excellence Recognition", detail: "Selected to showcase AI engineering solutions in San Francisco.", href: "https://lnkd.in/p/gxnVTWFC" },
  { when: "Research paper", title: "Personalization and customization of LLM responses", detail: "Published in IJARESM.", href: "https://www.researchgate.net/publication/376960759_Personalization_and_Customization_of_LLM_Responses" },
  { when: "Research paper", title: "White blood cell image classification with deep learning", detail: "Published in IJARESM.", href: "https://www.ijaresm.com/image-classification-of-white-blood-cells-using-deep-learning-models" },
  { when: "2019 to 2023", title: "B.Tech in Computer Science", detail: "APJ Abdul Kalam Technological University. Minor in VLSI and embedded systems." },
];

export const about = [
  "I am Joel, an AI engineer in India. I work on the parts of LLM systems that decide whether they are useful: retrieval, agents, evaluation, serving and security.",
  "Outside work I build things people can try. InfraDojo teaches AI infrastructure by letting you play it, and I write guides so you can copy what worked.",
];

export const freelance = "Also freelance: websites for Melody Music Centre and FYTRO.";
