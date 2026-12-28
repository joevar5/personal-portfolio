---
order: 15
key: "RULER"
art: "page"
title: "One rules file for every coding agent you use"
topic: "Coding agents"
summary: "Set up Ruler in 3 commands so Claude Code, Cursor, Copilot and Codex all read the same rules and MCP servers, plus a starter rules file."
name: "Ruler"
what: "Write your rules once, for every coding agent."
problem: "Each agent has a different rules file."
fix: "One file, and every agent reads it."
time: "10 min"
needs: ["Node.js", "Two or more coding agents", "A project folder"]
---

## The problem

You wrote great rules in CLAUDE.md. Then Cursor has never seen them, Copilot reads its own file, Codex reads AGENTS.md. You copy-paste, and a week later the copies don't match.

**[Ruler](https://github.com/intellectronica/ruler)** (free, MIT): write rules once in a `.ruler/` folder, and it generates the right file for each of 30+ agents. (Independent project, not made by any agent vendor.)

## Step 1: Create the rules folder

In your project:

```
npx @intellectronica/ruler init
```

This makes `.ruler/` with a starter rules file and `ruler.toml` (settings). Write your rules in plain Markdown inside `.ruler/`. You can split them into several files (e.g. `coding.md`, `design.md`).

(Prefer it installed? `npm install -g @intellectronica/ruler`, then just `ruler init` / `ruler apply`. Check the README for the current package name.)

## Step 2: Apply to every agent

```
npx @intellectronica/ruler apply
```

It writes your rules into each enabled agent's file (CLAUDE.md, AGENTS.md, Cursor rules, Copilot instructions, and more). Useful options: target specific agents only, or do a dry run first (see `--help`).

**Generated files are git-ignored by default** (Ruler adds them to a managed block in `.gitignore`), so you commit only `.ruler/`. Teammates run `ruler apply` after pulling.

## Step 3: Define MCP servers once (the step people skip)

Add your MCP servers to `ruler.toml` and `apply` copies them into every agent that supports MCP. Example shape:

```
[mcp_servers.context7]
command = "npx"
args = ["-y", "@upstash/context7-mcp"]
```

(Check the README for the exact keys for your version; it can merge with or overwrite existing configs.)

## A starter rules file

Put this in `.ruler/instructions.md` and edit:

```
# Project rules (all agents)

## How to work
- State assumptions and ask if a request is unclear.
- Smallest change that solves the task. Don't refactor unrelated code.
- Define "done" first (test or visible behaviour) and show proof.

## This project
- Stack: [e.g. Next.js 15, Tailwind, Supabase]
- Package manager: [pnpm]. Never use npm or yarn.
- Run [pnpm test && pnpm lint] before saying done.
- UI: use components from /components/ui; never create a duplicate.
- Never edit: [.env*, /migrations (ask first)]
```

## Common mistakes

- **Editing CLAUDE.md directly after setting up Ruler.** Your change gets overwritten on the next `apply`. Edit `.ruler/` instead.
- **Committing generated files.** Keep them ignored; commit `.ruler/` only.
- **Teammates forget `ruler apply`.** Add it to your setup script or a `postinstall`.
- **Huge rules.** Every agent reads them every time. Keep it short and specific.

## Links

- [Ruler on GitHub](https://github.com/intellectronica/ruler)
- Want the rules themselves? See the **[RULES kit](/kits/rules)**.
