import type { CSSProperties } from "react";
import {
  about, brands, brandsIntro, contact, nav, orbitText, resourcesIntro, site, workIntro,
} from "@/content";
import { entries } from "@/lib/content";
import { Clock } from "./clock";
import { EnquiryForm, SubscribeForm } from "./forms";
import { Icon } from "./icon";
import { pad } from "./opening";
import { Ring } from "./ring";

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

export function Work() {
  const themes = ["gold", "indigo", "cafe", "red", "purple"];
  const icons = ["browser", "flow", "calendar", "posts", "spark"] as const;
  const work = entries("projects").map((p, i) => ({ ...p, theme: themes[i % themes.length], icon: icons[i % icons.length] }));
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="sec-head" data-rise>
          <p className="eyebrow on-dark">Work</p>
          <h2 className="h2 on-dark">Things you can <em>try.</em></h2>
          <p className="sec-lead on-dark">{workIntro}</p>
        </div>
        <div className="stack">
          {work.map((project, i) => (
            <article className="stack-card" data-theme={project.theme} key={project.slug}>
              <div className="stack-inner">
                <div className="stack-top mono">
                  <span className="stack-icon"><Icon name={project.icon} /></span>
                  <span>{project.status}</span>
                  <span className="stack-no">{pad(i + 1)} / {pad(work.length)}</span>
                </div>
                <h3 className="h3 stack-title">{project.title}</h3>
                <p className="stack-body">{project.summary}</p>
                <a className="stack-link" href={`/projects/${project.slug}`}>
                  Read about it <Icon name="arrow" className="i" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  const logo = (brand: (typeof brands)[number]) =>
    brand.logo ? <img src={brand.logo} alt="" loading="lazy" /> : brand.name.replace("[", "")[0];
  return (
    <section className="scene scene-plates" id="brands">
      <div className="stage">
        <div className="wrap plates-grid">
          <div className="plates-head">
            <p className="eyebrow">Record</p>
            <h2 className="h2">{brandsIntro.lead} <em>{brandsIntro.accent}</em></h2>
            <p className="sec-lead">{brandsIntro.body}</p>
          </div>
          <div className="plates-rigwrap" aria-hidden="true">
            <div className="plates-rig">
              {brands.map((brand) => (
                <div className="plate" key={brand.name} style={vars({ "--pc": brand.color })}>
                  <span className="pf pf-top"><span className="plate-logo">{logo(brand)}</span></span>
                  <span className="pf pf-front" />
                  <span className="pf pf-right" />
                </div>
              ))}
            </div>
            <span className="plates-shadow" />
          </div>
          <ol className="plates-list">
            {brands.map((brand, i) => (
              <li className="brand" key={brand.name}>
                <span className="tile" style={{ background: brand.color }} aria-hidden="true">{logo(brand)}</span>
                <span className="mono brand-no"><b>{pad(i + 1)}</b> / {brands.length} · {brand.group}</span>
                <h3 className="brand-name">{brand.name}</h3>
                <span className="mono brand-role">{brand.role}</span>
                <p className="brand-what">{brand.what}</p>
              </li>
            ))}
          </ol>
          <div className="plates-pages mono" aria-hidden="true" style={vars({ "--n": brands.length })}>
            {brands.map((brand, i) => <span key={brand.name}>{pad(i + 1)}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const orbit = [...orbitText.repeat(3)];
  return (
    <section className="about" id="about">
      {/* Recolours any photo into the page's green range. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="dusk-tone" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.08 0.19 0.46 0.75 0.94" />
            <feFuncG type="table" tableValues="0.05 0.12 0.42 0.73 0.93" />
            <feFuncB type="table" tableValues="0.25 0.64 0.72 0.85 0.96" />
          </feComponentTransfer>
        </filter>
      </svg>
      <div className="wrap about-grid">
        <div className="about-scene" data-rise>
          <div className="about-space">
            <span className="about-frame" aria-hidden="true" />
            <span className="about-frame" aria-hidden="true" />
            <span className="about-frame" aria-hidden="true" />
            <div className="about-arch" aria-hidden="true">
              <span className="about-rays" />
              <span className="about-lamp" />
            </div>
            <div className="about-figure" style={vars({ "--photo": `url(${site.photo})` })}>
              <img src={site.photo} alt={site.name} width={452} height={745} loading="lazy" />
              <span className="about-dots" aria-hidden="true" />
            </div>
            <div className="about-orbit" aria-hidden="true">
              {orbit.map((letter, i) => <span key={i} style={vars({ "--a": i / orbit.length })}>{letter}</span>)}
            </div>
            <span className="about-spill" aria-hidden="true" />
          </div>
          <p className="mono about-cap"><i className="pulse" aria-hidden="true" /> {site.name}</p>
        </div>
        <div>
          <p className="eyebrow on-dark" data-rise>About</p>
          <h2 className="h2 on-dark" data-rise>I build it, then I <em>test it.</em></h2>
          <ul className="about-stats">
            {about.stats.map((stat) => (
              <li data-tile key={stat.label}>
                <span className="about-stat-n"><b data-to={stat.value}>{stat.value}</b> <i className="mono">{stat.unit}</i></span>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <div className="about-bio">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(" ").map((word, i) => <span key={i}>{word} </span>)}
              </p>
            ))}
          </div>
          <ul className="about-beliefs">
            {about.beliefs.map((belief) => (
              <li data-rise key={belief.title}><b>{belief.title}</b><span>{belief.body}</span></li>
            ))}
          </ul>
          <dl className="about-facts" data-rise>
            {about.facts.map((fact) => (
              <div key={fact.label}><dt className="mono">{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const covers = [
  <g key="page">
    <rect x="90" y="20" width="230" height="300" rx="18" />
    <path d="M130 84h150M130 130h150M130 176h96M130 244h150M130 284h70" />
    <circle cx="350" cy="182" r="12" />
  </g>,
  <g key="chart">
    <path d="M60 310h360M110 310v-80M190 310V180M270 310V130M350 310V60" />
    <path d="M90 190 190 120 270 90 370 20" />
    <circle cx="380" cy="14" r="12" />
  </g>,
  <g key="gauge">
    <path d="M80 280a160 160 0 0 1 320 0M240 280l70-90M120 200l18 14M240 150v24M360 200l-18 14" />
    <circle cx="240" cy="280" r="14" />
  </g>,
  <g key="chip">
    <rect x="140" y="80" width="200" height="200" rx="22" />
    <rect x="195" y="135" width="90" height="90" rx="10" />
    <path d="M180 80V40M240 80V40M300 80V40M180 320v-40M240 320v-40M300 320v-40M140 120h-40M140 180h-40M140 240h-40M380 120h-40M380 180h-40M380 240h-40" />
    <circle cx="240" cy="180" r="12" />
  </g>,
];

export function Resources() {
  const all = entries("kits");
  const resources = all.slice(0, 14).map((k, i) => ({ key: k.topic, time: k.time, title: k.title, href: `/kits/${k.slug}`, n: all.length - i }));
  return (
    <section className="scene scene-kits" id="resources">
      <div className="stage">
        <div className="wrap kits-head">
          <p className="eyebrow">Resources</p>
          <h2 className="h2">AI Builder Kit. <em>Pick one and try it.</em></h2>
          <p className="sec-lead">{resourcesIntro}</p>
        </div>
        <div className="kits-view">
          <ul className="kits-ring">
            <li className="kits-count" aria-hidden="true">
              <span className="kits-num" data-to={all.length}>{all.length}</span>
              <span className="mono kits-label"><a href="/kits">See all guides</a></span>
            </li>
            {resources.map((kit, i) => {
              const card = (
                <>
                  <span className={`kit-cover kc-v${i % 3}`} aria-hidden="true">
                    <span className="kit-title">{kit.title}</span>
                    <svg className="kit-art" viewBox="0 0 480 340">{covers[i % covers.length]}</svg>
                    <span className="kit-foot mono"><Ring /> {kit.key} <b>{kit.n}</b></span>
                  </span>
                  <span className="kit-cap">
                    <span className="mono">{kit.key} · {kit.time}</span>
                    <strong>{kit.title}</strong>
                  </span>
                </>
              );
              return <li className="kit" key={kit.title}>{kit.href ? <a href={kit.href}>{card}</a> : <div>{card}</div>}</li>;
            })}
          </ul>
        </div>
        <p className="eyebrow kits-tag" aria-hidden="true">AI Builder Kit</p>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="wwm" id="work-with-me">
      <div className="wrap">
        <div className="sec-head" data-rise>
          <p className="eyebrow on-dark">Contact</p>
          <h2 className="h2 on-dark">Tell me what you are <em>building.</em></h2>
        </div>
        <div className="ask" data-rise>
          <EnquiryForm />
          <div className="ask-proof">
            <p className="ask-claim">{contact.claim} <mark>{contact.claimAccent}</mark></p>
            <ul className="ask-names" aria-label="Some of my projects">
              {contact.names.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
        </div>
        <ol className="steps">
          {contact.steps.map((step, i) => (
            <li className="step" data-tile key={step.title}>
              <span className="mono">{pad(i + 1)}</span>
              <div><h3 className="h3 on-dark">{step.title}</h3><p>{step.body}</p></div>
            </li>
          ))}
        </ol>
        <div className="post" id="subscribe">
          <div data-rise>
            <p className="eyebrow on-dark">Subscribe</p>
            <h2 className="h2 on-dark">New guides, <em>by email.</em></h2>
            <p className="sec-lead on-dark">
              New guides and build notes, sent when there is something worth reading. You can leave any time.
            </p>
          </div>
          <div className="post-box">
            <div className="post-door" aria-hidden="true">
              <Ring />
              <span className="mono">Letters</span>
              <span className="post-slot" />
            </div>
            <div className="post-chute">
              <div className="letter">
                <div className="letter-top">
                  <p><span className="mono">From</span><b>{site.name}</b></p>
                  <span className="letter-stamp" aria-hidden="true"><Ring /></span>
                </div>
                <p className="letter-hi">Hi. I write when I have built something worth your time.</p>
                <SubscribeForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-top">
        <div className="foot-brand">
          <a className="foot-lockup" href="/" aria-label={`${site.name}, back to the top`}>
            <Ring className="ring-loop" />
            <span>{site.name}</span>
          </a>
          <p>AI engineering, projects and guides.</p>
          <ul className="foot-social">
            {site.social.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}><Icon name={link.icon} /></a>
              </li>
            ))}
            <li><a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}><Icon name="mail" /></a></li>
          </ul>
        </div>
        <nav className="foot-col" aria-label="Footer">
          <h2 className="mono">Site</h2>
          {nav.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href="/#work-with-me">Say hello</a>
        </nav>
        <div className="foot-col">
          <h2 className="mono">Say hello</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href="/#work-with-me">Start a conversation</a>
          <a href="/#subscribe">Subscribe</a>
        </div>
      </div>
      <div className="foot-dawn">
        <span className="foot-sky" aria-hidden="true" />
        <span className="foot-sun" aria-hidden="true"><i /><i /><i /></span>
        {/* The name spans the full width whatever its length. */}
        <p className="foot-word" aria-hidden="true" style={{ fontSize: `${186 / site.name.length}vw` }}>{site.name}</p>
      </div>
      <div className="foot-base">
        <div className="wrap mono">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="foot-on"><i className="pulse" aria-hidden="true" /><Clock /></span>
          <a className="foot-up" href="#top"><Icon name="up" /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}
