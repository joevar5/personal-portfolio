---
order: 24
key: "HOOKS"
art: "terminal"
title: "Three Claude Code hooks that make your rules actually run"
topic: "Coding agents"
summary: "Copy-paste settings for auto-formatting, blocking edits to secret files, and reminders after compaction, plus how to test each one."
name: "Claude Code hooks"
what: "Commands that run every time, whatever the AI decides."
problem: "My agent forgets the rules some days."
fix: "The rule runs every single time."
time: "15 min"
needs: ["Claude Code", "jq installed", "Prettier (for hook 1)"]
---

## Why hooks

A rule in your prompt or CLAUDE.md is a **request**: the model usually follows it, and one day it doesn't. A **hook** is a command Claude Code runs at a set moment, *every time*, no matter what the model decides.

Hooks live in settings files:

| File | Applies to |
| --- | --- |
| `~/.claude/settings.json` | All your projects |
| `.claude/settings.json` | This project (commit it to share with your team) |
| `.claude/settings.local.json` | This project, just you (not committed) |

Type `/hooks` inside Claude Code to see what's active. Hooks 1 and 2 need **jq** (`brew install jq` on Mac, `winget install jqlang.jq` on Windows, `sudo apt install jq` on Linux).

## Hook 1: Format every file Claude edits

Add to `.claude/settings.json`:

```
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r '.tool_input.file_path' | xargs npx prettier --write"
          }
        ]
      }
    ]
  }
}
```

After every Edit or Write, Prettier formats that file. Swap in your own formatter (`black`, `ruff format`, `gofmt`) for other languages.

**Test:** ask Claude to add a badly indented function. The saved file comes out formatted.

## Hook 2: Block edits to files that must not change

Create `.claude/hooks/protect-files.sh`:

```
#!/bin/bash
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

PROTECTED=(".env" "package-lock.json" ".git/")

for pattern in "${PROTECTED[@]}"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Blocked: $FILE_PATH is protected ($pattern). Ask the user to change it." >&2
    exit 2
  fi
done
exit 0
```

Make it executable: `chmod +x .claude/hooks/protect-files.sh`, then register it:

```
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/protect-files.sh" }
        ]
      }
    ]
  }
}
```

**Exit code 2** blocks the action, and Claude receives your message as feedback, so it explains instead of retrying blindly.

**Test:** ask Claude to "add a new variable to .env". It should be blocked and tell you why.

## Hook 3: Re-inject your reminders after compaction

Long chats get compacted (summarised), and details get lost. This prints your reminders back in right after:

```
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "compact",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Reminders: use pnpm, not npm. Run pnpm test before saying done. Never edit /legacy.'"
          }
        ]
      }
    ]
  }
}
```

Put your 3-5 most-forgotten rules in the echo. (Combine all three hooks under one `"hooks"` object in the same file.)

## Let Claude set them up

```
Set up three Claude Code hooks in .claude/settings.json for this project, following the official hooks guide:
1. PostToolUse on Edit|Write that runs [prettier / ruff format / ...] on the edited file.
2. PreToolUse on Edit|Write that blocks edits to [.env, lockfiles, .git/, ...] with exit code 2 and a clear message (script in .claude/hooks/).
3. SessionStart with matcher "compact" that echoes these reminders: [your rules].
Check jq is installed first. Merge with any existing settings, don't overwrite them. Then tell me how to test each one.
```

## Common mistakes

- **No jq.** Hooks 1 and 2 silently fail without it. Check with `jq --version`.
- **Forgetting `chmod +x`** on the script.
- **Two `"hooks"` keys in one file.** JSON keeps only one. Merge them into a single object.
- **Exit 1 instead of 2.** Only exit code 2 blocks the tool call and feeds your message back.
- **Treating hooks as a security wall.** They stop accidents, not a determined attacker. Keep real secrets out of the repo anyway.

## Links

- [Claude Code hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Hooks reference](https://code.claude.com/docs/en/hooks)
