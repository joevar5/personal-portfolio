import { about, brands, brandsIntro, contact, projects, resourcesIntro, sideProjects, site } from "../content/site.mjs";
import { holds, library } from "./content.mjs";
import { html, pad } from "./html.mjs";
import { cover, icon, letter, page, ring } from "./layout.mjs";

const hero = html`<header class="scene scene-hero" id="top">
<div class="stage">
<canvas class="hero-art" role="img" aria-label="A row of small robots on a workshop line. Each one is given knowledge, tools, tests, safety and infrastructure, then rolls out through a door marked Live."></canvas>
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow on-dark intro"><span class="pulse" aria-hidden="true"></span>${site.role}</p>
<h1 class="hero-title"><span class="line"><span>I get AI</span></span> <span class="line"><span>ready for</span></span> <span class="line"><span><em>work.</em></span></span></h1>
<p class="hero-lead intro">${site.headline}</p>
<div class="hero-ctas intro">
<a class="btn btn-open" href="#work">See projects ${icon("arrow", "i")}</a>
<a class="btn btn-ghost on-dark" href="#about">About me</a>
</div>
</div>
</div>
<p class="hero-hint intro" aria-hidden="true"><span class="hint-line"></span>Scroll</p>
</div>
</header>`;

const outside = (cls, href, label) => html`<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const tags = (list) => html`<ul class="tags">${list.map((tag) => html`<li>${tag}</li>`)}</ul>`;

const aboutSection = html`<section class="scene scene-about" id="about" data-enter aria-labelledby="about-t">
<div class="stage">
<div class="wrap pass-grid">
<div class="pass-hang">
<span class="pass-strap" aria-hidden="true"></span><span class="pass-clip" aria-hidden="true"></span>
<button class="pass" type="button" aria-pressed="false" aria-label="Turn the pass over to see my skills">
<span class="pass-in">
<span class="pass-side"><span class="pass-slot"></span><span class="pass-photo"><img src="${site.photo}" alt="" width="1800" height="1964"></span><span class="pass-name"><b>${site.firstName}</b>${site.role}</span></span>
<span class="pass-side pass-back"><b>What I bring to your team</b>${about.skills.map(([name, list]) => html`<span><strong>${name}</strong>${list}</span>`)}</span>
</span>
</button>
</div>
<div>
<p class="sr-only">${site.name}, smiling in front of the Golden Gate Bridge. Skills: ${about.skills.map(([name, list]) => `${name}: ${list}.`).join(" ")}</p>
<h2 class="pass-h" id="about-t">AI is easy to demo. <em>I keep it running.</em></h2>
<dl class="pass-what"><div><dt>What I do</dt><dd>${about.does}</dd></div><div><dt>Why it helps you</dt><dd>${about.helps}</dd></div></dl>
<ul class="pass-facts">${about.facts.map((fact) => html`<li><b>${fact.title}</b>${fact.body}</li>`)}</ul>
<p class="pass-tip">Tap the pass to see my skills.</p>
</div>
</div>
</div>
</section>`;

// "How it works" for each project, also used on the Projects page.
export const howPanels = (list) => html`${list.map((p) => html`<dialog class="how" id="how-${p.scene}" data-tone="${p.scene}" aria-labelledby="how-${p.scene}-t">
<form method="dialog"><button class="how-close" aria-label="Close">×</button></form>
<h2 id="how-${p.scene}-t">How ${p.name} works</h2>
<ol>${p.how.map(([title, body]) => html`<li><b>${title}</b><span>${body}</span></li>`)}</ol>
<p class="floor-btns">${outside("btn-tone", p.link, "View project")}${p.code && outside("btn-line", p.code, "See the code")}</p>
</dialog>
`)}`;

// The first three projects. The rest are on the Projects page.
const featured = projects.slice(0, 3);
const work = html`<section class="floors" id="work" aria-label="Projects">${featured.map((p) => html`
<article class="floor" data-tone="${p.scene}">
<div class="wrap floor-grid">
<div>
<p class="floor-kind">${p.kind}</p>
<h2 class="floor-name">${p.name}</h2>
<p class="floor-hook">${p.hook}</p>
<p class="floor-did"><b>The problem</b>${p.problem}</p>
<p class="floor-did"><b>What I did</b>${p.did}</p>
${tags(p.skills)}
<p class="floor-btns">${outside("btn-tone", p.link, html`View project<span class="sr-only">: ${p.name}</span>`)}<button class="btn btn-line" type="button" data-how="${p.scene}">How it works<span class="sr-only">: ${p.name}</span></button></p>
</div>
<canvas data-scene="${p.scene}" role="img" aria-label="Moving picture of ${p.name}, ${p.kind}"></canvas>
</div>
</article>`)}
</section>
<div class="floors-more" data-tone="${featured.at(-1).scene}"><a class="btn btn-tone btn-lg" href="/projects/">See all projects ${icon("arrow", "i")}</a></div>
${howPanels(featured)}`;

// One small person for each user, 25 to a row.
const crowd = (n) => html`<svg class="crowd" viewBox="0 0 500 ${Math.ceil(n / 25) * 34}" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<g transform="translate(${(i % 25) * 20 + 10} ${Math.floor(i / 25) * 34})"><circle cy="6" r="4.6"/><path d="M-7 27v-7a7 7 0 0 1 14 0v7z"/></g>`)}</svg>`;

