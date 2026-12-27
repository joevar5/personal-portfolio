# Joel Varghese: portfolio

A plain HTML, CSS and JavaScript site with projects, a blog and the AI Builder Kit. `scripts/build.mjs` turns the content and templates into finished pages in `dist/`.

```bash
npm install
npm run dev     # http://localhost:3000, rebuilds when a file changes
npm test
npm run build   # writes dist/
```

Needs Node 22 or newer. Use another port with `PORT=3520 npm run dev`.

## Publish something

Add one Markdown file to `content/blog/`, `content/projects/` or `content/kits/`. The file name is the address.

```
---
title: "My idea"
summary: "One line."
date: 2026-12-27
draft: false
---
```

Guides can also set `topic`, `time`, `needs` (a list) and `own: true` (listed first). Projects can set `order`, `status`, `image`, `link` and `repo`.

## Where things are

- `content/site.mjs`: details, links, photo and home page text
- `templates/`: the HTML
- `css/`, `js/`, `fonts/`, `images/`: copied to `dist/` as they are
- `images/share.png`: the link preview picture. It shows the headline, so remake it if the headline changes

## Before launch

- Build with the live address: `SITE_URL=https://example.com npm run build`
- Upload `dist/`, and set `404.html` as the "not found" page
