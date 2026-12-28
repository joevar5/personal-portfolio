---
order: 19
key: "ICONS"
art: "shapes"
title: "Three free icon sets so your site stops looking like every AI site"
topic: "Design"
summary: "Which set fits your style, the install line for React, a prompt that swaps every icon safely, and how to keep icons consistent."
name: "Three icon sets"
what: "Free icons that most AI-built sites don't use."
problem: "My icons are on every AI-built site."
fix: "A set that fits your style, swapped safely."
time: "15 min"
needs: ["A React / Next.js / Vue site (others work too)", "Claude Code", "Cursor", "Lovable or v0"]
---

## Why change your icons

Check your nav bar: home, search, settings, heart. It's probably **Lucide**, a great set, and the one every AI agent picks. Changing your icon set is one of the fastest ways to make an AI-built site look like *yours*.

| Set | Size | Look | Best for |
| --- | --- | --- | --- |
| **[Tabler Icons](https://github.com/tabler/tabler-icons)** | 6,000+ icons | Clean outline, 24px grid, adjustable 2px stroke | Dashboards and SaaS that need an icon for everything |
| **[Phosphor](https://github.com/phosphor-icons/homepage)** | 1,200+ icons × 6 weights | Thin, Light, Regular, Bold, Fill, Duotone | Brands that want one family that can "whisper or shout" |
| **[Iconoir](https://github.com/iconoir-icons/iconoir)** | 1,300+ icons | A distinct hand-drawn-precise feel | Sites that want a look almost nobody has yet |

All three are **MIT licensed**: free for commercial use.

## Install (React)

Pick one:

```
npm install @tabler/icons-react
npm install @phosphor-icons/react
npm install iconoir-react
```

Vue, Svelte, Flutter and plain SVG versions exist too; see each repo's README.

**Using shadcn/ui?** Its `components.json` has an `iconLibrary` setting, and shadcn lists Tabler and Phosphor as supported icon libraries, so new components can come with your chosen set.

## The swap prompt

Paste into your coding agent:

```
Replace the icon library in this project with [Tabler / Phosphor / Iconoir].

1. Find every icon import and usage (lucide-react, heroicons, inline SVGs, emoji used as icons). List them with the file and what each icon means.
2. Map each one to the closest icon in the new set. Show me the mapping table before changing anything. Flag any with no good match.
3. Create one shared wrapper (e.g. components/Icon.tsx) with our default size (20px), stroke/weight, and colour = currentColor, so every icon is consistent.
4. Swap all icons to use the wrapper. Keep aria-labels on icon-only buttons; add them if missing.
5. Remove the old icon package and confirm the build passes.
[Phosphor only: use "regular" weight by default and "fill" for active/selected states.]
```

## Rules for icons that look designed

- **One set only.** Mixing two icon sets is the fastest way to look messy.
- **One size per context**: e.g. 16px in dense tables, 20px in buttons, 24px in nav.
- **Match stroke to your font weight**: thin font → thinner stroke (Tabler lets you set `stroke={1.5}`), bold font → Phosphor Bold.
- **Icons support labels, they don't replace them.** Icon-only buttons need an `aria-label`.
- **Use weight for state** (Phosphor): Regular for normal, Fill for active.

## Common mistakes

- **Swapping by hand, file by file.** You'll miss some and end up with two sets. Let the agent find every usage first.
- **Forgetting icon-only buttons need labels.** Screen readers announce "button" with no name.
- **Hard-coded colours on icons.** Use `currentColor` so icons follow your text colour and dark mode.
- **Leaving the old package installed.** Remove it, or the agent will keep importing from it.

## Links

- [Tabler Icons](https://github.com/tabler/tabler-icons)
- [Phosphor Icons](https://github.com/phosphor-icons/homepage)
- [Iconoir](https://github.com/iconoir-icons/iconoir)
