---
order: 60
key: "KEYS"
art: "terminal"
title: "Check your project and its git history for leaked API keys"
topic: "Safety checks"
summary: "Scan your folder and every commit with Gitleaks, without printing the keys, then stop new ones before they are committed."
name: "Leaked key check"
what: "A redacted secret scan and a commit check."
problem: "Did I just push my API key?"
fix: "Find leaked keys and block the next one."
time: "10 min"
needs: ["git", "Gitleaks", "A project folder"]
---

## What it does

**Already pushed a key? Revoke it and make a new one at the provider first.** Deleting the file or the commit is not enough, because clones, forks and cached pages may still hold it. Clean the history afterwards.

[Gitleaks](https://github.com/gitleaks/gitleaks) looks for keys, tokens and passwords in your files and in your git history (every past commit). With `--redact` it hides the values it finds. Its maker says it is feature complete and will get security fixes only; new work goes into [Betterleaks](https://github.com/betterleaks/betterleaks).

## Set it up

On a Mac, run `brew install gitleaks`. For other systems, download it from the [releases page](https://github.com/gitleaks/gitleaks/releases).

## The commands to copy

Run these inside your project. The first reads the files on disk, including ones git ignores. The second reads your commit history.

```
gitleaks dir . --redact --verbose
gitleaks git . --redact --verbose
```

Older guides use `detect` and `protect`. These still run but are hidden from the help since version 8.19.0.

To check every commit before it happens, save this as `.git/hooks/pre-commit`. If that file already exists, add only the second line to it.

```
#!/bin/sh
gitleaks git --pre-commit --staged --redact --verbose
```

Then run `chmod +x .git/hooks/pre-commit`. This folder is not shared through git, so each person adds their own.

Or let a coding agent (an AI that can run commands in your project) do the sorting:

```
Check this project for leaked secrets.
1. Run: gitleaks dir . --redact --verbose --no-color
2. Run: gitleaks git . --redact --verbose --no-color
Never print, copy or guess a secret value. Do not open or cat a flagged line, show a diff or run git log -p.
Sort each finding into "likely real", "likely false alarm" or "I need you to look", using the rule name, file path, commit and variable name. Show a table with those columns and your reason.
For each likely real one, tell me which provider's page I should use to revoke it.
Do not edit files, rewrite history, commit or push.
```

## What good looks like

From a small test project with one fake token, committed and then deleted. The history scan still found it (some lines cut):

```
Finding:     const token = "REDACTED";
Secret:      REDACTED
RuleID:      github-pat
File:        config.js
Line:        1
Commit:      0de3aa55bc53dffe639927e3a4947d5947bc814a

WRN leaks found: 1
```

The folder scan also found a copy in an ignored `.env` file, which was never committed. That one is where a key should live, so it is not a leak. With the hook in place, trying to commit the fake token stopped with `leaks found: 1`.

A clean run ends with `no leaks found`. That means no rule matched, not that no secret exists.

## Follow-up prompts

```
I have revoked the key. Show me where the code reads it and change it to read from an environment variable. Make sure .env is in .gitignore. Show the diff and wait for my yes.
```

```
Plan how to remove [file path] from git history, following GitHub's guide on removing sensitive data. List what breaks for other people and forks. Do not run anything.
```

```
For each false alarm, show the line to add to .gitleaksignore (the finding's Fingerprint). Wait for my yes before writing it.
```

## Common mistakes

- **Cleaning history before revoking.** The old key keeps working until the provider cancels it. See [GitHub's guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- **Leaving out `--redact`.** The key is then printed in your terminal and any chat or log that reads it.
- **Scanning only the files.** A deleted key is still in history.
- **Saving the report into the repository.** Keep it out of git.
- **Skipping the hook** with `git commit --no-verify` to save time.
