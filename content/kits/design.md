---
order: 34
key: "DESIGN"
art: "window"
title: "Make your AI-built site stop looking AI-built"
topic: "Design"
summary: "Install Hallmark, build or redesign a page with it, and the checklist of AI design tells to hunt down yourself."
name: "Hallmark"
what: "Helps your agent build pages that don't look AI-made."
problem: "People can tell AI made my site."
fix: "The usual AI signs, found and removed."
time: "15 min"
needs: ["Claude Code", "Codex", "Cursor or OpenCode", "Node.js 18+"]
---

## The tells visitors notice

Your visitors can't always say why, but they can tell a site is AI-made. The usual suspects:

- A tiny ALL-CAPS label above every heading
- One coloured word in the middle of the headline
- An email sign-up box at the bottom of every page
- Purple-to-blue gradients, Inter for everything
- Cards inside cards, a rounded icon tile above every heading
- Grey text on coloured backgrounds, everything centred

**[Hallmark](https://github.com/Nutlope/hallmark)** is a free (MIT) design skill that hunts these down. It offers you three themes from a catalogue of fifty, builds the page around what your visitor came to do, then opens it in a real browser and checks it. If it fails the basics (contrast, broken phone layout), it won't ship.

## Install (1 minute)

```
npx skills add nutlope/hallmark -g
```

`-g` installs it for every project. Needs Node 18+. For the browser checks also run:

```
npm i -g puppeteer-core
```

(and have Chrome installed). Without them, the static checks still run.

Prefer a Claude Code plugin? `/plugin marketplace add nutlope/hallmark` then `/plugin install hallmark@hallmark`.

## Use it: 3 ways

**Build a new page**

```
Use Hallmark to build a landing page for [product], for [who it's for]. The visitor's main goal is [e.g. book a call / try the demo]. Show me the three theme options first and let me pick.
```

**Redesign an old page**

```
/hallmark redesign the homepage
```

**Just audit (no changes)**

```
/hallmark audit the homepage
```

## Give it better input

The more it knows, the less generic the result. Before building, give it:

```
Brand: [name], tone: [e.g. calm, premium, playful]
Colours to keep: [hex codes, or "none yet"]
Fonts to keep: [or "pick for me"]
Real content: [paste your actual headline, features, testimonials. No lorem ipsum]
Pages I like the feel of: [2-3 URLs]
Never: [e.g. gradients, stock photos of people at laptops]
```

## Check it yourself (2 minutes)

Open the result on your phone and ask:

1. Could I swap the logo with a competitor's and nobody would notice? If yes, it's still generic.
2. Is there one clear thing to do on the first screen?
3. Do the images show *your* product, not abstract blobs?
4. Does any of the tells list above still appear?

## Common mistakes

- **Placeholder content.** Design built around lorem ipsum always looks templated. Use real words.
- **Picking the safest theme every time.** The point is to look like you, not like the default.
- **Skipping the browser check.** Contrast and phone-layout failures only show up rendered. Install puppeteer-core.
- **Stacking design skills.** Hallmark, Impeccable and frontend-design overlap. Use one per task so they don't fight.

## Links

- [Hallmark on GitHub](https://github.com/Nutlope/hallmark)
- Want a review loop for an existing app instead? See the **[POLISH kit](/kits/polish)**.