const sides = html`<section class="sides" id="side-projects">
<div class="wrap">
<div data-rise>
<h2 class="sides-h">Small tools I made <em>for my own day.</em></h2>
<p class="sec-lead on-dark">My side projects came out of curiosity, and from wanting to get more done. I built them for myself, then other people started using them too.</p>
</div>
<div class="sides-grid">${sideProjects.map((p) => html`
<article>
<a class="sides-shot" href="${p.link}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="1200" height="750" loading="lazy"></a>
<h3>${p.name}</h3>
<p>${p.body}</p>
<p class="sides-users"><b>${p.users}+</b> people use it</p>
${crowd(p.users)}
${tags(p.tags)}
<p class="floor-btns">${outside("btn-open", p.link, `Open ${p.name}`)}</p>
</article>`)}
</div>
<a class="sides-more" href="/projects/">Read how I built these and InfraDojo ${icon("arrow", "i")}</a>
</div>
</section>`;

const logo = (brand) => (brand.logo ? html`<img src="${brand.logo}" alt="" loading="lazy">` : brand.name[0]);
// Hidden for now. To show it again, put ${record} back in home() below.
const record = html`<section class="scene scene-plates" id="brands">
<div class="stage">
<div class="wrap plates-grid">
<div class="plates-head">
<p class="eyebrow">Record</p>
<h2 class="h2">${brandsIntro.lead} <em>${brandsIntro.accent}</em></h2>
<p class="sec-lead">${brandsIntro.body}</p>
</div>
<div class="plates-rigwrap" aria-hidden="true">
<div class="plates-rig">${brands.map((brand) => html`
<div class="plate" style="--pc:${brand.color}"><span class="pf pf-top"><span class="plate-logo">${logo(brand)}</span></span><span class="pf pf-front"></span><span class="pf pf-right"></span></div>`)}
</div>
<span class="plates-shadow"></span>
</div>
<ol class="plates-list">${brands.map((brand, i) => html`
<li class="brand">
<span class="tile" style="background:${brand.color}" aria-hidden="true">${logo(brand)}</span>
<span class="mono brand-no"><b>${pad(i + 1)}</b> / ${brands.length} · ${brand.group}</span>
<h3 class="brand-name">${brand.name}</h3>
<span class="mono brand-role">${brand.role}</span>
<p class="brand-what">${brand.what}</p>
</li>`)}
</ol>
<div class="plates-pages mono" aria-hidden="true" style="--n:${brands.length}">${brands.map((_, i) => html`<span>${pad(i + 1)}</span>`)}</div>
</div>
</div>
</section>`;

