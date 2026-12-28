---
key: "FACTORY"
art: "checklist"
title: "Software Factory: make a coding agent prove its work"
topic: "Coding agents"
summary: "A workflow where a change is only marked ready when every requirement has evidence: the command that was run and what it printed."
name: "Software Factory"
what: "A workflow that makes a coding agent prove its work."
problem: "The agent says it's done. Is it?"
fix: "Every requirement comes with proof."
time: "Pilot"
needs: ["Mac or Linux", "A coding agent", "Git", "Python 3.9 or later"]
own: true
---

## The problem

A coding agent says it is done. This makes it show proof.

You type a feature or a bug. You get back a branch or a pull request, and it is only marked ready when every requirement has evidence: the exact command that was run, and what it printed, for that exact version of the code. A script checks this, not the agent that wrote the code.

## When to use it

- **Use it for** changes you would want reviewed: features, bug fixes, anything touching data or security.
- **Skip it for** typos, experiments and questions. It takes longer and costs more, because it checks.

## Status

**Pilot.** The script is well tested. The agents have been through one real job so far, and there is no measured comparison with a plain agent yet.

## Which agents work

It works with agents that can read files and run commands, such as IBM Bob, Claude Code, Codex, Gemini CLI, OpenCode, GitHub Copilot CLI and Cursor. Only IBM Bob has run a real job, with the version before this one. The others have only been checked to find the skill, or not at all.

## Get it

The public repository is not published yet: `[repository address]`
