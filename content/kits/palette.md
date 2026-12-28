---
order: 17
key: "PALETTE"
art: "venn"
title: "Give your AI-built site a real colour palette"
topic: "Design"
summary: "Generate a full palette from one brand colour, tell your agent exactly which shade goes where, and check contrast, with copy-paste prompts."
name: "A real palette"
what: "A full set of shades from one brand colour."
problem: "A different blue on every page."
fix: "One palette, and a job for each shade."
time: "20 min"
needs: ["Your brand colour (a hex code)", "A site using Tailwind or CSS variables", "Claude Code", "Cursor", "Lovable or v0"]
---

## Why your colours look random

Your agent guesses hex codes per page: one blue on the homepage, another on pricing, grey text nobody can read. The fix isn't taste, it's **a palette with rules**.

| Tool | What it does | Use it when |
| --- | --- | --- |
| **[tints.dev](https://tints.dev)** | Paste one hex → a full Tailwind palette, 11 shades (50-950) | You have one brand colour and use Tailwind |
| **[Radix Colors](https://github.com/radix-ui/colors)** | 12-step scales where **every step has a job** | You want rules the agent can follow |
| **[Adobe Leonardo](https://leonardocolor.io)** | Set the contrast you need, it generates colours to hit it | Readability/accessibility is the priority |

## Step 1: Generate your palette (tints.dev)

1. Open [tints.dev](https://tints.dev), paste your brand hex.
2. Tweak hue/saturation so the light and dark ends look good, not muddy.
3. Copy the Tailwind config (or CSS variables). Do the same for a neutral grey (pick one slightly tinted toward your brand colour).

## Step 2: Give every shade a job (Radix's 12-step logic)

Radix Colors (MIT, `npm install @radix-ui/colors`) defines what each step is *for*. Even if you use tints.dev's palette, borrow the logic:

| Step | Use |
| --- | --- |
| 1-2 | App background, subtle section backgrounds |
| 3 / 4 / 5 | Component background / hover / pressed or selected |
| 6-8 | Borders (8 also for focus rings) |
| 9-10 | Solid fills like buttons (10 = hover) |
| 11 | Low-contrast text |
| 12 | High-contrast text |

## Step 3: Check contrast (Leonardo)

In [Leonardo](https://leonardocolor.io) set the ratio your text needs (**4.5:1** for normal text, **3:1** for large text and UI parts) and it generates colours that hit it. Use it to fix any text/background pair that fails.

## The prompt that applies it

```
Apply a consistent colour system to this site.

Palette: [paste the tints.dev Tailwind config or CSS variables for brand + neutral].
Rules (Radix-style):
- Backgrounds: neutral 50/100. Cards: white or neutral 50 with a neutral 200 border.
- Borders: neutral 200-300. Focus rings: brand 500.
- Primary buttons: brand 600, hover brand 700, text white.
- Body text: neutral 900. Secondary text: neutral 600 (must pass 4.5:1 on its background).
- Never use a hex code directly in components; only palette tokens.

1. Find every hard-coded colour in the codebase and list them.
2. Map each to the right token using the rules above. Show me the table first.
3. Replace them, then check every text/background pair for WCAG AA contrast and fix failures.
4. Make dark mode use the same roles with the scale flipped.
```

## Common mistakes

- **Using the 500 shade for everything.** Each step has a job.
- **Pure grey neutrals.** A grey tinted slightly toward your brand looks designed.
- **Light grey body text.** The #1 readability problem on AI sites. Check contrast.
- **Hex codes in components.** The agent will drift again. Tokens only.
- **Forgetting hover/pressed states.** Use the next step up.

## Links

- [tints.dev](https://tints.dev)
- [Radix Colors](https://github.com/radix-ui/colors)
- [Adobe Leonardo](https://leonardocolor.io)
