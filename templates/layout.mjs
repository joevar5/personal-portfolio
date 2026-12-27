import { nav, site } from "../content/site.mjs";
import { covers, icons } from "./drawings.mjs";
import { html, raw } from "./html.mjs";

export const icon = (name, cls) => html`<svg${cls && html` class="${cls}"`} viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${raw(icons[name])}</svg>`;

// The logo: a lamp and three tiles that settle into a J.
export const ring = (cls = "") => html`<svg class="ring ${cls}" viewBox="0 0 64 64" aria-hidden="true">
<circle class="ring-lamp" cx="17" cy="17" r="13"></circle>${["M33 3h28v28H33z", "M33 33h28a28 28 0 0 1-28 28z", "M31 33v28a28 28 0 0 1-28-28z"].map((d, i) => html`<path class="ring-tile" style="--i:${i}" d="${d}"></path>`)}
</svg>`;

export const cover = ({ title, tag, art, n }, cls = "") => html`<span class="kit-cover kc-v${(Number(n) || title.length) % 3} ${cls}" aria-hidden="true">
<span class="kit-title">${title}</span>
<svg class="kit-art" viewBox="0 0 480 344">${raw(covers[art] ?? covers.page)}</svg>
<span class="kit-foot mono">${ring()} ${tag} ${n && html`<b>${n}</b>`}</span>
</span>`;

export const kitTile = (kit) => html`<a class="kit-tile" href="/${kit.kind}/${kit.slug}/">
${cover(kit)}
<span class="kit-kw">${kit.tag}${kit.kind === "blog" && kit.time && html` · ${kit.time}`}</span>
<strong>${kit.title}</strong>
<span class="kit-sum">${kit.summary}</span>
</a>`;

// The card with the "subscribe" form. Buttondown needs a normal form post, because its page may ask for a human check.
const subscribe = site.buttondown
  ? html`<form class="letter-fields" data-form="buttondown" action="https://buttondown.com/api/emails/embed-subscribe/${site.buttondown}" method="post" target="_blank">
<input type="hidden" name="embed" value="1">`
  : html`<form class="letter-fields" data-form="subscribe" action="mailto:${site.email}?subject=Subscribe%20me" method="post" enctype="text/plain">`;
export const letter = html`<div class="letter">
<div class="letter-top">
<p class="letter-hi">Hi. I write when I have built something worth your time.</p>
<span class="letter-stamp" aria-hidden="true">${ring()}</span>
</div>
${subscribe}
<div class="letter-to">
<label class="mono" for="s-email">To</label>
<input id="s-email" name="email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com">
</div>
<button class="btn btn-dusk" type="submit">${icon("mail", "i")} Subscribe</button>
</form>
<p class="letter-done" role="status" hidden>${site.buttondown ? "Almost done. Finish in the new tab, then confirm from the email you get." : "Your email app should have opened. Press send there and you are on the list."}</p>
</div>`;

const links = nav.map((link) => html`<a href="${link.href}">${link.label}</a>`);

const header = html`<header class="nav-shell">
<nav class="nav" aria-label="Primary">
<a href="/" class="nav-brand" aria-label="${site.name}, home">${ring("nav-ring")}<span>${site.name}</span></a>
<div class="nav-links">${links}</div>
<div class="nav-right">
<a class="btn btn-chalk btn-sm nav-sub" href="/#subscribe">Subscribe</a>
<a class="btn btn-open btn-sm" href="/#work-with-me">Say hello</a>
<details class="nav-menu">
<summary aria-label="Menu"><span></span></summary>
<div class="nav-sheet">${links}<a href="/#work-with-me">Say hello</a><a href="/#subscribe">Subscribe</a></div>
</details>
</div>
</nav>
</header>`;

const footer = html`<footer class="foot">
<div class="wrap foot-top">
<div class="foot-brand">
<a class="foot-lockup" href="/" aria-label="${site.name}, back to the top">${ring("ring-loop")}</a>
<p>AI infrastructure, projects and guides.</p>
<ul class="foot-social">
${site.social.map((link) => html`<li><a href="${link.href}" target="_blank" rel="noopener noreferrer" aria-label="${link.label}">${icon(link.icon)}</a></li>`)}
<li><a href="mailto:${site.email}" aria-label="Email ${site.email}">${icon("mail")}</a></li>
</ul>
</div>
<nav class="foot-col" aria-label="Footer">
<h2 class="mono">Site</h2>
${links}
<a href="/#work-with-me">Say hello</a>
</nav>
<div class="foot-col">
<h2 class="mono">Say hello</h2>
<a href="mailto:${site.email}">${site.email}</a>
<a href="/#work-with-me">Start a conversation</a>
<a href="/#subscribe">Subscribe</a>
</div>
</div>
<div class="foot-dawn">
<span class="foot-sky" aria-hidden="true"></span>
<span class="foot-sun" aria-hidden="true"><i></i><i></i><i></i></span>
<p class="foot-word" aria-hidden="true" style="font-size:${186 / site.name.length}vw">${site.name}</p>
</div>
<div class="foot-base">
<div class="wrap mono">
<span>© ${new Date().getFullYear()}</span>
<span class="foot-on"><i class="pulse" aria-hidden="true"></i><span data-clock>This site is up.</span></span>
<a class="foot-up" href="#top">${icon("up")} Back to top</a>
</div>
</div>
</footer>`;

// Runs before paint: "js" shows the parts that need scripts, "seen" skips the loading screen for a link to a section.
const early = raw(`<script>var c=document.documentElement.classList;c.add("js");var n=performance.getEntriesByType("navigation")[0];if(location.hash&&!(n&&n.type==="reload"))c.add("seen")</script>`);

// A whole page. `styles` and `scripts` are extra files from /css and /js.
export const page = ({ path, title, description, main, styles = [], scripts = [] }) => {
  const name = title ? `${title} | ${site.name}` : site.title;
  return `${html`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#081f3b">
<meta name="color-scheme" content="light">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}/images/share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/images/icon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" href="/feed.xml">
${["bricolage-grotesque-600", "instrument-sans", "dm-mono-400", "dm-mono-500"].map((f) => html`<link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>
`)}${["fonts", "site", ...styles].map((f) => html`<link rel="stylesheet" href="/css/${f}.css">
`)}${early}
${["site", ...scripts].map((f) => html`<script defer src="/js/${f}.js"></script>
`)}</head>
<body data-email="${site.email}" data-first-name="${site.firstName}">
${header}
${main}
${footer}
</body>
</html>
`}`;
};
