import Link from "next/link";
import { About, Contact, PostList, ProjectPanel, Record, Wipe } from "@/components/blocks";
import { KitGrid } from "@/components/kit-grid";
import { LoadTrace } from "@/components/load-trace";
import { Motion } from "@/components/motion";
import { site, stops, toolbox } from "@/content";
import { entries } from "@/lib/content";

export default function Home() {
  const projects = entries("projects");
  const posts = entries("blog").slice(0, 3);
  const kits = entries("kits").map(({ slug, title, summary, topic, time, needs }) => ({ slug, title, summary, topic, time, needs }));

  return (
    <>
      <section className="hero field">
        <div className="wrap">
          <p className="mono">{site.name} / {site.role} / {site.employer} / {site.location}</p>
          <h1>
            {site.headline.split(" ").map((word, i) => (
              <span key={i} style={{ animationDelay: `${i * 70}ms` }}>{word} </span>
            ))}
          </h1>
          <p className="actions">
            <Link className="btn" href="/projects">See projects</Link>
            {posts.length > 0 ? (
              <Link className="btn ghost" href="/blog">Read the blog</Link>
            ) : (
              <Link className="btn ghost" href="/kits">AI Builder Kit</Link>
            )}
            {site.cv && <a className="btn ghost" href={site.cv}>CV (PDF)</a>}
          </p>
          <LoadTrace />
        </div>
      </section>

      <section className="projects" aria-labelledby="projects-t">
        <div className="projects-pin">
          <div className="wrap"><h2 id="projects-t" className="h2">Projects</h2></div>
          <div className="wrap view">
            <ul className="track">
              {projects.map((p) => <ProjectPanel key={p.slug} project={p} />)}
            </ul>
          </div>
        </div>
      </section>

      <div className="request-holder">
        <section className="request" aria-labelledby="request-t">
          <Wipe />
          <div className="wrap">
            <h2 id="request-t" className="h2">One request, five questions</h2>
            <div className="axis" aria-hidden="true"><i /></div>
            <ol>
              {stops.map((stop) => (
                <li className="stop" key={stop.name}>
                  <span className="mono">{stop.name}</span>
                  <h3>{stop.title}</h3>
                  <p>{stop.body}</p>
                  <a href={stop.href} target="_blank" rel="noopener noreferrer">{stop.link}</a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <section className="section" aria-labelledby="kits-t">
        <div className="wrap">
          <h2 id="kits-t" className="h2" data-reveal>AI Builder Kit</h2>
          <KitGrid kits={kits} limit={6} />
          <p className="actions"><Link className="btn" href="/kits">All {kits.length} guides</Link></p>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section" aria-labelledby="blog-t">
          <div className="wrap">
            <h2 id="blog-t" className="h2" data-reveal>Latest writing</h2>
            <PostList posts={posts} />
          </div>
        </section>
      )}

      <div className="wiped"><Wipe /><Record /></div>

      <section className="section" aria-labelledby="tools-t">
        <div className="wrap">
          <h2 id="tools-t" className="h2" data-reveal>Toolbox</h2>
          <ul className="bento">
            {toolbox.map((tile) => (
              <li key={tile.title} data-reveal>
                <h3>{tile.title}</h3>
                <p className="mono">{tile.items.join(" / ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <About />
      <Contact />
      <Motion />
    </>
  );
}
