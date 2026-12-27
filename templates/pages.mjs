import { projectsIntro } from "../content/site.mjs";
import { entries, guides, render } from "./content.mjs";
import { html, pad, raw } from "./html.mjs";
import { cover, icon, kitTile, letter, page, ring } from "./layout.mjs";

const list = (inner) => html`<main class="lists">
<div class="wrap page">
${inner}
</div>
</main>`;

export const kitList = () => {
  const kits = guides();
  const topics = ["All", ...new Set(kits.map((kit) => kit.topic).filter(Boolean))];
  const lead = "Step-by-step guides with prompts and commands to copy.";
  return page({
    path: "/kits/",
    title: "AI Builder Kit",
    description: lead,
    scripts: ["kits"],
    main: list(html`<p class="eyebrow">Resources · ${kits.length} guides</p>
<h1 class="page-h1">AI Builder <em>Kit</em></h1>
<p class="page-lead">${lead}</p>
<div class="kit-tools">
<div class="chips" role="group" aria-label="Filter by topic">${topics.map((topic, i) => html`<button type="button" aria-pressed="${String(i === 0)}">${topic}</button>`)}</div>
<input class="search" type="search" aria-label="Search guides" placeholder="Search guides">
</div>
<p class="sr-only" role="status">${kits.length} guides</p>
<ul class="kit-grid">${kits.map((kit) => html`
<li data-topic="${kit.topic}">${kitTile(kit)}</li>`)}
</ul>
<p class="kit-none" hidden>No guide matches that. Try another word.</p>`),
  });
};

export const projectList = () => {
  const projects = entries("projects");
  return page({
    path: "/projects/",
    title: "Projects",
    description: "Things Joel has built that you can try.",
    main: list(html`<p class="eyebrow">Work · ${projects.length} projects</p>
<h1 class="page-h1">Things you can <em>try</em></h1>
<p class="page-lead">${projectsIntro}</p>
<ul class="shots">${projects.map((project) => html`
<li class="panel"><a href="/projects/${project.slug}/">
${project.image && html`<img src="${project.image}" alt="" width="1200" height="750">`}
<span class="mono">${project.status}</span>
<h2>${project.title}</h2>
<p>${project.summary}</p>
</a></li>`)}
</ul>`),
  });
};

export const postList = () => {
  const posts = entries("blog");
  return page({
    path: "/blog/",
    title: "Blog",
    description: "Posts, ideas and build notes.",
    main: list(html`<p class="eyebrow">Blog</p>
<h1 class="page-h1">Ideas and <em>build notes</em></h1>
${posts.length
  ? html`<ul class="posts">${posts.map((post) => html`
<li><a href="/blog/${post.slug}/"><time class="mono" datetime="${post.date}">${post.date}</time><h3>${post.title}</h3><p>${post.summary}</p></a></li>`)}
</ul>`
  : html`<p class="posts-none">The first post is not out yet.</p>`}`),
  });
};

export const notFound = () =>
  page({
    path: "/404.html",
    title: "Page not found",
    description: "This page does not exist.",
    main: list(html`<p class="eyebrow">404</p>
<h1 class="page-h1">This page is <em>not here</em></h1>
<p class="page-lead">Try the <a href="/">home page</a> or the <a href="/kits/">guides</a>.</p>`),
  });

const contents = (parts, label) => html`<aside class="kp-rail">
<span class="kp-bar" aria-hidden="true"></span>
<details class="kp-toc" open>
<summary>
<span class="kp-toc-door" aria-hidden="true"><svg viewBox="0 0 32 38"><path d="M3 35V16a13 13 0 0 1 26 0v19z"></path><path class="kp-toc-read" pathLength="1" d="M3 35V16a13 13 0 0 1 26 0v19z"></path></svg><span>1</span></span>
<span class="kp-toc-head"><span class="kp-toc-label">${label}</span><span class="kp-toc-now">${raw(parts[0].title)}</span></span>
<span class="kp-toc-n">${parts.length} parts</span>
<span class="kp-toc-chev" aria-hidden="true"></span>
</summary>
<nav aria-label="${label}">
<ol>${parts.map((part, i) => html`
<li><a href="#${raw(part.id)}"><span class="kp-toc-no">${pad(i + 1)}</span><span class="kp-toc-t">${raw(part.title)}</span></a></li>`)}
</ol>
</nav>
</details>
</aside>`;

