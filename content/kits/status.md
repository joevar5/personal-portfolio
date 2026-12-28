---
order: 13
key: "STATUS"
art: "terminal"
title: "A Claude Code status line that shows context, PRs and usage limits"
topic: "Coding agents"
summary: "The one-line way to set it up, a ready script that shows all three, and how to read it so you stop flying blind."
name: "Status line"
what: "A live info bar at the bottom of Claude Code."
problem: "I hit my limit without warning."
fix: "Context, PRs and limits, always in view."
time: "5-10 min"
needs: ["Claude Code", "Optional: jq for the manual script"]
---

## What the status line is

A bar at the bottom of Claude Code that runs a script you choose and shows whatever it prints. Claude Code feeds the script live session data (model, context used, git/PR info, usage limits). It runs locally, so it **costs no tokens**.

## The easy way: describe it in plain English

Inside Claude Code type:

```
/statusline show the model name, a 10-block progress bar of context used with the percentage, the git branch, the open PR number with its review state, and my 5-hour and 7-day usage percentages with when they reset
```

Claude writes the script into `~/.claude/` and updates your settings. Done. To remove it later: `/statusline delete`.

## The manual way: a ready script

Save as `~/.claude/statusline.sh` (needs `jq`):

```
#!/bin/bash
input=$(cat)
model=$(echo "$input" | jq -r '.model.display_name')
used=$(echo "$input" | jq -r '.context_window.used_percentage // 0' | cut -d. -f1)
branch=$(git -C "$(echo "$input" | jq -r '.workspace.current_dir')" branch --show-current 2>/dev/null)
pr=$(echo "$input" | jq -r 'if .pr.number then "PR #\(.pr.number) \(.pr.review_state)" else "" end')
five=$(echo "$input" | jq -r '.rate_limits.five_hour.used_percentage // empty' | cut -d. -f1)
week=$(echo "$input" | jq -r '.rate_limits.seven_day.used_percentage // empty' | cut -d. -f1)

filled=$((used / 10)); bar=""
for i in $(seq 1 10); do [ $i -le $filled ] && bar="${bar}█" || bar="${bar}░"; done

line="$model | $bar ${used}%"
[ -n "$branch" ] && line="$line | $branch"
[ -n "$pr" ] && line="$line | $pr"
[ -n "$five" ] && line="$line | 5h ${five}%"
[ -n "$week" ] && line="$line | 7d ${week}%"
echo "$line"
```

Make it executable (`chmod +x ~/.claude/statusline.sh`) and add to `~/.claude/settings.json`:

```
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline.sh"
  }
}
```

## How to read it

| You see | Do this |
| --- | --- |
| Context **over ~70%** | Finish the current task, then `/compact` or start a fresh chat with a short summary. Big tool outputs fill it fastest. |
| PR **changes_requested** | Ask Claude to read the review comments before doing anything else. |
| PR **approved** | Merge or hand off; stop adding scope. |
| 5h limit **over ~80%** | Save heavy tasks (big refactors, long test loops) for after the reset. |
| 7-day limit climbing fast | Use a smaller model for simple tasks. |

Usage-limit fields only show **if your plan reports them**.

## Common mistakes

- **Script prints nothing.** Run it by hand: `echo '{}' | ~/.claude/statusline.sh`. Missing `jq` or no `chmod +x` are the usual causes.
- **Slow commands in the script** (like calling an API). It re-runs often; keep it fast and local.
- **Cramming in everything.** Three or four things you'll actually act on beat a wall of numbers.
- **Ignoring it.** The point is to glance down before starting a big task.

## Links

- [Claude Code status line docs](https://code.claude.com/docs/en/statusline): every field the script receives.
