---
order: 28
key: "POLISH"
art: "window"
title: "Replace \"make it look better\" with a real design review"
topic: "Design"
summary: "Install Impeccable, run the critique → fix → polish → audit loop, and get the exact commands that work in Claude Code, Cursor and Codex."
name: "Impeccable"
what: "A design reviewer for your coding agent."
problem: "\"Make it better\" just moves some padding."
fix: "A score and a list of what to fix first."
time: "15 min setup, 30 min per screen"
needs: ["Claude Code", "Cursor", "Codex or similar", "Node.js", "A UI that already exists"]
---

## Why "make it look better" fails

Your UI never got a design review, so the agent guesses: nudges some padding, swaps a colour, calls it done. **[Impeccable](https://github.com/pbakaus/impeccable)** gives the agent a design vocabulary and a reviewer: it scores your design, ranks what to fix first, and catches the classic "AI-made" tells (Inter everywhere, purple gradients, cards inside cards, grey text on colour).

It's free (Apache 2.0) and works in Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode and many more.

## Install (2 minutes)

From your project root:

```
npx impeccable install
```

- Say **yes** to the design hook when asked: it scans every UI file your agent edits before it says "done".
- Reload your coding tool, then run this once per project:

```
/impeccable init
```

It reads your code, asks a few questions (who it's for, what it needs to do) and writes `PRODUCT.md`. Every command reads it.

Optional but great: capture your current look so changes stay on-brand:

```
/impeccable document
```

On Codex use `$impeccable` instead of `/impeccable`.

## The loop (do it per screen, not per app)

Narrow targets get much better results. Pick one screen or component.

**1. Critique: find out what's actually wrong**

```
/impeccable critique the pricing page
```

You get a scored review against usability heuristics with a ranked fix list.

**2. Fix from the top of the list**

Use a steering command for the biggest issue, for example:

```
/impeccable layout the pricing page
/impeccable typeset the pricing page
/impeccable quieter the hero section
```

Other useful ones: `bolder` (too safe), `distill` (too much stuff), `colorize` (all grey), `clarify` (confusing copy), `onboard` (empty states and first run).

**3. Polish: the final pass before shipping**

```
/impeccable polish the pricing page
```

**4. Audit: the step everyone skips**

```
/impeccable audit the pricing page
```

Checks accessibility, performance, theming and responsive behaviour, with findings ranked **P0** (blocking) to **P3** (polish). Fix every P0 and P1 before you ship.

## Run the checker without an agent

The slop detector also works from the terminal or CI, no API key:

```
npx impeccable detect src/
npx impeccable detect http://localhost:3000
```

Scan your running dev server URL too: contrast and tiny-text rules only run on a rendered page.

## A prompt to chain it all

If you'd rather describe it once:

```
Run the Impeccable loop on [screen/component]:
1. /impeccable critique it and show me the ranked list.
2. Fix the top 3 issues with the right steering commands, one at a time, and show me what changed after each.
3. /impeccable polish it.
4. /impeccable audit it. Fix all P0 and P1 findings, list P2/P3 for me.
Don't touch other screens. Keep the brand colours and fonts in DESIGN.md.
```

## Common mistakes

- **Running it on the whole app at once.** You'll get shallow, generic notes. One section reviewed closely beats a page at a glance.
- **Skipping `init`.** Without PRODUCT.md the critique doesn't know who the product is for, so advice gets generic.
- **Saying no to the hook.** Then the detector only runs when you remember it. The hook catches slop as it's written.
- **Ignoring the audit.** A pretty page with P0 accessibility problems still fails real users.
- **Fighting a brand font flag.** If Inter *is* your brand font, allow it: `npx impeccable ignores add-value overused-font Inter --reason "Brand font"`.

## Links

- [Impeccable on GitHub](https://github.com/pbakaus/impeccable)
- [Docs for every command](https://impeccable.style/docs)
