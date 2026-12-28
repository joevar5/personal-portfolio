---
order: 29
key: "CONTEXT"
art: "page"
title: "Stop your agent forgetting halfway through a session"
topic: "Coding agents"
summary: "Why it happens, how to install Context Mode, and 6 free habits that keep your agent's context clean even without it."
name: "Context Mode"
what: "Keeps your agent's memory from filling up."
problem: "It forgot what we decided an hour ago."
fix: "More room, so it remembers for longer."
time: "10 min"
needs: ["Claude Code (or another supported agent)", "Node.js 24.15+ for Context Mode"]
---

## Why your agent "gets dumber"

It isn't getting dumber, it's running out of room. Every file it reads, command it runs and page it opens dumps raw output into its **context window** (its working memory). One browser snapshot can be tens of KB. The window fills, gets **compacted** (summarised), and the agent forgets what you decided an hour ago.

## Fix 1: Context Mode

**[Context Mode](https://github.com/mksglu/context-mode)** runs those tools in a local sandbox, keeps the full output in a SQLite index on your machine, and hands the agent only the part it asks for. Their README reports cutting big tool outputs by around 98-99% (e.g. 315 KB → 5.4 KB in their test). After compaction it restores a small snapshot of where you left off.

Install in Claude Code (from your terminal):

```
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
```

Needs Node 24.15+. On Windows also install Git for Windows. It works with Codex, Gemini CLI, OpenCode, Copilot CLI and more: each has its own install block in the README.

**Licence:** free to use, source-available (ELv2), not open source. Read it before building a product on top.

## Fix 2: Habits that work with any agent

1. **One task per chat.** Finished a feature? Start a new chat with a 5-line summary.
2. **Ask for summaries, not dumps:** "Run the tests and show me only the failures" instead of "run the tests".
3. **Point at files, don't paste them:** "Read src/auth.ts lines 40-90" beats pasting the whole file.
4. **Compact on purpose** before a new phase: `/compact focus on the decisions about the payment flow`.
5. **Write decisions down:** keep a `NOTES.md` or put lasting rules in CLAUDE.md so they survive compaction.
6. **Watch the meter:** a status line with context % tells you when you're near the edge (see the **[STATUS kit](/kits/status)**).

## A prompt for long sessions

Paste at the start of a big task:

```
This will be a long session. To keep your context clean:
- When you run commands or tests, report only what matters (failures, key numbers), not full logs.
- Read only the parts of files you need.
- After each milestone, append a 3-line summary of decisions to NOTES.md.
- If you notice you're losing track, tell me and suggest we compact or start fresh with NOTES.md.
```

## Common mistakes

- **Pasting entire logs or files** into chat. Give a path and ask for the relevant part.
- **One mega-chat for a whole week.** Fresh chats with good notes are faster and more accurate.
- **Relying on the agent to remember decisions.** If it matters, it goes in a file.
- **Calling Context Mode open source** in your own posts. It's source-available.

## Links

- [Context Mode on GitHub](https://github.com/mksglu/context-mode)
