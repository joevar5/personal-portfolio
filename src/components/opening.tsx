import { doors, nav, site } from "@/content";
import { week } from "@/week";
import { Icon } from "./icon";
import { Ring } from "./ring";

export const pad = (n: number) => String(n).padStart(2, "0");

export function Nav() {
  const links = nav.map((link) => (
    <a key={link.href} href={link.href}>
      {link.label}
    </a>
  ));
  return (
    <div className="nav-shell">
      <nav className="nav" aria-label="Primary">
        <a href="#top" className="nav-brand" aria-label={`${site.name}, home`}>
          <Ring className="nav-ring" />
          <span>{site.name}</span>
        </a>
        <div className="nav-links">{links}</div>
        <div className="nav-right">
          <a className="btn btn-chalk btn-sm nav-sub" href="#subscribe">Subscribe</a>
          <a className="btn btn-open btn-sm" href="#work-with-me">Work with me</a>
          <details className="nav-menu">
            <summary aria-label="Menu"><span /></summary>
            <div className="nav-sheet">
              {links}
              <a href="#work-with-me">Work with me</a>
              <a href="#subscribe">Subscribe</a>
            </div>
          </details>
        </div>
      </nav>
    </div>
  );
}

export function Hero() {
  return (
    <header className="scene scene-hero" id="top">
      <div className="stage">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow on-dark intro">
              <span className="pulse" aria-hidden="true" />
              Websites, automations and AI for local businesses
            </p>
            <h1 className="hero-title">
              <span className="line"><span>Lock up.</span></span>{" "}
              <span className="line"><span>Stay <em>open.</em></span></span>
            </h1>
            <p className="hero-lead intro">
              A week has 168 hours. Your shop is open for about 60 of them. I build the website, automations and AI that
              answer, book and follow up in the other 108.
            </p>
            <div className="hero-ctas intro">
              <a className="btn btn-open" href="#work-with-me">Work with me <Icon name="arrow" className="i" /></a>
              <a className="btn btn-ghost on-dark" href="#doors">The eight doors</a>
            </div>
          </div>
          <div className="hero-ring" aria-hidden="true"><Ring className="ring-hero" /></div>
        </div>
        <p className="hero-hint intro" aria-hidden="true"><span className="hint-line" />Scroll</p>
      </div>
    </header>
  );
}

export function Week() {
  return (
    <section className="scene scene-week" id="week" data-enter aria-label="The 168 hours of a week">
      <div className="stage">
        <div className="wrap week-grid">
          <div className="week-copy">
            <p className="eyebrow on-dark">The week, hour by hour</p>
            <div className="week-steps">
              <p className="week-step">A week has <b>168</b> hours.</p>
              <p className="week-step">Your shop is open for about <b>60</b> of them.</p>
              <p className="week-step">People still search, call and message in the other <b>108</b>.</p>
              <p className="week-step">I build what stays on for all <b>168</b>.</p>
            </div>
            <p className="week-count" aria-hidden="true"><span className="week-num">168</span>/ 168 hours answered</p>
          </div>
          <div className="week-board" aria-hidden="true">
            <div className="week-windows">
              {week.map((hour, i) => (
                <span key={i} className={`win ${hour.open ? "win-open" : "win-shut"}`} data-rank={hour.rank} />
              ))}
            </div>
            <div className="week-legend">
              <span><i className="dot-open" /> Shop open</span>
              <span><i className="dot-on" /> Systems on</span>
              <span className="week-days">Mon to Sun, midnight to midnight</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Doors() {
  return (
    <section className="scene scene-doors" id="doors" data-enter>
      <div className="stage">
        <div className="wrap doors-grid">
          <div className="doors-head">
            <p className="eyebrow">What I build</p>
            <h2 className="h2">Eight doors that stay open <em>after you lock up.</em></h2>
          </div>
          <div className="doors-ring" aria-hidden="true">
            <div className="doors-ring-turn"><Ring /></div>
            <div className="doors-index"><span className="doors-now">01</span>/ {pad(doors.length)}</div>
          </div>
          <ol className="doors-list">
            {doors.map((door, i) => (
              <li className="door-panel" key={door.title}>
                <div className="door-panel-top">
                  <span className="door-icon"><Icon name={door.icon} /></span>
                  <span className="mono door-no">Door {pad(i + 1)}</span>
                </div>
                <h3 className="h3">{door.title}</h3>
                <p className="door-body">{door.body}</p>
                <p className="door-after">
                  <span className="mono">Example, while you are shut</span>
                  <span>{door.example}</span>
                </p>
              </li>
            ))}
          </ol>
          <div className="doors-ticks" aria-hidden="true">
            {doors.map((door) => <span className="doors-tick" key={door.title} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
