import { projectMap, projects, resourcesIntro, shelves, sideProjects, site } from "../content/site.mjs";
import { entries, guides, holds, library, render } from "./content.mjs";
import { covers } from "./drawings.mjs";
import { howPanels } from "./home.mjs";
import { html, pad, raw } from "./html.mjs";
import { icon, letter, page, ring } from "./layout.mjs";
import scenes from "./scenes.mjs";

const list = (inner) => html`<main class="lists">
<div class="wrap page">
${inner}
</div>
</main>`;

// Topics with no shelf in content/site.mjs still get one, at the end.
const shelfOf = (topic) => shelves.find((shelf) => shelf.topic === topic) ?? { topic, say: topic || "More", bg: "#0e2f56", fg: "#eceff3" };
const tone = ({ bg, fg }) => `--bg:${bg};--fg:${fg}`;
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const scene = (item, cls) => scenes[item.slug]
  ? html`<svg class="tool-pic ${cls}" viewBox="0 0 320 200" aria-hidden="true">${raw(scenes[item.slug])}</svg>`
  : html`<svg class="tool-pic is-art ${cls}" viewBox="0 0 480 344" aria-hidden="true">${raw(covers[item.art] ?? covers.page)}</svg>`;

// A card shows the problem, then what the tool does about it. Without that wording it shows its title.
export const toolCard = (item, start) => {
  const kind = item.kind === "blog" ? "post" : "guide";
  return html`<li style="${tone(shelfOf(item.topic))}">
<div class="fix"><i></i>${start && html`<b class="start">Start here</b>`}
${item.problem && html`<p class="was"><span class="sr-only">Problem: </span><span>${item.problem}</span></p>`}
<p class="now">${item.problem && html`<span class="sr-only">With this: </span>`}${item.fix || item.title}</p>
${scene(item)}</div>
<h3>${item.name || item.title}</h3>
<p>${item.what || item.summary}</p>
<a href="/${item.kind}/${item.slug}/" aria-label="Open the ${kind}: ${item.title}">Open the ${kind} ${icon("arrow", "i")}</a><span class="t">${item.time}</span>
</li>`;
};