const sections = { kits: "AI Builder Kit", projects: "Projects", blog: "Blog" };
const fact = (name, value) => html`<dl class="kp-facts"><div><dt>${name}</dt><dd>${value}</dd></div></dl>`;
const outside = (cls, href, label) => html`<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

// One guide, project or post.
export function article(kind, entry) {
  const { body, parts } = render(entry.body);
  const guide = kind === "kits";
  const kits = guide ? guides() : [];
  const related = kits
    .filter((kit) => kit.slug !== entry.slug)
    .sort((a, b) => Number(a.topic !== entry.topic) - Number(b.topic !== entry.topic) || Math.abs(a.n - entry.n) - Math.abs(b.n - entry.n))
    .slice(0, 3);
  const kicker = guide ? [entry.topic, `Guide ${entry.n}`].filter(Boolean).join(" · ") : kind === "blog" ? "Blog" : entry.status;
  const hasContents = parts.length > 2;

  return page({
    path: `/${kind}/${entry.slug}/`,
    title: entry.title,
    description: entry.summary,
    styles: ["article"],
    scripts: ["article"],
    main: html`<main class="kp">
<article>
<header class="kp-hero">
<div class="wrap kp-hero-grid">
<div class="kp-hero-copy">
<nav class="kp-crumbs" aria-label="Breadcrumb"><ol>
<li><a href="/">Home</a></li>
<li><a href="/${kind}/">${sections[kind]}</a></li>
<li aria-current="page">${(guide && entry.key) || entry.title}</li>
</ol></nav>
${kicker && html`<p class="kp-kicker"><span class="pulse" aria-hidden="true"></span>${kicker}</p>`}
<h1 class="kp-h1">${entry.title}</h1>
${entry.summary && html`<p class="kp-promise">${entry.summary}</p>`}
${guide && entry.time && fact("Takes", entry.time)}
${kind === "blog" && entry.date && fact("Published", html`<time datetime="${entry.date}">${entry.date}</time>`)}
${guide && parts.length > 0 && html`<div class="kp-start"><a class="btn btn-chalk" href="#${raw(parts[0].id)}">Start the guide ${icon("arrow", "i")}</a></div>`}
${kind === "projects" && (entry.link || entry.repo) && html`<div class="kp-start">${entry.link && outside("btn-chalk", entry.link, "Open it")}${entry.repo && outside("btn-ghost on-dark", entry.repo, "Source")}</div>`}
</div>
${guide && html`<div class="kp-door" aria-hidden="true"><span class="kp-door-arch"></span><span class="kp-door-glow"></span>${cover(entry, "kp-cover")}<span class="kp-door-floor"></span></div>`}
${kind === "projects" && entry.image && html`<img class="kp-shot" src="${entry.image}" alt="Screenshot of ${entry.title}" width="1200" height="750">`}
</div>
${entry.needs.length > 0 && html`<div class="wrap"><div class="kp-needs">
<p>You need</p>
<ul>${entry.needs.map((need) => html`<li><svg class="i" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 16.5 6 6L25 10"></path></svg>${need}</li>`)}</ul>
</div></div>`}
</header>
<div class="wrap kp-main${!hasContents && " is-solo"}">
${hasContents && contents(parts, guide ? "In this guide" : "On this page")}
<div class="kp-col">
<div class="kit-body">${raw(body)}</div>
</div>
</div>
</article>
${related.length > 0 && html`<section class="kp-related" aria-labelledby="kp-related-t">
<div class="wrap">
<div class="kp-related-head">
<div><p class="eyebrow">Related guides</p><h2 class="h2" id="kp-related-t">Keep <em>building.</em></h2></div>
<a class="btn btn-ghost" href="/kits/">See all ${kits.length} guides ${icon("arrow", "i")}</a>
</div>
<ul class="kit-grid kp-related-grid">${related.map((kit) => html`<li>${kitTile(kit)}</li>`)}</ul>
</div>
</section>`}
<section class="kp-end" aria-label="What next">
<div class="wrap kp-end-grid">
<div class="kp-cta kp-wwm">
${ring("kp-wwm-ring ring-loop")}
<p class="eyebrow on-dark">Contact</p>
<h2 class="kp-cta-t">Tell me what you are <em>building.</em></h2>
<div class="kp-cta-row"><a class="btn btn-open btn-lg" href="/#work-with-me">Say hello ${icon("arrow", "i")}</a><a class="kp-cta-link" href="/#work">See my projects</a></div>
</div>
<div class="kp-cta kp-sub">
<p class="eyebrow on-dark">Subscribe</p>
<h2 class="kp-cta-t">New guides, <em>by email.</em></h2>
<p class="kp-cta-s">New guides and build notes, sent when there is something worth reading. You can leave any time.</p>
${letter}
</div>
</div>
</section>
</main>`,
  });
}
