---
order: 10
key: "SPEED"
art: "gauge"
title: "Make your vibe-coded app feel fast"
topic: "Coding agents"
summary: "The full 25-fix speed prompt for Claude, plus how to measure before and after so you know it actually worked."
name: "The speed prompt"
what: "25 speed fixes for Claude to work through."
problem: "Blank screens, spinners, laggy search."
fix: "Biggest fixes first, each one measured."
time: "30-60 min"
needs: ["Claude", "Claude Code", "Cursor or Lovable", "Your app's code"]
---

## What this kit does

Your app works, but it feels slow: blank screens, spinners, a laggy search box. Users don't wait. This kit gives Claude (or any coding AI) a complete brief: **audit first, fix the biggest wins first, prove each fix with a number, and never break what already works.**

This is the full list, with *why* each fix matters and *how to check it*, so the AI doesn't just sprinkle changes and hope.

## Step 1: Take a "before" score (2 minutes)

You can't tell if something got faster without a number.

1. Open your live app in **Chrome**.
2. Right-click → **Inspect** → **Lighthouse** tab → pick **Mobile** → **Analyze page load**.
3. Screenshot the Performance score and these three numbers:
   
   - **LCP** (how long until the main thing shows). Good: under 2.5 s.
   - **INP** (how fast it reacts when you tap). Good: under 200 ms.
   - **CLS** (how much stuff jumps around). Good: under 0.1.

Or use [PageSpeed Insights](https://pagespeed.web.dev/): paste your URL, no setup.

## Step 2: Paste the full prompt

Paste this into Claude Code, Cursor, Lovable or Claude with your project open. Fill in the two lines in brackets first.

```
You are a senior performance engineer. My app is built with: [e.g. Next.js + Supabase / React + Firebase / Lovable].
The slowest parts right now are: [e.g. the dashboard takes 4s to load, search lags while typing].

Goal: make the app FEEL fast on a cheap phone with slow internet, without breaking any feature.

How to work:
1. First AUDIT only. Read the code and list which of the 25 fixes below apply, which already exist, and which don't apply to this stack. Don't change anything yet.
2. Rank the ones that apply by impact vs effort. Show me the top 5 first and wait for my OK.
3. Then do one fix at a time. After each one, tell me what changed, which files, and how I can see the difference.
4. Never remove a feature, change the design, or change what data is saved to make something faster. If a fix has a trade-off, ask me first.
5. At the end, give me a before/after table and anything you skipped and why.

THE 25 FIXES

Feels fast while loading
1. Skeleton screens: show grey placeholder shapes in the layout's real size while data loads, instead of a blank page or a spinner.
2. Modern images: convert images to WebP or AVIF, serve the right size for each screen (srcset / next/image), and set width and height so nothing jumps.
3. Lazy-load images: only load images below the fold when the user scrolls near them. Keep the first big image eager.
4. Instant feedback (optimistic UI): when someone taps like / save / add, update the screen immediately, then save in the background. If saving fails, undo it and show a small message.
5. Stream AI answers: show AI responses word by word as they arrive instead of waiting for the whole answer.

Less work in the browser
6. Debounce search: wait ~300 ms after the user stops typing before searching. Cancel the old request if a new one starts.
7. Paginate: load 20 results at a time with "Load more" or infinite scroll, never the full table.
8. Virtualize long lists: only render the rows visible on screen (e.g. TanStack Virtual / react-window) for lists over ~100 items.
9. No duplicate requests: don't fetch the same data twice on one screen; share it (React Query / SWR / one loader).
10. Parallel requests: when requests don't depend on each other, fire them at the same time (Promise.all), not one after another.

Don't redo work
11. Cache stable answers: cache data that rarely changes (settings, categories, product lists) for minutes or hours.
12. Browser caching: give static files (JS, CSS, images, fonts) long cache headers with hashed file names.
13. CDN: serve static files and pages from a CDN near each user (Vercel, Netlify and Cloudflare do this by default; check it's on).
14. Compression: make sure text files are sent with Brotli or Gzip.

Smaller, smarter pages
15. Server rendering: render the first view on the server (SSR / static generation) so the page arrives ready, not as an empty shell.
16. Code splitting: each page only loads the code it needs; lazy-load heavy components (charts, editors, maps, modals).
17. Remove unused packages: find dependencies that aren't used or are huge for what they do, and remove or replace them. Show me the bundle size before/after.
18. Third-party scripts last: load chat widgets, analytics and trackers after the page is interactive (defer / afterInteractive / on idle).
19. Fonts: max 2 font families/weights you actually use, self-hosted, with font-display: swap.

Faster backend and database
20. Indexes: add database indexes for columns used in common filters, sorts and joins. Show me the query and the index.
21. Fix N+1 queries: fetch related rows in one query (join / include / IN list), not one query per row.
22. Select only needed columns: no SELECT * on big tables; only the fields the screen shows.
23. Background jobs: move slow work (PDF exports, emails, image processing, AI batch calls) to a background job/queue and show progress.
24. Timeouts: every call to an outside service has a timeout (e.g. 5-10 s) and a friendly fallback, so one slow service can't freeze the app.

Prove it
25. Test like a real user: run Lighthouse on Mobile, and use Chrome DevTools throttling (Slow 4G + 4x CPU slowdown). Report LCP, INP, CLS and page weight before and after.

Start with step 1 (the audit). Don't change code yet.
```

## Step 3: Check every fix yourself

After the AI says "done", don't trust it, look:

| Fix | 10-second check |
| --- | --- |
| Skeletons | Reload with DevTools → Network → **Slow 4G**. You should see grey shapes, not a blank screen. |
| Images | DevTools → Network → **Img**. Files should end in `.webp`/`.avif` and be under ~200 KB. |
| Debounce | Type fast in search with the Network tab open. One request after you stop, not one per letter. |
| Optimistic UI | Tap like on Slow 4G. It should flip instantly. |
| Pagination | Network tab: the list request returns ~20 items, not thousands. |
| Indexes | Ask the AI: "Show me EXPLAIN for the 3 slowest queries before and after." |

Then run Lighthouse again and compare to your "before" screenshot.

## Common mistakes

- **Letting the AI do all 25 at once.** You get a giant diff, something breaks, and you can't tell which change did it. One fix per commit.
- **Testing on your fast laptop and Wi-Fi.** Your users are on a 3-year-old phone on mobile data. Always throttle.
- **Caching things that change.** Never cache prices, stock, user-specific data or anything after a payment without asking "how stale is OK?".
- **Lazy-loading the first big image.** That makes LCP *worse*. Only lazy-load what's below the fold.
- **Optimistic UI without undo.** If the save fails and the screen still says "liked", users stop trusting your app.
- **Deleting packages that are used dynamically.** Ask the AI to search the whole repo and run the build + tests before removing any dependency.

## Follow-up prompts

When the first round is done:

```
Run the app's build and tests. Then list anything you changed that could affect behaviour (not just speed), so I can test it by hand.
```

```
Find the 3 slowest API routes or database queries in this project. For each: why it's slow, the fix, and the expected gain. Don't change code yet.
```

## Learn more

- [web.dev: Learn Performance](https://web.dev/learn/performance): Google's free course, explains every fix above.
- [PageSpeed Insights](https://pagespeed.web.dev/): free before/after scores from your phone.
- [Core Web Vitals explained](https://web.dev/articles/vitals): what LCP, INP and CLS mean.
