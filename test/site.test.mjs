import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { before, test } from "node:test";
import { contact, projectMap, projects, shelves } from "../content/site.mjs";
import { frontMatter, render } from "../templates/content.mjs";
import { toolCard } from "../templates/pages.mjs";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");

test("front matter reads JSON and plain values", () => {
  const { data, body } = frontMatter('---\ntitle: "A: b"\nneeds: ["x"]\ndate: 2026-12-27\n---\nHi');
  assert.deepEqual(data, { title: "A: b", needs: ["x"], date: "2026-12-27" });
  assert.equal(body, "Hi");
});

test("markdown does not let raw HTML or script links through", () => {
  const { body } = render('<script>alert(1)</script>\n\n[x](javascript:alert(1)) <img src=x onerror=a>');
  assert.doesNotMatch(body, /<script|javascript:|<img/);
});

test("every content file has a title and summary", () => {
  for (const kind of ["blog", "projects", "kits"]) {
    for (const file of readdirSync(join(root, "content", kind)).filter((f) => f.endsWith(".md"))) {
      const { data } = frontMatter(readFileSync(join(root, "content", kind, file), "utf8"));
      assert.ok(data.title && data.summary, `${kind}/${file}`);
    }
  }
});

let pages;
before(() => {
  execFileSync(process.execPath, [join(root, "scripts/build.mjs")]);
  pages = Object.fromEntries(readdirSync(dist, { recursive: true }).filter((f) => f.endsWith(".html")).map((f) => [f, readFileSync(join(dist, f), "utf8")]));
});

test("drafts are not published and everything else is", () => {
  for (const kind of ["blog", "projects", "kits"]) {
    for (const file of readdirSync(join(root, "content", kind)).filter((f) => f.endsWith(".md"))) {
      const { data } = frontMatter(readFileSync(join(root, "content", kind, file), "utf8"));
      assert.equal(`${kind}/${file.slice(0, -3)}/index.html` in pages, data.draft !== true, `${kind}/${file}`);
    }
  }
});

test("the library has every published post and guide, and the old lists lead to it", () => {
  for (const file of Object.keys(pages).filter((f) => /^(blog|kits)\/.+\/index\.html$/.test(f) && f !== "kits/ultron/index.html")) {
    assert.ok(pages["library/index.html"].includes(`href="/${file.replace("index.html", "")}"`), file);
  }
  for (const old of ["blog", "kits"]) assert.match(pages[`${old}/index.html`], /http-equiv="refresh" content="0; url=\/library\/"/);
  assert.match(pages["kits/ultron/index.html"], /http-equiv="refresh" content="0; url=\/kits\/fluidvoice\/"/);
});

test("the projects map has every project, and its roads join projects that exist", () => {
  const map = pages["projects/index.html"];
  const ids = [...map.matchAll(/class="spot"[^>]*data-id="([^"]+)"/g)].map((m) => m[1]);
  const files = Object.keys(pages).filter((f) => /^projects\/.+\/index\.html$/.test(f)).map((f) => f.split("/")[1]);
  assert.deepEqual([...ids].sort(), [...projects.map((p) => p.scene), ...files].sort());
  for (const id of [...projectMap.order, ...projectMap.roads.flatMap(([from, to]) => [from, to])]) assert.ok(ids.includes(id), id);
  for (const slug of files) assert.equal(map.includes(`href="/projects/${slug}/"`), slug !== "infradojo", slug);
  assert.match(pages["projects/infradojo/index.html"], /url=\/projects\/"/);
  assert.equal(ids[0], "infradojo");
  assert.doesNotMatch(map, /<p class="d">\s*#/);
});

test("the home page shows three projects and a button to all of them", () => {
  const home = pages["index.html"];
  assert.deepEqual([...home.matchAll(/data-how="([^"]+)"/g)].map((m) => m[1]), projects.slice(0, 3).map((p) => p.scene));
  assert.match(home, /class="btn[^"]*" href="\/projects\/">See all projects/);
  assert.ok(home.indexOf('id="infradojo"') > 0 && home.indexOf('id="infradojo"') < home.indexOf('data-tone="gradic"'));
  assert.ok(!home.includes("/projects/infradojo/"));
  assert.doesNotMatch(home, /JSON Trace|Timebox/);
});

test("each topic in the index starts with the guide picked for it", () => {
  const rows = pages["library/index.html"].split('<section id="shelf').slice(1);
  assert.equal(rows.length, shelves.length);
  rows.forEach((row, i) => assert.equal(/href="\/kits\/([^/]+)\//.exec(row)?.[1], shelves[i].start));
});

test("a card without its own wording still shows the title, summary and date", () => {
  const card = String(toolCard({ kind: "blog", slug: "hi", title: "Hello", summary: "One line.", topic: "", time: "27 Dec 2026" }));
  assert.match(card, /href="\/blog\/hi\/"/);
  assert.match(card, /<h3>Hello<\/h3>\s*<p>One line\.<\/p>[\s\S]*27 Dec 2026/);
  assert.doesNotMatch(card, /undefined|Problem/);
});

test("a guide page holds every part, in order, with a way to the next one", () => {
  const early = pages["kits/early/index.html"];
  const ids = [...early.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length > 2);
  for (const [i, id] of ids.entries()) assert.ok(early.includes(`class="btn btn-open" href="#${id}"`), `${i} ${id}`);
  assert.equal(early.match(/class="st-part/g).length, ids.length + 1);
});

test("links, section links, pictures, styles and scripts all lead somewhere", () => {
  const broken = [];
  for (const [file, text] of Object.entries(pages)) {
    for (const [, link] of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
      // "#top" works in every browser without an element of that name.
      if (!/^[/#]/.test(link) || link === "#top") continue;
      const [path, hash] = link.split("#");
      const target = path === "" ? file : path.endsWith("/") ? `${path.slice(1)}index.html` : path.slice(1);
      if (!existsSync(join(dist, target)) || (hash && !pages[target]?.includes(`id="${hash}"`))) broken.push(`${file}: ${link}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("the sitemap lists every real page and nothing else", () => {
  const listed = [...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(/<loc>[^<]*?\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => `${m[1].slice(1)}index.html`);
  const real = Object.keys(pages).filter((f) => f.endsWith("index.html") && !pages[f].includes('http-equiv="refresh"'));
  assert.deepEqual(listed.sort(), real.sort());
  assert.match(readFileSync(join(dist, "robots.txt"), "utf8"), /Sitemap: .+\/sitemap\.xml/);
});

test("no page prints a missing value", () => {
  for (const [file, text] of Object.entries(pages)) assert.doesNotMatch(text.replace(/<pre>[\s\S]*?<\/pre>/g, ""), /\[object Object\]|="undefined"|>undefined</, file);
});

test("in a subfolder, every link and file address starts with the folder", () => {
  execFileSync(process.execPath, [join(root, "scripts/build.mjs")], { env: { ...process.env, SITE_URL: "https://example.com/sub" } });
  for (const file of readdirSync(dist, { recursive: true }).filter((f) => f.endsWith(".html"))) {
    assert.doesNotMatch(readFileSync(join(dist, file), "utf8"), /((href|src|poster)="|; url=)\/(?!sub\/)/, file);
  }
  execFileSync(process.execPath, [join(root, "scripts/build.mjs")]);
});

test("the rolling words in the contact form have five options each, as the CSS animation expects", () => {
  assert.deepEqual([contact.runs.length, contact.wants.length], [5, 5]);
});
