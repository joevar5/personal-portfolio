import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { frontMatter } from "./lib/front-matter.ts";
import { render } from "./lib/markdown.ts";

test("front matter reads JSON and plain values", () => {
  const { data, body } = frontMatter('---\ntitle: "A: b"\nneeds: ["x"]\ndate: 2026-12-27\n---\nHi');
  assert.deepEqual(data, { title: "A: b", needs: ["x"], date: "2026-12-27" });
  assert.equal(body, "Hi");
});

test("markdown does not let raw HTML or script links through", () => {
  const html = render('<script>alert(1)</script>\n\n[x](javascript:alert(1)) <img src=x onerror=a>');
  assert.doesNotMatch(html, /<script|javascript:|<img/);
});

test("every content file has a title and summary", () => {
  for (const kind of ["blog", "projects", "kits"]) {
    const dir = new URL(`../content/${kind}/`, import.meta.url);
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const { data } = frontMatter(readFileSync(new URL(file, dir), "utf8"));
      assert.ok(data.title && data.summary, `${kind}/${file}`);
    }
  }
});
