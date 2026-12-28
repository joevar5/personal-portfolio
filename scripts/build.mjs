// Writes the finished site to dist/. `--serve` also shows it at http://localhost:3000 and rebuilds when a file changes.
import { execFileSync } from "node:child_process";
import { cpSync, createReadStream, existsSync, mkdirSync, rmSync, statSync, watch, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { site } from "../content/site.mjs";
import { entries, guides } from "../templates/content.mjs";
import { esc } from "../templates/html.mjs";
import { home } from "../templates/home.mjs";
import { article, guidePage, libraryList, moved, notFound, projectList } from "../templates/pages.mjs";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const sources = ["css", "js", "fonts", "images"];
// "/personal-portfolio" when the site lives in a subfolder, as on GitHub Pages; empty at a domain root.
const base = new URL(site.url).pathname.replace(/\/$/, "");

function build() {
  const posts = entries("blog");
  const pages = {
    "/": home(),
    "/library/": libraryList(),
    "/projects/": projectList(),
    "/kits/": moved("/library/"),
    "/kits/ultron/": moved("/kits/fluidvoice/"),
    "/blog/": moved("/library/"),
    "/404.html": notFound(),
  };
  for (const kit of guides()) pages[`/kits/${kit.slug}/`] = guidePage(kit);
  for (const project of entries("projects")) pages[`/projects/${project.slug}/`] = project.page ? article("projects", project) : moved("/projects/");
  for (const post of posts) pages[`/blog/${post.slug}/`] = article("blog", post);

  const items = posts.map((p) => {
    const url = `${site.url}/blog/${p.slug}/`;
    return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><description>${esc(p.summary)}</description>${p.date && `<pubDate>${new Date(p.date).toUTCString()}</pubDate>`}</item>`;
  });
  pages["/feed.xml"] = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.description)}</description>${items.join("")}</channel></rss>`;

  // Every real page: not the error page, the feed or the pages that only forward.
  const urls = Object.entries(pages).filter(([path, text]) => path.endsWith("/") && !text.includes('http-equiv="refresh"'));
  pages["/sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(([path]) => `<url><loc>${site.url}${path}</loc></url>`).join("")}</urlset>`;
  pages["/robots.txt"] = `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`;

  // Everything above worked, so the old build can go.
  rmSync(dist, { recursive: true, force: true });
  for (const [path, text] of Object.entries(pages)) {
    const file = join(dist, path.endsWith("/") ? `${path}index.html` : path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text.replace(/((?:href|src|poster)="|; url=)\/(?!\/)/g, `$1${base}/`));
  }
  for (const dir of sources) cpSync(join(root, dir), join(dist, dir), { recursive: true });
  console.log(`Built ${Object.keys(pages).length} files in dist/`);
}

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".png": "image/png", ".webp": "image/webp", ".pdf": "application/pdf", ".woff2": "font/woff2", ".xml": "application/xml" };

function serve(port) {
  createServer((request, response) => {
    let path;
    try {
      path = normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname));
    } catch {
      return response.writeHead(400).end();
    }
    let file = join(dist, path);
    if (file.startsWith(dist) && existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith("/")) return response.writeHead(301, { Location: `${path}/` }).end();
      file = join(file, "index.html");
    }
    const found = file.startsWith(dist) && existsSync(file);
    if (!found) file = join(dist, "404.html");
    const headers = { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" };
    // Video needs this: Safari will not play, and Chrome cannot jump, without byte ranges.
    const range = found && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
    const last = statSync(file).size - 1;
    const part = range && Number(range[1]) <= last ? { start: Number(range[1]), end: Math.min(last, Number(range[2] || last)) } : undefined;
    if (part && part.end >= part.start) response.writeHead(206, { ...headers, "Content-Range": `bytes ${part.start}-${part.end}/${last + 1}`, "Content-Length": part.end - part.start + 1 });
    else response.writeHead(found ? 200 : 404, headers);
    createReadStream(file, part?.end >= part?.start ? part : undefined).on("error", () => response.end()).pipe(response);
  }).listen(port, "127.0.0.1", () => console.log(`Open http://localhost:${port}  (Ctrl+C stops it)`));

  // A new process each time, so changes to the templates are picked up too.
  let timer;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        execFileSync(process.execPath, [import.meta.filename], { stdio: "inherit" });
      } catch {
        console.log("Not rebuilt: fix the error above and save again.");
      }
    }, 100);
  };
  for (const dir of [...sources, "content", "templates"]) watch(join(root, dir), { recursive: true }, rebuild);
}

build();
if (process.argv.includes("--serve")) serve(Number(process.env.PORT ?? 3000));