const resources = (kits) => html`<section class="scene scene-kits" id="resources">
<div class="stage">
<div class="wrap kits-head">
<div>
<p class="eyebrow">Resources</p>
<h2 class="h2">Workbench. <em>What I use every day.</em></h2>
<p class="sec-lead">${resourcesIntro}</p>
</div>
<a class="btn btn-ghost btn-sm" href="/library/">See all ${kits.length} ${holds(kits)} ${icon("arrow", "i")}</a>
</div>
<div class="kits-view">
<ul class="kits-ring">
<li class="kits-count" aria-hidden="true"><span class="kits-num" data-to="${kits.length}">${kits.length}</span><span class="mono kits-label">${holds(kits)} so far</span></li>${kits.slice(0, 14).map((kit) => html`
<li class="kit"><a href="/${kit.kind}/${kit.slug}/">
${cover(kit)}
<span class="kit-cap"><span class="mono">${[kit.tag, kit.time].filter(Boolean).join(" · ")}</span><strong>${kit.title}</strong></span>
</a></li>`)}
</ul>
</div>
<p class="eyebrow kits-tag" aria-hidden="true">Workbench</p>
</div>
</section>`;

const blank = (name, label, options, late) => html`<div class="ask-line">
<label for="f-${name}">${label}</label>
<span class="blank">
<input id="f-${name}" name="${name}" type="text" required maxlength="600" autocomplete="off" placeholder="${options[0]}">
<span class="roll${late && " roll-late"}" aria-hidden="true"><span class="roll-list">${[...options, options[0]].map((option) => html`<span>${option}</span>`)}</span></span>
</span>
</div>`;

const contactSection = html`<section class="wwm" id="work-with-me">
<div class="wrap">
<div class="sec-head" data-rise>
<p class="eyebrow on-dark">Contact</p>
<h2 class="h2 on-dark">Tell me what you are <em>building.</em></h2>
</div>
<div class="ask" data-rise>
<form class="ask-form" data-form="enquiry" action="mailto:${site.email}" method="post" enctype="text/plain">
${blank("runs", "Hi, I am", contact.runs)}
${blank("wants", "I want to talk about", contact.wants, true)}
<div class="ask-end">
<div class="ask-line">
<label for="f-email">Reach me at</label>
<span class="blank"><input id="f-email" name="email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com"></span>
</div>
<button class="btn btn-open btn-lg" type="submit">Say hello ${icon("arrow", "i")}</button>
</div>
</form>
<div class="ask-form ask-done" role="status" hidden>
${ring("ask-done-ring")}
<p class="ask-done-t">Almost there.</p>
<p>Your email app should have opened with your note. Press send there. If nothing opened, write to <a href="mailto:${site.email}">${site.email}</a>.</p>
<button class="btn btn-ghost btn-sm" type="button" data-again>Write another note</button>
</div>
<div class="ask-proof">
<p class="ask-claim">${contact.claim} <mark>${contact.claimAccent}</mark></p>
<ul class="ask-names" aria-label="Some of my projects">${contact.names.map((name) => html`<li>${name}</li>`)}</ul>
</div>
</div>
<ol class="steps">${contact.steps.map((step, i) => html`
<li class="step" data-tile><span class="mono">${pad(i + 1)}</span><div><h3 class="h3 on-dark">${step.title}</h3><p>${step.body}</p></div></li>`)}
</ol>
<div class="post" id="subscribe">
<div data-rise>
<p class="eyebrow on-dark">Subscribe</p>
<h2 class="h2 on-dark">New guides, <em>by email.</em></h2>
<p class="sec-lead on-dark">New guides and build notes, sent when there is something worth reading. You can leave any time.</p>
</div>
<div class="post-box">
<div class="post-door" aria-hidden="true">${ring()}<span class="mono">Letters</span><span class="post-slot"></span></div>
<div class="post-chute">${letter}</div>
</div>
</div>
</div>
</section>`;

export const home = () =>
  page({
    path: "/",
    description: site.description,
    scripts: ["vendor/gsap.min", "vendor/ScrollTrigger.min", "draw", "robots", "scenes", "projects", "home"],
    main: html`<main>
<div class="loader" aria-hidden="true">${ring()}</div>
${hero}
${aboutSection}
${work}
${sides}
${resources(library())}
${contactSection}
</main>`,
  });
