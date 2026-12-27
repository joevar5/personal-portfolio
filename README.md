# Joel Varghese: portfolio

Next.js site with projects, a blog and the AI Builder Kit.

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run build
```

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

## Before launch

- Details, links and photo: `src/content.ts`
- Set `NEXT_PUBLIC_SITE_URL` to the live address
