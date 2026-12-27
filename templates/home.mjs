import { about, brands, brandsIntro, contact, doors, orbitText, resourcesIntro, site, workIntro } from "../content/site.mjs";
import { entries, guides } from "./content.mjs";
import { html, pad } from "./html.mjs";
import { cover, icon, letter, page, ring } from "./layout.mjs";
import { week } from "./week.mjs";

const hero = html`<header class="scene scene-hero" id="top">
<div class="stage">
<div class="hero-glow" aria-hidden="true"></div>
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow on-dark intro"><span class="pulse" aria-hidden="true"></span>${site.name} / ${site.role}</p>
<h1 class="hero-title"><span class="line"><span>Ship AI.</span></span> <span class="line"><span>Keep it <em>safe.</em></span></span></h1>
<p class="hero-lead intro">${site.headline} I build the retrieval, agents, evaluation and serving around the model.</p>
<div class="hero-ctas intro">
<a class="btn btn-open" href="/projects/">See projects ${icon("arrow", "i")}</a>
<a class="btn btn-ghost on-dark" href="#doors">What I build</a>
</div>
</div>
<div class="hero-ring" aria-hidden="true">${ring("ring-hero")}</div>
</div>
<p class="hero-hint intro" aria-hidden="true"><span class="hint-line"></span>Scroll</p>
</div>
</header>`;

const weekScene = html`<section class="scene scene-week" id="week" data-enter aria-label="The 168 hours of a week">
<div class="stage">
<div class="wrap week-grid">
<div class="week-copy">
<p class="eyebrow on-dark">The week, hour by hour</p>
<div class="week-steps">
<p class="week-step">A week has <b>168</b> hours.</p>
<p class="week-step">A working week covers about <b>60</b> of them.</p>
<p class="week-step">A model in production still answers in the other <b>108</b>.</p>
<p class="week-step">I build what holds up for all <b>168</b>.</p>
</div>
<p class="week-count" aria-hidden="true"><span class="week-num">168</span>/ 168 hours covered</p>
</div>
<div class="week-board" aria-hidden="true">
<div class="week-windows">${week.map((hour) => (hour.open ? html`<span class="win win-open"></span>` : html`<span class="win win-shut" data-rank="${hour.rank}"></span>`))}</div>
<div class="week-legend">
<span><i class="dot-open"></i> Someone watching</span>
<span><i class="dot-on"></i> Systems running</span>
<span class="week-days">Mon to Sun, midnight to midnight</span>
</div>
</div>
</div>
</div>
</section>`;

const doorsScene = html`<section class="scene scene-doors" id="doors" data-enter>
<div class="stage">
<div class="wrap doors-grid">
<div class="doors-head">
<p class="eyebrow">What I build</p>
<h2 class="h2">Eight doors into <em>what I build.</em></h2>
</div>
<div class="doors-ring" aria-hidden="true">
<div class="doors-ring-turn">${ring()}</div>
<div class="doors-index"><span class="doors-now">01</span>/ ${pad(doors.length)}</div>
</div>
<ol class="doors-list">${doors.map((door, i) => html`
<li class="door-panel">
<div class="door-panel-top"><span class="door-icon">${icon(door.icon)}</span><span class="mono door-no">Door ${pad(i + 1)}</span></div>
<h3 class="h3">${door.title}</h3>
<p class="door-body">${door.body}</p>
<p class="door-after"><span class="mono">Where to see it</span><span>${door.example}</span></p>
</li>`)}
</ol>
<div class="doors-ticks" aria-hidden="true">${doors.map(() => html`<span class="doors-tick"></span>`)}</div>
</div>
</div>
</section>`;

const themes = ["gold", "indigo", "cafe", "red", "purple"];
const workIcons = ["browser", "flow", "calendar", "posts", "spark"];
const work = (projects) => html`<section class="work" id="work">
<div class="wrap">
<div class="sec-head" data-rise>
<p class="eyebrow on-dark">Work</p>
<h2 class="h2 on-dark">Things you can <em>try.</em></h2>
<p class="sec-lead on-dark">${workIntro}</p>
</div>
<div class="stack">${projects.map((project, i) => html`
<article class="stack-card" data-theme="${themes[i % themes.length]}">
<div class="stack-inner">
<div class="stack-top mono"><span class="stack-icon">${icon(workIcons[i % workIcons.length])}</span><span>${project.status}</span><span class="stack-no">${pad(i + 1)} / ${pad(projects.length)}</span></div>
<h3 class="h3 stack-title">${project.title}</h3>
<p class="stack-body">${project.summary}</p>
<a class="stack-link" href="/projects/${project.slug}/">Read about it ${icon("arrow", "i")}</a>
</div>
</article>`)}
</div>
</div>
</section>`;

