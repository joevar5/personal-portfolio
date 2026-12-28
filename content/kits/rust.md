---
order: 8
key: "RUST"
art: "gauge"
title: "Let AI rewrite a slow part of your app in Rust, and prove it still works"
topic: "Coding agents"
summary: "Paste two messages into the Claude or Codex app. It rewrites one slow part of your app in Rust and proves it still works the same. You only click Allow."
name: "Rust Anything"
what: "A free checker for code that AI rewrites in Rust."
problem: "One part of my app is slow."
fix: "Rewritten in Rust, with the same results."
time: "30-60 min for a first try"
needs: ["The Claude desktop app (paid plan) or the ChatGPT desktop app with Codex", "Your project in a folder on your computer", "A free afternoon, this one is advanced"]
---

## What this kit does

Rust is fast and light on memory, but hard to write by hand. AI agents can now write it for you. The real risk is different: **you get back code you can't read, so how do you know it does the same thing as before?**

[Rust Anything](https://github.com/erkamyaman/rust-anything) is a free, open-source checker for exactly that. It works in three moves:

1. **Record**: it runs your original code and saves the inputs and what came out.
2. **Rewrite**: you, Claude Code or Codex move **one piece** to Rust.
3. **Replay**: it feeds the same inputs to the Rust version and shows every place the two differ.

It runs on your own machine. No account, no telemetry. It works with projects written in TypeScript/JavaScript, Python, Go, Ruby, Java, C, C# and PHP.

This kit gets you from zero to one checked piece, with a prompt that keeps the AI honest.

## Is this for you? Check first

Most apps built with AI are slow because of big images, slow pages or a waiting database. Rust fixes none of those. Start with [the speed kit](/kits/speed) if that sounds like you.

Use this one if a part of your app **does heavy work**: big calculations, large files, long lists. Not sure? The prompt in Step 3 checks that first and tells you to stop if Rust won't help.

## Step 1: Make a copy and open it in the app

Copy your project's folder and add "rust test" to the name. You'll only work in the copy, so your real app can't break. If your project connects to a live database, tell the app that in Step 3 so it never touches it.

**Claude desktop app:** click the **Code** tab, choose **Local** under the message box, then **Open folder** and pick the copy. This needs a paid Claude plan.

**Codex:** open the ChatGPT desktop app, pick **Codex** in the product selector, then open the same folder.

> This is not possible in a normal Claude chat or inside Lovable. The checker has to run on your own computer. If your project lives in Lovable or Replit, connect it to GitHub there first, then ask the Claude or Codex app to download it for you.

## Step 2: Let the app install everything

Paste this and click **Allow** when it asks:

```
Please install this and set it up for me: https://github.com/erkamyaman/rust-anything

I'm not technical, so do everything yourself. If something else is missing, tell me what it is and how big, then install it after my OK.
Don't change my project yet. Run the tool's own self-test with one good and one fake rewrite, and tell me if it caught the fake.
```

**You should see** that the fake rewrite was refused and the good one passed. If so, open a new chat in the same folder and go on.

On Windows this can take longer, because Rust also needs a free Microsoft download. The app will give you the link and tell you which box to tick.

## Step 3: Paste the main message

Stay in the copy of your project. Fill in the brackets and paste it. If you don't know an answer, write "not sure, find out for me".

```
Use Rust Anything to move ONE slow part of this project to Rust, and prove it still works the same.

My project: [what it is]
What feels slow, and what I click when it happens: [for example the totals page]
This is a copy of my project, with [no database / a test database / a live database, so don't touch it].

I'm not technical. Do everything yourself and explain it in plain words.

1. First check whether that part is really calculating, or just waiting for a database or website. If it's waiting, stop and tell me: Rust won't help.
2. Tell me which one part you'd move and why. Wait for my OK.
3. Record how the original behaves, rewrite only that part, then compare the two. If they differ, fix the Rust. Never change the recording or the checker to make it pass, and never accept a difference without asking me.
4. Try inputs the recording missed, then time both versions. If Rust isn't clearly faster, tell me not to switch.
5. Ask me before you switch it on, and tell me how to switch back.

At the end, tell me: how many cases matched, the time before and after, and what was not tested.
```

**Why the prompt is built this way:** checking first stops the AI from rewriting things that were never slow. "Never change the recording" closes the easiest way to cheat. The timing step is there because some rewrites come out slower.

## How to check it worked

Paste this when it says it's finished:

```
Show me the proof, in plain words:
1. How many recorded cases matched, exactly as the checker reports it (for example "2/2 cases match").
2. Whether the final check passed.
3. The time before and the time after.
4. What was NOT tested.
5. How to switch back to the original. Switch back once now, show me the app still works, then switch it on again.
```

- **All cases should match.** Anything less means it isn't done.
- **The new time should clearly be lower.** If it's about the same, keep your original.
- **Use the app yourself** for five minutes, especially the part that changed.

Only bring the change into your real project once you're happy. Say: "List every file you changed, and move only those into my real project after I say yes."

## Common mistakes

- **Rewriting everything at once.** Move one piece, pass the check, then the next. A big-bang rewrite is how apps break quietly.
- **Trusting "it compiles".** Compiling proves nothing about behaviour. In the project's own example, a wrong rewrite compiled fine and still returned the wrong answer for `"a@b"`.
- **Recording against real data.** Recording runs your real code. Use a copy and a test database. For extra safety, tell the app to "record in sandbox mode".
- **Reading a pass as a guarantee.** A pass means the Rust matched everything that was recorded and tried. Inputs nobody tested can still behave differently.
- **Moving the part that waits.** If your app is slow because it waits on a database or another service, Rust won't help. The prompt checks this first, so listen to it.
- **Letting the AI "accept" differences.** If the agent offers to mark a difference as known so the check goes green, say no and ask why it differs.
- **Skipping the human review.** Read the report and the differences yourself before anything goes live.

## Honest catches

- **The speed numbers are the project's own tests.** The headline Prettier result (128.6 s down to 6.9 s over 2,360 files) started a new process for every file, so most of the gain came from skipping the start-up time. Warmed up, the same files were about 7x faster. And 7.9% of the recorded Prettier runs still fell back to the original code.
- **Not everything gets faster.** In their Maskito test one piece ran at about half the speed of the JavaScript, and another at about three quarters. Measure your own.
- **Language support differs.** TypeScript/JavaScript, Python, Go, Ruby, Java, C, C# and PHP were checked on real projects. Kotlin, PowerShell and Swift were only tested on the tool's own small examples.
- **It's free and MIT licensed**, made by Erkam Yaman. There is no Rust Anything coin or token: anything selling one is a scam.

## Links

- GitHub: [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything)
- Docs: [rustanything.ai](https://rustanything.ai/)
- A tiny first rewrite you can follow without an agent: [first-port example](https://github.com/erkamyaman/rust-anything/blob/main/docs/examples/first-port.md)
