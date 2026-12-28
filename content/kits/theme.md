---
order: 22
key: "THEME"
art: "venn"
title: "Make your shadcn site stop looking like every other one"
topic: "Design"
summary: "Build a real theme with tweakcn, add motion with Magic UI, stop your agent inventing components with the 21st MCP, plus a prompt that applies it all."
name: "shadcn themes"
what: "Three free tools that restyle a shadcn site."
problem: "Same grey cards, same black buttons."
fix: "Your own theme, with some motion."
time: "30 min"
needs: ["A site using shadcn/ui + Tailwind", "Claude Code or Cursor", "Node.js"]
---

## The default-look problem

Same grey cards, same black buttons, same rounded corners, on every page your agent ships. That's not your design, it's shadcn's defaults. shadcn is great; the fix is to stop shipping the default theme. These three free tools help (they're independent projects, not official shadcn tools).

## 1. tweakcn: build your theme visually (10 min)

**[tweakcn](https://github.com/jnsahaj/tweakcn)** is a visual theme editor for shadcn/ui.

1. Open the editor (link in the repo), start from a preset close to your vibe.
2. Change: **primary colour** (your brand), **radius** (sharp = serious, round = friendly), **fonts**, **shadows**.
3. Check both light and dark mode.
4. Copy the generated CSS variables into your `globals.css` (it supports Tailwind v4).

Rule of thumb: change at least **colour, radius and font**. Those three alone make it look like a different product.

## 2. Magic UI: add a little motion (10 min)

**[Magic UI](https://github.com/magicuidesign/magicui)** has animated components and effects you copy and paste: marquees, number tickers, shimmer buttons, animated backgrounds. They're built for shadcn-style projects, so they install the same way (each component page shows the install command).

Use **one or two** effects on the landing page (hero, social proof). Not on every section.

## 3. The 21st MCP: stop your agent inventing components

Instead of making up a pricing table from scratch, your agent searches **10,000+ real React + Tailwind components** and pulls one in. Get a free key at [21st.dev/mcp](https://21st.dev/mcp), then:

```
npx @21st-dev/cli@latest init --client claude
```

(Use `--client cursor` for Cursor.) Then just ask in plain language: *"Find a good pricing section component and add it to /pricing."*

## The prompt that ties it together

```
Restyle this shadcn/ui site so it stops looking like the default template.

1. I pasted my new theme from tweakcn into globals.css. Make sure every component uses the CSS variables (no hard-coded colours, radii or shadows). List any that don't and fix them.
2. Audit the pages for "default shadcn" tells: identical grey cards everywhere, every button black, same radius on everything, no visual hierarchy. Fix with variety: one primary button style, a secondary, accent sections.
3. Add at most 2 Magic UI effects to the landing page where they support the message (e.g. a number ticker on our stats). Nothing on the app pages.
4. For any new section I ask for, search the 21st MCP for an existing component first before writing one from scratch.
Show me screenshots or a summary per page when done.
```

## Common mistakes

- **Only changing the primary colour.** Radius, font and spacing matter as much.
- **Animations everywhere.** Motion should point at what matters. Two effects is plenty.
- **Hard-coded colours** in components the agent wrote earlier. They ignore your theme; search for hex codes.
- **Forgetting dark mode.** Check every page in both themes.
- **Copying a component without checking it on mobile.** Test at 390px wide.

## Links

- [tweakcn](https://github.com/jnsahaj/tweakcn)
- [Magic UI](https://github.com/magicuidesign/magicui)
- [21st MCP](https://github.com/21st-dev/magic-mcp) · [get a key](https://21st.dev/mcp)
