# Joel Varghese: portfolio

A plain HTML, CSS and JavaScript site with projects and a library of guides and posts. `scripts/build.mjs` turns the content and templates into finished pages in `dist/`.

```bash
npm install
npm run dev     # http://localhost:3000, rebuilds when a file changes
npm test
npm run build   # writes dist/
```

Needs Node 22 or newer. Use another port with `PORT=3520 npm run dev`.

## Publish something

Add one Markdown file to `content/blog/`, `content/projects/` or `content/kits/`. The file name is the address. Posts (`blog`) and guides (`kits`) both appear as cards on the topic shelves of the Library.

```
---
title: "My idea"
summary: "One line."
date: 2026-12-27
draft: false
---
```

Posts and guides can also set `topic` (its shelf; the shelves, their colours and the "Start here" picks are in `shelves` in `content/site.mjs`), the card wording `name`, `what`, `problem` and `fix`, and `art` (the cover drawing, a name from `covers` in `templates/drawings.mjs`). Guides can set `time`, `needs` (a list) and `own: true` (listed first), and get their card picture from `templates/scenes.mjs`, or the `art` drawing if they have none there. Projects can set `order`, `status`, `image`, `link` and `repo`, or `page: false` for a project that has no page of its own.

A new project appears on the map at `/projects/`, after the others. To move it or give it a named road, change `projectMap` in `content/site.mjs`. The six main projects are in `projects` in the same file.

## Tell subscribers

The Subscribe card adds people to Buttondown (`buttondown` in `content/site.mjs`). It needs no API key. Nothing is sent automatically, so for each release:

1. Publish it first, so the link works.
2. In Buttondown, open Emails and write a subject, a few lines and the link.
3. Send yourself a test, then send it to everyone.

Free for up to 100 subscribers. Automatic emails from `feed.xml` need the $9 a month plan, and the feed only has blog posts.

## Where things are

- `content/site.mjs`: details, links, photo and home page text
- `templates/`: the HTML
- `css/`, `js/`, `fonts/`, `images/`: copied to `dist/` as they are
- `images/share.png`: the link preview picture. It shows the headline, so remake it if the headline changes

## Before launch

- The "Say hello" form only opens the visitor's email app. Connect it to a form service
- Gradic, Millionfold, FlexFleet and TokenForge links show InfraDojo's "Ready for Phase" pop-up first. Fix that in InfraDojo
- Every push to `main` publishes to GitHub Pages (`.github/workflows/pages.yml`)

## Guide rights

Joel states they have paid for the right to republish the converted guides in `content/kits/` without credit. Keep that permission in writing, and do not present them as guides Joel wrote. Try each one before launch.
