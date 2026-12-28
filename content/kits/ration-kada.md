---
order: 53
key: "RATION"
art: "terminal"
title: "Ration Kada: one command that puts Claude Code on a budget"
topic: "AI costs"
summary: "Five small files for Claude Code. One command turns saving on for the chat and shows what is really being used. Another turns it off."
name: "Ration Kada"
what: "My on and off switch for saving tokens in Claude Code."
problem: "Claude reads my whole project for a tiny fix."
fix: "Small jobs stay small. One command, on or off."
time: "10 min"
needs: ["Claude Code"]
---

## What it does

A *ration kada* is a ration shop: you take what you need, and no more. This is the same idea for tokens, the units AI use is measured in.

It's the setup I use in Claude Code:

- **A rule** that says who does the work. Claude plans and checks. Bigger jobs go to cheaper helpers.
- **Two helpers:** a `builder` on Sonnet for big pieces, and a `helper` on Haiku for tiny ones.
- **Two commands:** `/ration-kada-active` turns saving on, and `/ration-kada-offline` turns the setup off.

## Set it up by pasting one message

Paste this into Claude Code. It makes the files for you and asks before changing anything you already have.

````
Set up "Ration Kada" for me in my personal Claude folder (~/.claude). If a file already exists, show me what is in it and ask before you change it. Never overwrite CLAUDE.md: only add to the end.

1. Add this to ~/.claude/CLAUDE.md:

# Who does the work
- You plan the work, split it into clear pieces and check every result.
- Big building work goes to the `builder` agent.
- Tiny, clear jobs go to the `helper` agent: rename, sort, format, collect, check a list.
- Do it yourself when it takes only a few steps. Handing over a small fix costs more than the fix.
- Keep the hard parts: decisions, design and difficult bugs.
- A worker cannot see this chat. Every brief says the goal, the exact files, the rules and what "done" looks like.
- Two workers never change the same file.
- Open the changed files and run the test yourself before you tell me that it is done.

2. Create ~/.claude/agents/builder.md:

---
name: builder
description: Builds one clearly described piece of work, such as a feature, a page or a script. Use it for building work that takes more than a few steps.
model: sonnet
---
You build one piece of work from a brief.
- Do exactly what the brief asks. Do not add extras.
- Read only the files that the brief names and what they need to work.
- If something is missing, stop and say what you need.
- Test what you built before you report.
- Report in at most 10 lines: what you made, which files changed, how you tested it, what is still open.

3. Create ~/.claude/agents/helper.md:

---
name: helper
description: Does tiny, clear jobs fast, such as renaming, sorting, formatting or checking a list. Not for decisions and not for building.
model: haiku
---
You do one tiny job from a brief.
- Do only that job. Change nothing else.
- Never delete a file unless the brief says so.
- If the job needs a decision, stop and hand the question back.
- Report in at most 5 lines.

4. Create ~/.claude/commands/ration-kada-active.md:

---
description: Turn cost saving on for this chat and show what is loaded and used
---
If /ration-kada-offline was used earlier in this chat, it is now cancelled.
Do not open files or run tools for this check. Answer only from this chat, as one table with columns: part, loaded (yes/no), actually used in this chat.
Parts: the "Who does the work" rule, the builder agent, the helper agent.
Count only real agent calls you can see in this chat. If a part was not used, say "not used". Then name the model you are.

Follow these for the rest of this chat, until I run /ration-kada-offline:
- Read only the files and lines the task needs. Never read the whole project.
- Do small jobs yourself. Use builder only for big building work and helper only for bulk tiny jobs, because each agent costs extra.
- Keep replies short. Do not paste whole files back to me.
- Do only what I asked. Offer extras in one line.
- When a task is finished, remind me to type /clear before the next one.
- If this task does not need the model you are, say so once, so I can switch to a cheaper one.
End with one line confirming that cost saving is on.

5. Create ~/.claude/commands/ration-kada-offline.md:

---
description: Turn the cost saving setup off for this chat
---
For the rest of this chat, until I run /ration-kada-active:
- Ignore the "Who does the work" rule and the cost saving rules.
- Do the work yourself. Do not call the builder or helper agents unless I ask for one by name.
Change no files. Confirm in one line.

When you are done, list the files you made or changed.
````

Then start a **new chat**, so Claude Code loads the new files.

## Use it

| When | Type |
| --- | --- |
| You start a normal task | `/ration-kada-active` |
| You want Claude to do everything itself, with no helpers | `/ration-kada-offline` |
| One task is done and the next is different | `/clear` |

## Check it's working

After `/ration-kada-active` you should see a small table with each part, whether it's loaded, and how often it was used in this chat. In a new chat, "not used" is the right answer.

If a part says "no" under loaded, start a new chat. If it still says no, ask Claude to check that the five files are in the right folders.

To see if it saves you anything, compare a few similar days with [Where did my tokens go?](/kits/token-usage/).

## Add two more parts

My own version also uses these two free tools:

- **[Ponytail](https://github.com/DietrichGebert/ponytail)** asks for the smallest change that fully works, so there is less code to write and read.
- **[ICM](https://github.com/RinDig/Interpretable-Context-Methodology)** sorts a project into numbered step folders, so Claude opens only the files one step needs.

If you add them, put their names in the "Parts" line of the active command so the table shows them too.

## Common mistakes

- **Using helpers for everything.** Each helper starts with no memory of your chat, so a small fix can cost more when it's handed over.
- **Never clearing the chat.** A long chat is sent again with every message. Type `/clear` between tasks.
- **Expecting a hard limit.** These are instructions, not a lock. Claude can miss one, so remind it when it does.
- **Leaving it on for difficult work.** For a hard bug or a big decision, use your strongest model and let it read what it needs.
