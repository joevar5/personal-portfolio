// Who you are, and all the wording on the home page. Projects, posts and guides are Markdown files in this folder.

export const site = {
  name: "Joel Varghese",
  firstName: "Joel",
  role: "AI infrastructure engineer",
  headline: "I give LLMs the knowledge, tools, tests, safety and infrastructure to do real work.",
  email: "joelvar541@gmail.com",
  title: "Joel Varghese | AI infrastructure engineer",
  description: "Projects, guides and notes from Joel Varghese, an AI infrastructure engineer working on LLM serving, agents, GPUs and safety.",
  url: process.env.SITE_URL ?? "http://localhost:3000",
  photo: "/images/joel-bridge.webp",
  // Your Buttondown username. While it is empty, Subscribe opens the visitor's email app instead.
  buttondown: "joelvarghese",
  social: [
    { label: "GitHub", icon: "flow", href: "https://github.com/joevar5" },
    { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/joel-eapen" },
  ],
};

export const nav = [
  { label: "Projects", href: "/projects/" },
  { label: "Workbench", href: "/library/" },
  { label: "About", href: "/#about" },
];

const dojo = "https://infradojo.joel-varghese.top/";

// The blue section with the pass. `skills` is on the back of the pass.
export const about = {
  does: "I build the systems AI runs on: search, agents, GPU serving, testing and safety.",
  helps: "Your AI gives better answers, stays up when it gets busy, and costs less to run.",
  facts: [
    { title: "Engineer at IBM" },
    { title: "Claude Certified Architect", body: "Professional level, by Anthropic" },
    { title: "Creator of InfraDojo", body: "A free place to learn AI infrastructure" },
    { title: "2 research papers", body: "On LLM responses and medical images" },
  ],
  skills: [
    ["AI in production", "LLM serving, vLLM, FastAPI, monitoring"],
    ["Cloud and MLOps", "AWS, Docker, Kubernetes, Terraform, CI/CD"],
    ["AI agents and RAG", "LangGraph, MCP, vector search, text-to-SQL"],
    ["Lower GPU costs", "Autoscaling, quantization, capacity planning"],
    ["Safe, tested AI", "LLM evaluation, guardrails, AI security"],
  ],
};

// The main projects. The first three show on the home page, and all of them on the Projects page. `scene` is the moving picture in js/projects.js and the colours in css/site.css.
export const projects = [
  {
    scene: "gradic", name: "Gradic", kind: "Enterprise AI data platform",
    hook: "Ask your company's data anything.",
    problem: "Teams wait days for answers that already sit in their own database.",
    did: "Designed the search, the safe SQL path, the gateway and the model router, then built it as a 12-level playable system.",
    skills: ["RAG", "Text-to-SQL", "LoRA fine-tuning", "Hybrid search", "LLM gateway", "Model routing", "LLM evaluation", "vLLM", "Redis"],
    link: `${dojo}#infra/p2/projects/project-108-gradic/arena`,
    how: [
      ["Find the tables", "Keyword and vector search look through 2,400 tables, then a reranker keeps the best matches."],
      ["Check the team", "Each team has its own key, limits and bill behind one gateway."],
      ["Write safe SQL", "A fine-tuned model writes the query. It can read data but never change it."],
      ["Pick the model", "A router sends each question to the cheapest model that can answer it well."],
      ["Guard every change", "No new model, prompt or index ships unless its accuracy holds."],
    ],
  },
  {
    scene: "swarm", name: "SwarmOps", kind: "Agent orchestration system",
    hook: "Agents that know when to ask a human.",
    problem: "One agent in a demo is easy. A team of them needs rules, memory and limits.",
    did: "Designed a supervisor that hands each ticket to the right agent and stops for a person before any refund over $200.",
    skills: ["Multi-agent systems", "LangGraph", "Agent orchestration", "Human in the loop", "Agent memory", "Redis", "Celery", "PostgreSQL", "ChromaDB"],
    link: `${dojo}#atlas/agents/project-arena/agent-orchestration-arena`,
    how: [
      ["Supervise", "A LangGraph supervisor receives every ticket and always takes back control."],
      ["Delegate", "Each ticket goes to the worker agent that can finish it."],
      ["Queue the tools", "Slow tools run on Redis and Celery, so one stuck tool can't stop the rest."],
      ["Remember", "PostgreSQL and ChromaDB each hold the facts they are best at finding again."],
      ["Ask a human", "Risky actions, such as refunds over $200, wait for approval and then continue."],
    ],
  },
  {
    scene: "million", name: "Millionfold", kind: "Inference for a million users",
    hook: "One million users a day. One 70B model.",
    problem: "A chat service must stay fast at peak without paying for peak all day.",
    did: "Sized and priced the whole service, from the first request to the daily bill.",
    skills: ["LLM inference", "Capacity planning", "NVIDIA H100", "FP8 quantization", "Tensor parallelism", "Distributed inference", "Cost optimization", "SLOs"],
    link: `${dojo}#infra/p3/projects/project-204-million-user-inference/arena`,
    how: [
      ["Read the brief", "Turn one million daily users into requests per second at peak."],
      ["Choose the hardware", "A 70B model in FP8 format, split across two H100 GPUs."],
      ["Design the path", "Requests pass through a gateway to two separate pools of models."],
      ["Size it", "124 GPUs at peak and 47 on average, with a price for each day."],
      ["Cut the cost", "Lower the cost of each token, and check that quality holds."],
    ],
  },
  {
    scene: "flex", name: "FlexFleet", kind: "GPU cluster and autoscaling",
    hook: "Pay for GPUs only when people need them.",
    problem: "GPUs sit idle at night, but the bill keeps running.",
    did: "Designed the cluster and the scaling rules that follow the queue, then made it playable.",
    skills: ["Kubernetes", "GPU autoscaling", "vLLM", "KEDA", "Terraform", "Prometheus", "Spot instances", "Cost optimization"],
    link: `${dojo}#infra/p2/projects/project-105-gpu-cluster-autoscaling/arena`,
    how: [
      ["Create the GPUs", "Terraform creates GPU nodes that fit the model and the budget."],
      ["Deploy the model", "vLLM takes traffic only when it has loaded and is ready."],
      ["Watch the queue", "Waiting requests show when users are being held up. CPU use does not."],
      ["Scale", "KEDA adds or removes copies of the model as the queue changes."],
      ["Survive spot", "Cheaper spot GPUs can disappear, so the service keeps running when they do."],
    ],
  },
  {
    scene: "token", name: "TokenForge", kind: "LLM serving engine",
    hook: "See what happens inside a model server.",
    problem: "Most teams use a serving engine as a black box, until it slows down.",
    did: "Designed an engine for an 8B model on one GPU: memory blocks, scheduling, streaming and overload.",
    skills: ["LLM serving", "KV cache", "PagedAttention", "Continuous batching", "Chunked prefill", "Token streaming", "Admission control", "GPU memory"],
    link: `${dojo}#infra/p3/projects/project-203-llm-serving-engine/arena`,
    how: [
      ["Check the limits", "Work out what the GPU can do before setting any target."],
      ["Manage memory", "The KV cache is split into blocks that are always given back."],
      ["Schedule", "New prompts and running answers share each step, so neither has to stop."],
      ["Stream", "Every token is sent as soon as it is made, and work stops if the reader leaves."],
      ["Handle overload", "Extra requests are refused early, so accepted ones stay fast."],
    ],
  },
  {
    scene: "runwell", name: "Runwell", kind: "Production ML platform",
    hook: "Break the release. Watch it recover.",
    problem: "A model that works today can fail with tomorrow's release.",
    did: "Designed the release path, security, backups and monitoring as one platform.",
    skills: ["MLOps", "CI/CD", "Kubernetes", "Terraform", "Canary releases", "Model registry", "Prometheus", "Grafana", "Disaster recovery"],
    link: `${dojo}#infra/p1/projects/project-05-production-ml-capstone/arena`,
    code: "https://github.com/joevar5/ML-Nexus-Resource-Hub/tree/main/AI%20Infrastructure%20Engineer/Phase%201%20-%20Core%20AI%20Infrastructure%20%26%20Foundations/projects/project-05-production-ml-capstone",
    how: [
      ["Join the parts", "The API, model registry, training pipeline and monitoring share one way in."],
      ["Check every change", "Code is tested and scanned before it becomes a release."],
      ["Release slowly", "A canary gets a little traffic first, and rolls back if it fails."],
      ["Lock it down", "HTTPS only, closed networks by default, and no secrets in the files."],
      ["Recover", "The cluster and databases are backed up, and restores are practised."],
    ],
  },
];

// `users` is how many people use it. The number draws the row of people.
export const sideProjects = [
  {
    name: "JSON Trace", image: "/images/json-trace.jpg", link: "https://json-trace.netlify.app/", users: 50,
    body: "Raw JSON is hard on the eyes. I wanted to see the shape of the data, so I made a tool that draws it as a map you can search, zoom and edit.",
    tags: ["Developer tool", "Graph view", "Monaco editor"],
  },
  {
    name: "Timebox", image: "/images/timebox.jpg", link: "https://timebox.joel-varghese.top/", users: 30,
    body: "I wanted a day I could plan by the hour. Whatever I don't finish moves to tomorrow at midnight, so nothing gets lost.",
    tags: ["Productivity", "Hourly planner", "No account needed"],
  },
];

// The map on /projects/. `order` places the projects two in a row; a project that is not in it goes at the end.
// Each road joins two projects: from, to, the main job they share and its colour. A project without a road joins the one above it.
// The InfraDojo arcade machine on the home page. Each button is a part of the video and the second it starts at.
export const arcade = {
  video: "/images/infradojo.mp4",
  silent: "/images/infradojo-silent.mp4", // the first 22 seconds, small and without sound
  poster: "/images/infradojo-video.jpg",
  label: "InfraDojo launch video: go inside a GPU, fight a live outage, fix a broken container setup and face a mock interview",
  parts: [["See", 6], ["Play", 12], ["Build", 22], ["Prove", 28]],
  partsEnd: 40,
};

export const projectMap = {
  title: "How my projects connect",
  intro: "Each road shows the main job two projects share. Pick one to go inside.",
  groups: { dojo: "Home base", main: "AI systems", side: "Everyday tools" },
  order: ["infradojo", "swarm", "gradic", "runwell", "flex", "token", "million", "json-trace", "timebox"],
  roads: [
    ["infradojo", "swarm", "Training ground", "#ffb94d"],
    ["swarm", "gradic", "Smart routing", "#ff9a7a"],
    ["gradic", "flex", "Cost saving", "#ffb94d"],
    ["flex", "runwell", "Failure recovery", "#7ee0cc"],
    ["flex", "million", "GPU scaling", "#c3b4ff"],
    ["million", "token", "Model serving", "#8cc4ff"],
    ["token", "json-trace", "Everyday tools"],
    ["json-trace", "timebox"],
  ],
};

export const brandsIntro = {
  lead: "Work,",
  accent: "on record.",
  body: "IBM since 2023, two certifications and two research papers.",
};

// One plate each in the 3D stack. `logo` is optional: without it the first letter is shown.
export const brands = [
  { name: "IBM", group: "Work", role: "Software Engineer · 2023 to now", what: "Building LLM systems, after an AI/ML internship earlier in 2023.", color: "#0f4fe0" },
  { name: "Claude Architect", group: "Certification", role: "Anthropic", what: "Claude Certified Architect, Professional.", color: "#a3141c" },
  { name: "IBM ML Specialist", group: "Certification", role: "IBM", what: "IBM Machine Learning Specialist, Professional.", color: "#1c160a" },
  { name: "LLM responses", group: "Research paper", role: "IJARESM", what: "Personalization and customization of LLM responses.", color: "#4f40c9" },
  { name: "Cell images", group: "Research paper", role: "IJARESM", what: "White blood cell image classification with deep learning.", color: "#17553a" },
  { name: "B.Tech, CSE", group: "Study", role: "2019 to 2023", what: "APJ Abdul Kalam Technological University. Minor in VLSI and embedded systems.", color: "#f0c419" },
];

export const resourcesIntro = "Little things that help me do better work, ready for you to try.";

export const contact = {
  runs: ["a recruiter", "a founder", "an engineer", "a hiring manager", "a student"],
  wants: ["an AI infrastructure role", "a RAG system", "agent security", "LLM evaluation", "an open-source idea"],
  claim: "Claude Certified Architect and IBM engineer.",
  claimAccent: "Tell me the problem.",
  names: ["InfraDojo", "Gradic", "SwarmOps", "Millionfold"],
  steps: [
    { title: "Send a note", body: "Say what you are building or hiring for, and what is hard about it." },
    { title: "We talk", body: "A short call to understand the problem and what success looks like." },
    { title: "Start small", body: "A first working version you can try, before anything big." },
    { title: "Measure it", body: "We check it against the goal and keep what works." },
  ],
};

// The Workbench shelves, in order: what a visitor would say, the guide to start with, and the colours.
export const shelves = [
  { topic: "Getting started", say: "Start with AI", start: "early", bg: "#7fb0ee", fg: "#0b1a30" },
  { topic: "Prompting", say: "Get better answers from AI", start: "words", bg: "#0e2f56", fg: "#eceff3" },
  { topic: "Coding agents", say: "Keep my coding agent in check", start: "rules", bg: "#2c5a92", fg: "#eceff3" },
  { topic: "Design", say: "Make my site look better", start: "design", bg: "#d5623f", fg: "#0b1a30" },
  { topic: "Launch", say: "Launch my app", start: "aws", bg: "#ffb94d", fg: "#0b1a30" },
  { topic: "Local AI", say: "Run AI on my own device", start: "privatelm", bg: "#8fa6c1", fg: "#0b1a30" },
  { topic: "Cloud and servers", say: "Fix my servers and cloud", start: "pod-crash", bg: "#5cc6b0", fg: "#0b1a30" },
  { topic: "AI costs", say: "Spend less on AI", start: "token-usage", bg: "#ffe9c4", fg: "#0b1a30" },
  { topic: "Safety checks", say: "Ship without breaking things", start: "leaked-keys", bg: "#f0b7a3", fg: "#0b1a30" },
];