export const libraryList = () => {
  const items = library();
  const topics = new Set([...shelves.map((shelf) => shelf.topic), ...items.map((item) => item.topic)]);
  const rows = [...topics]
    .map((topic) => {
      const shelf = shelfOf(topic);
      const all = items.filter((item) => item.topic === topic).sort((a, b) => Number(b.slug === shelf.start) - Number(a.slug === shelf.start));
      return { ...shelf, all, id: `shelf-${shelf.say.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, count: plural(all.length, all.some((item) => item.kind === "blog") ? "item" : "guide") };
    })
    .filter((shelf) => shelf.all.length > 0);
  return page({
    path: "/library/",
    title: "Workbench",
    description: resourcesIntro,
    styles: ["library"],
    scripts: ["library"],
    main: list(html`<div class="bench-top">
<h1 class="page-h1">Workbench. <em>What do you want help with?</em></h1>
<input class="search" type="search" aria-label="Search the workbench" placeholder="Search ${items.length} ${holds(items)}">
</div>
<p class="sr-only" role="status"></p>
<nav class="topics" aria-label="Topics">${rows.map((shelf) => html`
<a href="#${shelf.id}" style="${tone(shelf)}"><b>${shelf.say}</b><span>${shelf.topic}</span><span>${shelf.count}</span></a>`)}
</nav>
${rows.map((shelf) => html`<section class="shelf${shelf.all.length === 1 && " is-one"}" id="${shelf.id}" aria-labelledby="${shelf.id}-t">
<header><div><h2 id="${shelf.id}-t">${shelf.say}</h2><p>${shelf.topic && `${shelf.topic}, `}${shelf.count}</p></div>
<div class="nudge" hidden><button type="button" aria-label="Back along the shelf">←</button><button type="button" aria-label="Further along the shelf">→</button></div></header>
<ul class="fixes">${shelf.all.map((item) => toolCard(item, item.slug === shelf.start))}</ul>
</section>
`)}
<p class="bench-none" hidden>Nothing matches that. Try another word.</p>`),
  });
};

// The map. The details are a plain list that works without scripts; js/map.js builds the map from it.
export const projectList = () => {
  const place = ({ id }) => (projectMap.order.indexOf(id) + 1 || Infinity);
  const main = projects.map((p) => ({ ...p, id: p.scene, tone: p.scene }));
  const side = entries("projects").map((p) => {
    const known = sideProjects.find((s) => s.name === p.title);
    return { ...p, id: p.slug, tone: p.slug === "infradojo" ? "dojo" : "side", name: p.title, users: known?.users, text: known?.body ?? p.summary };
  });
  const all = [...main, ...side].sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b)));
  const group = (title, test) => html`<h2>${title}</h2><ul>${all.map((p, i) => test(p) && html`<li><button type="button" data-i="${i}"><i data-tone="${p.tone}"></i>${p.name}</button></li>`)}</ul>`;
  const also = (name) => html`<span class="sr-only">: ${name}</span>`;
  return page({
    path: "/projects/",
    title: "Projects",
    description: "Things Joel has built that you can try.",
    styles: ["map"],
    scripts: ["draw", "scenes", "map"],
    main: html`<main>
<section class="map" aria-label="Projects" data-roads="${JSON.stringify(projectMap.roads)}">
<div class="map-title"><h1>${projectMap.title}</h1><p>${projectMap.intro}</p></div>
${all.map((p) => html`<button class="spot" type="button" data-id="${p.id}" data-tone="${p.tone}" data-image="${p.image ?? ""}" aria-label="${p.name}"></button>
`)}<div class="stage">
<canvas aria-hidden="true"></canvas>
<nav class="side" id="side" aria-label="All projects">
${group(projectMap.groups.dojo, (p) => p.tone === "dojo")}
${group(projectMap.groups.main, (p) => !p.slug)}
${group(projectMap.groups.side, (p) => p.tone === "side")}
<svg class="rider" viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="12" width="28" height="24" rx="9" fill="#eceff3" stroke="#0b1a30" stroke-width="2"></rect><rect x="10" y="18" width="20" height="12" rx="6" fill="#0b1a30"></rect><circle cx="16" cy="24" r="2" fill="#ffb94d"></circle><circle cx="24" cy="24" r="2" fill="#ffb94d"></circle><path d="M8 15a12 12 0 0 1 24 0h3v3H5v-3z" fill="#ffb94d" stroke="#0b1a30" stroke-width="2" stroke-linejoin="round"></path></svg>
</nav>
<button class="side-open" type="button" aria-controls="side" aria-expanded="false">All projects</button>
<div class="info" aria-live="polite"></div>
<div class="bar"><button class="round prev" type="button" aria-label="Previous project">←</button><button class="close" type="button">Back to the map</button><button class="round next" type="button" aria-label="Next project">→</button></div>
</div>
<ul class="map-list">${all.map((p) => html`
<li data-tone="${p.tone}">${p.slug
    ? html`<p class="k">${projectMap.groups[p.tone]}</p>
<h2>${p.name}</h2>
${p.users && html`<p class="h">${p.users}+ people use it</p>`}
<p class="d">${p.text}</p>
<p class="floor-btns">${p.link && outside("btn-tone", p.link, `Open ${p.name}`)}${p.page && html`<a class="btn btn-line" href="/projects/${p.slug}/">Read more${also(p.name)}</a>`}</p>`
    : html`<p class="k">${p.kind}</p>
<h2>${p.name}</h2>
<p class="h">${p.hook}</p>
<p class="d">${p.did}</p>
<p class="floor-btns">${outside("btn-tone", p.link, html`View project${also(p.name)}`)}<button class="btn btn-line" type="button" data-how="${p.scene}">How it works${also(p.name)}</button></p>`}
</li>`)}
</ul>
</section>
${howPanels(projects)}</main>`,
  });
};

// Sends visitors of an old address to the new one.
export const moved = (to) => `${html`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${to}">
<title>This page has moved</title>
<link rel="canonical" href="${site.url}${to}">
</head>
<body><p>This page has moved. <a href="${to}">Go to the new page</a>.</p></body>
</html>
`}`;

export const notFound = () =>
  page({
    path: "/404.html",
    title: "Page not found",
    description: "This page does not exist.",
    main: list(html`<p class="eyebrow">404</p>
<h1 class="page-h1">This page is <em>not here</em></h1>
<p class="page-lead">Try the <a href="/">home page</a> or the <a href="/library/">library</a>.</p>`),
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

const fact = (name, value) => html`<dl class="kp-facts"><div><dt>${name}</dt><dd>${value}</dd></div></dl>`;
const outside = (cls, href, label) => html`<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

const closing = html`<section class="kp-end" aria-label="What next">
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
</section>`;

// One project or post.
export function article(kind, entry) {
  const { body, parts } = render(entry.body);
  const [listHref, listName] = kind === "projects" ? ["/projects/", "Projects"] : ["/library/", "Workbench"];
  const kicker = kind === "blog" ? "Post" : entry.status;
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
<li><a href="${listHref}">${listName}</a></li>
<li aria-current="page">${entry.title}</li>
</ol></nav>
${kicker && html`<p class="kp-kicker"><span class="pulse" aria-hidden="true"></span>${kicker}</p>`}
<h1 class="kp-h1">${entry.title}</h1>
${entry.summary && html`<p class="kp-promise">${entry.summary}</p>`}
${kind === "blog" && entry.date && fact("Published", html`<time datetime="${entry.date}">${entry.date}</time>`)}
${kind === "projects" && (entry.link || entry.repo) && html`<div class="kp-start">${entry.link && outside("btn-chalk", entry.link, "Open it")}${entry.repo && outside("btn-ghost on-dark", entry.repo, "Source")}</div>`}
</div>
${kind === "projects" && entry.image && html`<img class="kp-shot" src="${entry.image}" alt="Screenshot of ${entry.title}" width="1200" height="750">`}
</div>
${entry.needs.length > 0 && html`<div class="wrap"><div class="kp-needs">
<p>You need</p>
<ul>${entry.needs.map((need) => html`<li><svg class="i" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 16.5 6 6L25 10"></path></svg>${need}</li>`)}</ul>
</div></div>`}
</header>
<div class="wrap kp-main${!hasContents && " is-solo"}">
${hasContents && contents(parts, "On this page")}
<div class="kp-col">
<div class="kit-body">${raw(body)}</div>
</div>
</div>
</article>
${closing}
</main>`,
  });
}

// One guide. The whole guide is on the page; js/steps.js shows it one part at a time.
export function guidePage(guide) {
  const { body, parts } = render(guide.body);
  const bits = body.split(/(?=<h2 id=")/);
  // Text before the first heading belongs on the cover.
  const intro = bits.length > parts.length ? bits.shift() : "";
  const near = guides()
    .filter((kit) => kit.slug !== guide.slug)
    .sort((a, b) => Number(a.topic !== guide.topic) - Number(b.topic !== guide.topic) || Math.abs(a.n - guide.n) - Math.abs(b.n - guide.n))
    .slice(0, 3);
  const id = (i) => (i < 0 ? "start" : parts[i].id);
  const steps = (i) => html`<nav class="st-nav" aria-label="Parts">
${i >= 0 && html`<a class="btn btn-ghost" href="#${raw(id(i - 1))}">Back</a>`}
${parts[i + 1]
    ? html`<a class="btn btn-open" href="#${raw(id(i + 1))}"><span>${i < 0 ? "Start the guide" : html`Next: ${raw(parts[i + 1].title)}`}</span>${icon("arrow", "i")}</a>`
    : html`<a class="btn btn-open" href="/library/"><span>${i < 0 ? "All guides" : "Done. Find another"}</span>${icon("arrow", "i")}</a>`}
</nav>`;

  return page({
    path: `/kits/${guide.slug}/`,
    title: guide.title,
    description: guide.summary,
    styles: ["article", "library"],
    scripts: ["article", "steps"],
    main: html`<main class="kp">
<div class="wrap st-grid">
<div class="st-side">
<a class="st-home" href="/library/">All guides</a>
<a class="st-name" href="#start">${guide.name || guide.title}</a>
<nav aria-label="In this guide"><ol>${parts.map((part, i) => html`
<li><a href="#${raw(part.id)}"><i>${i + 1}</i><span>${raw(part.title)}</span></a></li>`)}
</ol></nav>
</div>
<article class="st-main">
<section class="st-part st-cover" id="start" style="${tone(shelfOf(guide.topic))}">
${scene(guide)}
<h1>${guide.title}</h1>
<p class="st-sum">${guide.summary}</p>
<dl class="st-facts">${guide.time && html`<div><dt>Time</dt><dd>${guide.time}</dd></div>`}${guide.needs.length > 0 && html`<div><dt>You need</dt>${guide.needs.map((need) => html`<dd>${need}</dd>`)}</div>`}</dl>
${intro && html`<div class="kit-body">${raw(intro)}</div>`}
${steps(-1)}
</section>
${parts.map((_, i) => html`<section class="st-part">
<div class="st-at"><p>Part ${i + 1} of ${parts.length}</p><span class="st-bar"><i style="width:${Math.round(((i + 1) / parts.length) * 100)}%"></i></span></div>
<div class="kit-body">${raw(bits[i])}</div>
${steps(i)}
</section>
`)}
</article>
</div>
${near.length > 0 && html`<section class="kp-related" aria-labelledby="kp-related-t">
<div class="wrap">
<div class="kp-related-head">
<div><p class="eyebrow">Related guides</p><h2 class="h2" id="kp-related-t">Keep <em>building.</em></h2></div>
<a class="btn btn-ghost" href="/library/">Open the Workbench ${icon("arrow", "i")}</a>
</div>
<ul class="fixes">${near.map((kit) => toolCard(kit))}</ul>
</div>
</section>`}
${closing}
</main>`,
  });
}
