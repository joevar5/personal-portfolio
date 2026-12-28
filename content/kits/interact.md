---
order: 16
key: "INTERACT"
art: "window"
title: "Make your AI-built interface feel right, not just look done"
topic: "Design"
summary: "Use Vercel's 100+ interface rules 3 ways (review, memorise, build-time), with the install command, the rules that matter most, and a review prompt."
name: "Vercel's interface rules"
what: "100+ rules for how an interface should feel."
problem: "It looks done, but I keep missing buttons."
fix: "Checked against 100+ rules for good feel."
time: "15 min"
needs: ["Claude Code", "Cursor", "Codex or similar", "A web app"]
---

## Looking done vs feeling right

The page looks finished. Then on your phone you miss a tiny button, or the screen zooms when you tap into a field. Vercel published **[Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)**: 100+ rules for how interfaces should *feel* (MIT, mostly framework-agnostic, a few React/Next.js specific).

## Way 1: Install the review skill

```
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
```

Then ask your agent:

```
Review my UI with the web-design-guidelines skill. Check [the sign-up flow / the dashboard] on mobile and desktop.
Report a table: rule broken, where (file + element), why a user would notice, the fix. Order by how much it hurts real users. Don't change code yet.
```

Other good prompts: *"Check accessibility"*, *"Audit design"*. The skill **reviews**; you decide what to fix.

## Way 2: The rules worth knowing by heart

| Rule | Why |
| --- | --- |
| **Touch targets at least 44px on mobile** | Smaller and people miss |
| **Inputs at least 16px font on mobile** | Below that, iOS Safari zooms in on focus |
| **Never `transition: all`** | Animates things you didn't mean to; janky |
| **Honour `prefers-reduced-motion`** | Some people get sick from motion |
| **Never disable browser zoom** | People with low vision need it |
| **Use `:focus-visible`, not `:focus`** | Keyboard users see focus; mouse users don't get ugly rings |

## Way 3: Make the agent follow them while building (the step people skip)

Reviews catch problems after. Put the guidelines in your project so your agent applies them *during* generation: the repo provides an **AGENTS.md** you add to your project.

```
Add Vercel's Web Interface Guidelines to this project as AGENTS.md (from github.com/vercel-labs/web-interface-guidelines). If I already have an AGENTS.md or CLAUDE.md, add a short section that points to it instead of duplicating. From now on follow these rules when you build UI, and mention which ones you applied.
```

## Quick self-check on your phone (3 minutes)

1. Tap every button with your thumb. Any misses?
2. Tap into each input. Does the page zoom?
3. Pinch to zoom. Does it work?
4. Turn on Reduce Motion in settings. Do big animations calm down?
5. Rotate to landscape. Anything broken?

## Common mistakes

- **Only reviewing on desktop.** Most of these rules are about phones.
- **Fixing everything the review lists in one go.** Fix by user impact, one area at a time.
- **Duplicate rules files.** One AGENTS.md (or a pointer from CLAUDE.md), not three copies.
- **Treating it as an accessibility audit.** It overlaps, but for a full a11y pass see the **[ACCESS kit](/kits/access)**.

## Links

- [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)
- [Vercel agent skills](https://github.com/vercel-labs/agent-skills)