const logo = (brand) => (brand.logo ? html`<img src="${brand.logo}" alt="" loading="lazy">` : brand.name[0]);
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

const orbit = [...orbitText.repeat(3)];
const aboutSection = html`<section class="about" id="about">
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
<filter id="dusk-tone" color-interpolation-filters="sRGB"><feComponentTransfer>
<feFuncR type="table" tableValues="0.08 0.19 0.46 0.75 0.94"></feFuncR>
<feFuncG type="table" tableValues="0.05 0.12 0.42 0.73 0.93"></feFuncG>
<feFuncB type="table" tableValues="0.25 0.64 0.72 0.85 0.96"></feFuncB>
</feComponentTransfer></filter>
</svg>
<div class="wrap about-grid">
<div class="about-scene" data-rise>
<div class="about-space">
<span class="about-frame" aria-hidden="true"></span><span class="about-frame" aria-hidden="true"></span><span class="about-frame" aria-hidden="true"></span>
<div class="about-arch" aria-hidden="true"><span class="about-rays"></span><span class="about-lamp"></span></div>
<div class="about-figure" style="--photo:url(${site.photo})">
<img src="${site.photo}" alt="${site.name}" width="452" height="745" loading="lazy">
<span class="about-dots" aria-hidden="true"></span>
</div>
<div class="about-orbit" aria-hidden="true">${orbit.map((letter, i) => html`<span style="--a:${i / orbit.length}">${letter}</span>`)}</div>
<span class="about-spill" aria-hidden="true"></span>
</div>
<p class="mono about-cap"><i class="pulse" aria-hidden="true"></i> ${site.name}</p>
</div>
<div>
<p class="eyebrow on-dark" data-rise>About</p>
<h2 class="h2 on-dark" data-rise>I build it, then I <em>test it.</em></h2>
<ul class="about-stats">${about.stats.map((stat) => html`
<li data-tile><span class="about-stat-n"><b data-to="${stat.value}">${stat.value}</b> <i class="mono">${stat.unit}</i></span><span>${stat.label}</span></li>`)}
</ul>
<div class="about-bio">${about.bio.map((paragraph) => html`<p>${paragraph.split(" ").map((word) => html`<span>${word} </span>`)}</p>`)}</div>
<ul class="about-beliefs">${about.beliefs.map((belief) => html`<li data-rise><b>${belief.title}</b><span>${belief.body}</span></li>`)}</ul>
<dl class="about-facts" data-rise>${about.facts.map((fact) => html`<div><dt class="mono">${fact.label}</dt><dd>${fact.value}</dd></div>`)}</dl>
</div>
</div>
</section>`;

const resources = (kits) => html`<section class="scene scene-kits" id="resources">
<div class="stage">
<div class="wrap kits-head">
<div>
<p class="eyebrow">Resources</p>
<h2 class="h2">AI Builder Kit. <em>Pick one and try it.</em></h2>
<p class="sec-lead">${resourcesIntro}</p>
</div>
<a class="btn btn-ghost btn-sm" href="/kits/">See all ${kits.length} guides ${icon("arrow", "i")}</a>
</div>
<div class="kits-view">
<ul class="kits-ring">
<li class="kits-count" aria-hidden="true"><span class="kits-num" data-to="${kits.length}">${kits.length}</span><span class="mono kits-label">guides so far</span></li>${kits.slice(0, 14).map((kit) => html`
<li class="kit"><a href="/kits/${kit.slug}/">
${cover(kit)}
<span class="kit-cap"><span class="mono">${kit.tag} · ${kit.time}</span><strong>${kit.title}</strong></span>
</a></li>`)}
</ul>
</div>
<p class="eyebrow kits-tag" aria-hidden="true">AI Builder Kit</p>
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
<form class="ask-form" data-form="enquiry">
${blank("runs", `Hi ${site.firstName}, I am`, contact.runs)}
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
    scripts: ["vendor/gsap.min", "vendor/ScrollTrigger.min", "home"],
    main: html`<main>
${hero}
${weekScene}
${doorsScene}
${work(entries("projects"))}
${record}
${aboutSection}
${resources(guides())}
${contactSection}
</main>`,
  });
