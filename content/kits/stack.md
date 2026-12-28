---
order: 26
key: "STACK"
art: "terminal"
title: "Fix your coding agent's 4 bad habits"
topic: "Coding agents"
summary: "Four free add-ons, the exact install commands for Claude Code, and how to tell each one is working."
name: "Four agent add-ons"
what: "Free add-ons that each fix one bad habit."
problem: "My agent repeats its mistakes."
fix: "Four bad habits, fixed one by one."
time: "20 min"
needs: ["Claude Code (most also work in Cursor/Codex)", "Node.js", "Python 3.11+ for Graphify"]
---

## The 4 habits and their fixes

| Bad habit | Fix | What it does |
| --- | --- | --- |
| You ask for a small change, it rewrites half the project | **[Karpathy-inspired CLAUDE.md](https://github.com/multica-ai/andrej-karpathy-skills)** | 4 rules: think first, keep it simple, surgical changes, define success |
| It searches your code one file at a time | **[Graphify](https://github.com/Graphify-Labs/graphify)** | Turns your repo into a knowledge graph the agent can query |
| It loses track as tool output floods its memory | **[Context Mode](https://github.com/mksglu/context-mode)** | Runs tools in a local sandbox so only the useful part reaches the context |
| The UI it builds looks AI-made | **[Impeccable](https://github.com/pbakaus/impeccable)** | Critique, polish and audit commands that catch design slop |

Install one at a time and use it for a day before adding the next. That way you know what helped.

## 1. The 4 rules (2 minutes)

Inside Claude Code:

```
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
```

Prefer a plain file? Paste this into your project's `CLAUDE.md`:

```
## How to work in this repo
1. Think before coding: state your assumptions. If something is unclear, ask instead of guessing. If there's a simpler approach, say so.
2. Simplicity first: write the minimum code that solves the problem. No extra features, abstractions or config I didn't ask for.
3. Surgical changes: touch only what the task needs. Match the existing style. If you notice unrelated dead code, mention it, don't delete it.
4. Goal-driven: before you start, define what "done" means (e.g. a passing test or a specific behaviour), then loop until it's true and show me the proof.
```

**Working if:** it asks a clarifying question on vague tasks, and diffs get smaller.

The rules are based on Andrej Karpathy's public observations about AI coding. He didn't make the repo.

## 2. Graphify (5 minutes)

Needs Python 3.11+ and `uv` (or `pipx`):

```
uv tool install graphifyy
graphify install
```

(For Cursor: `graphify cursor install`. For Codex: `graphify install --platform codex`.) Then ask your agent to build the graph for the repo and use it when answering "where is X handled?" questions.

**Working if:** questions about how parts connect get answered without the agent opening 30 files.

## 3. Context Mode (5 minutes)

Needs Node 24.15+. In your terminal:

```
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
```

Their README reports up to 99% fewer bytes of raw tool output in context. Big logs, test output and search results get processed in a sandbox and only the summary reaches the agent.

**Working if:** long sessions (test runs, big logs) stop ending in "I've lost track". Note: its licence is source-available (ELv2), not open source. Fine for personal use; read it before building a product on it.

## 4. Impeccable (5 minutes)

```
npx impeccable install
```

Reload, then `/impeccable init`, then `/impeccable critique <one screen>`. Full walkthrough in the **[POLISH kit](/kits/polish)**.

## Common mistakes

- **Installing all four at once.** If something gets worse you won't know which one did it.
- **Rules in CLAUDE.md that contradict each other.** If you already have rules, merge them; don't stack a second "how to work" section.
- **Expecting Graphify to help on tiny projects.** Under ~50 files the agent can just read everything. It shines on big repos.
- **Forgetting to restart the agent** after installing a plugin. New plugins load on start.
- **Treating star counts as proof.** Use each tool for a day on real work and keep only what helps.

## Links

- [Karpathy-inspired guidelines](https://github.com/multica-ai/andrej-karpathy-skills)
- [Graphify](https://github.com/Graphify-Labs/graphify)
- [Context Mode](https://github.com/mksglu/context-mode)
- [Impeccable](https://github.com/pbakaus/impeccable)
