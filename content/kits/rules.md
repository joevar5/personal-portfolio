---
order: 33
key: "RULES"
art: "page"
title: "Four rules that stop your coding agent overdoing it"
topic: "Coding agents"
summary: "The full 4-rule CLAUDE.md, how to install it in 2 minutes, and how to tell it's working."
name: "The 4 rules"
what: "A short rules file that keeps an agent on task."
problem: "I asked for one button. It changed three files."
fix: "It does what you asked, and tests it."
time: "5 min"
needs: ["Claude Code (or Cursor/Codex with an AGENTS.md)", "A project folder"]
---

## The problem

Ask your agent to fix one button and it guesses what you meant, rewrites three files, adds settings nobody asked for, and says "done" without a single test. That's not a dumb model, it's a model with no rules.

Andrej Karpathy wrote publicly about exactly these pitfalls: wrong silent assumptions, overcomplicated code, side-effect edits. Someone turned his observations into **[one CLAUDE.md file with four rules](https://github.com/multica-ai/andrej-karpathy-skills)**. (Inspired by Karpathy, not made by him.)

## Option A: install as a Claude Code plugin

Inside Claude Code:

```
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
```

This applies the rules across all your projects.

## Option B: paste into your CLAUDE.md

Put this in `CLAUDE.md` at the root of your project (for Cursor/Codex, use `AGENTS.md`):

```
## How to work in this repo

1. THINK BEFORE CODING
- State your assumptions before you start.
- If the request can mean two things, show both readings and ask. Don't pick silently.
- If a simpler approach exists, say so and push back.
- If you're confused, stop and name what's unclear.

2. SIMPLICITY FIRST
- Minimum code that solves the problem. Nothing speculative.
- No features, abstractions, config or "flexibility" I didn't ask for.
- No error handling for impossible cases.
- If 200 lines could be 50, rewrite it.

3. SURGICAL CHANGES
- Touch only what the task needs. Don't "improve" nearby code, comments or formatting.
- Match the existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it. Don't delete it.
- Remove only the imports/variables YOUR change made unused.

4. GOAL-DRIVEN EXECUTION
- Before starting, write down what "done" means (a passing test, a specific behaviour I can check).
- Loop until it's true. Then show me the proof, not just "done".
```

## How to tell it's working

Try these three tests the day you add it:

1. **Vague request:** "Make the dashboard better." It should ask what "better" means instead of redesigning everything.
2. **Small fix:** "Change the Save button colour to green." The diff should touch one or two lines.
3. **Bug fix:** "Fix the login error." It should say how it will verify (a test or a repro) and show the result.

## Make it yours

Add 2-3 project-specific rules underneath, for example:

```
5. PROJECT RULES
- Run `npm test` before saying done.
- Never edit files in /legacy without asking.
- Use the existing Button component; never create a new one.
```

Keep the whole file short. Every rule should be one the agent actually broke at least once.

## Common mistakes

- **A 500-line CLAUDE.md.** Long files get skimmed. Four strong rules beat forty weak ones.
- **Rules that fight each other.** "Be thorough" + "keep changes minimal" confuses it. Pick one.
- **Never updating it.** When the agent does something annoying, add one line so it never happens again.
- **Putting it in the wrong place.** Project rules go in the project root `CLAUDE.md`. Personal rules for every project go in `~/.claude/CLAUDE.md`.

## Links

- [The repo with the full guidelines](https://github.com/multica-ai/andrej-karpathy-skills)
- [Claude Code memory docs (where CLAUDE.md files go)](https://code.claude.com/docs/en/memory)
