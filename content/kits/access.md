---
order: 27
key: "ACCESS"
art: "checklist"
title: "The accessibility pass to run before every client handoff"
topic: "Launch"
summary: "A 10-minute manual check anyone can do, the free agent skills that automate the rest, and a prompt that fixes what they find."
name: "Accessibility pass"
what: "A 10-minute check, then an agent for the fixes."
problem: "Can everyone use the site I built?"
fix: "Checked by hand, then fixed by the agent."
time: "10 min manual + 20 min with the agent"
needs: ["The site running (local or live)", "Claude Code", "Cursor or Codex", "Node.js"]
---

## The 10-minute manual pass (no tools)

Do this on every site before you hand it over:

1. **Tab through the page.** Can you always see where you are? If the focus ring vanishes, keyboard users are lost.
2. **Use the whole flow without a mouse**: menu, forms, modals, checkout. Can you open *and close* everything with keyboard (Esc closes modals)?
3. **Look at form fields.** Does each have a visible label? A placeholder isn't a label: it disappears when you type.
4. **Submit a form empty.** Does the error say *what* to fix and *where*, in words (not just red)?
5. **Zoom the browser to 200%.** Does anything overlap, cut off or need sideways scrolling?
6. **Check contrast** of light grey text and text on images or coloured buttons.
7. **Turn on "reduce motion"** in your OS. Do big animations calm down?

## Automate it with agent skills

Design engineer Jakub Krehel open-sourced **[a set of interface skills](https://github.com/jakubkrehel/skills)** (MIT) for coding agents. Install all of them:

```
npx skills add jakubkrehel/skills
```

| Skill | Checks |
| --- | --- |
| **better-accessibility** | Keyboard, focus, ARIA, forms, motion and zoom, each failure mapped to the WCAG 2.2 criterion it breaks |
| **better-colors** | Measures contrast |
| **better-writing** | Labels, error messages, empty states |
| **interface-review** | Scans your branch or pull request for anything you broke or made worse |

## The handoff prompt

```
Run an accessibility pass on this site before client handoff, using the better-accessibility, better-colors and better-writing skills.

1. Audit every page and component. Report a table: issue, page/file, WCAG 2.2 criterion, severity (blocker / serious / minor), and the fix.
2. Fix blockers and serious issues one at a time. Don't change the visual design beyond what the fix needs (e.g. darken a grey just enough to pass contrast).
3. Rewrite unclear labels, error messages and empty states in plain language.
4. At the end, list anything that needs a human decision (e.g. brand colour fails contrast) and a short summary I can send the client.
```

Then, every time you change the site later:

```
Use interface-review on this branch. What did my changes break or make worse for accessibility or UI quality?
```

## What to tell the client

Keep it honest: *"We ran an accessibility review against WCAG 2.2 AA and fixed the issues found: keyboard navigation, focus visibility, form labels, contrast and error messages."* Don't promise legal compliance: automated tools and a quick pass catch most issues, not all.

## Common mistakes

- **Removing focus outlines** because they "look ugly". Style them instead (`:focus-visible`).
- **Placeholder-only forms.** Always a visible label.
- **"Click here" links and icon-only buttons with no name.** Screen readers read them as meaningless.
- **Errors shown only in red.** Colour-blind users miss them. Add text and an icon.
- **One pass, then never again.** The interface-review check after every change is what keeps it accessible.

## Links

- [Jakub Krehel's skills](https://github.com/jakubkrehel/skills)
- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAVE checker](https://wave.webaim.org/) (free browser scan)
