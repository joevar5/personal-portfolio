---
order: 50
key: "TOKENS"
art: "gauge"
title: "See where your Claude Code tokens went, and pick three habits to change"
topic: "AI costs"
summary: "A few ccusage commands that show token use by day, session and month, plus a prompt that turns the numbers into three habits to change."
name: "Token usage report"
what: "ccusage reads your local usage files."
problem: "Where did all my tokens go?"
fix: "See the costly sessions and fix the cause."
time: "10 min"
needs: ["Claude Code, used at least once", "Node.js (for npx)"]
---

## What it does

[ccusage](https://github.com/ryoppippi/ccusage) is a free tool by ryoppippi. It reads the usage files that Claude Code keeps on your computer and adds up your **tokens** (the small chunks of text a model reads and writes). It shows them by day, session or month, with an estimated price.

## Set it up

There is nothing to install: `npx` downloads and runs it. Official releases send a small anonymous usage ping once a day, without your token counts, project names or prompts. To turn it off, see the [telemetry page](https://ccusage.com/guide/telemetry):

```
npx ccusage@latest telemetry disable
```

## The commands to copy

The word `claude` matters. Without it, ccusage also adds in other coding agents it finds on your computer.

```
npx ccusage@latest claude daily
npx ccusage@latest claude session
npx ccusage@latest claude monthly
npx ccusage@latest claude blocks --active
```

`blocks` groups use into 5-hour billing windows, and `--active` shows the current one with a forecast. The old `blocks --live` view is gone.

| Column | What it means |
| --- | --- |
| Input | New text sent to the model |
| Output | Text the model wrote back |
| Cache Create | Text saved so it can be reused |
| Cache Read | Saved text sent again, at a lower price |
| Cost (USD) | An estimate from token counts and list prices |

**The cost is not your bill.** On a Pro or Max subscription you are not charged per token. Use it to compare sessions.

Claude Code deletes old session files after 30 days by default ([data usage](https://code.claude.com/docs/en/data-usage)), so monthly totals may not go back far. If your files are not in the usual place, set `CLAUDE_CONFIG_DIR` to the folder.

### Then get three habits to change

Save the numbers to a file:

```
npx ccusage@latest claude session --json > usage.json
```

The file holds project folder names, so check it before you share it. Then ask your agent:

```
Read usage.json. It is ccusage output: one entry per Claude Code session. Do not change any files.

1. List the 5 most expensive sessions, with cost, models and the share of tokens that were cache reads.
2. Suggest exactly 3 habits for me to change. For each: the sessions that show it, what to do instead, and a command or setting if there is one.
3. Mark anything you are guessing. The file has token counts only, not what I was doing, so ask me before assuming.
```

## What good looks like

This is from a small, made-up usage folder, not real work:

```
Session          | Models     | Total Tokens | Cost (USD)
one-long-chat    | sonnet-4-5 |   10,999,769 |      $5.75
rename-files     | opus-4-1   |      364,872 |      $1.45
fix-checkout-bug | sonnet-4-5 |      330,198 |      $0.30
write-tests      | haiku-4-5  |      598,700 |      $0.16
```

Two things stand out. One long chat is most of the cost, and almost all its tokens are cache reads: the same history sent again and again. The file renaming used a large model for a small job.

## Ask next

```
Take the most expensive session. What could have made it smaller: starting a new chat sooner, or a cheaper model? Say which parts are guesses.
```

```
Write three short lines for my CLAUDE.md based on those habits. Show them to me first and do not edit the file yet.
```

```
Compare this week's usage.json with [last week's file]. Did the three habits change anything?
```

## Common mistakes

- **Reading the dollar figure as money spent.** It is an estimate.
- **Leaving out `claude`.** Your totals then mix several tools.
- **Judging by total tokens alone.** Cache reads are much cheaper than output, so check the cost column too.
- **Changing five things at once.** Change three or fewer, then measure again in a week.
