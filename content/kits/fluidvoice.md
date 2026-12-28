---
order: 3
key: "ULTRON"
art: "wave"
title: "Set up OpenUltron, a free voice AI for your PC"
topic: "Local AI"
summary: "Give the Claude desktop app one link and a short message, and it installs OpenUltron on your Windows PC for you. With a safe first test."
name: "OpenUltron"
what: "A free voice AI for your Windows PC."
problem: "I have to type everything."
fix: "Say \"Ultron\", ask, and it talks back."
time: "45-90 min"
needs: ["A Windows 10 or 11 PC", "A microphone", "The Claude or Codex desktop app", "A free NVIDIA account"]
---

## What you get

OpenUltron is a free voice AI for your PC. You say "Ultron", ask something, and it talks back. Say "pilot mode" and it moves its own red cursor to click and type in your apps.

| Part | What it does | Where the thinking happens |
| --- | --- | --- |
| Wake word and your voice | Hears "Ultron" and turns speech into text | On your PC |
| Voice ID | Learns your voice and ignores ones it doesn't recognise | On your PC |
| Answers | Replies to questions, reads your calendar and Gmail | A free cloud AI, or a local one |
| "What's on my screen?" | Looks at your screen and explains it | On your PC |
| Pilot mode | Clicks, scrolls and types for you | A free cloud AI by default |

It is similar to Skydive, which OpenAI announced on December 14, 2026 for paid ChatGPT plans. OpenUltron is a separate open-source project, not a copy from OpenAI.

> I have not run this setup on a Windows PC myself. The steps come from the project's own setup guide, checked on December 25, 2026. It's a new project, so the message tells Claude to read the newest guide first.

## Where this works

| Where | Can you do it there? |
| --- | --- |
| Claude desktop app, **Code** tab | Yes. This guide uses it. You need a paid Claude plan. |
| Codex desktop app | Yes. Paste the same message. |
| A normal Claude chat, on the web or in the app | **Not possible.** A chat can't install programs on your PC. Use the Code tab. |
| Your phone | **Not possible for the PC version.** There is a separate Android test version, linked at the end. |
| A Mac | **Only in part.** You get a browser version without pilot mode, so I'd skip it for now. |

## Step 1: Get your free key

OpenUltron needs an AI to think with. NVIDIA gives you one for free, with limits. The key is like a library card: it tells NVIDIA the request comes from you.

1. Open [build.nvidia.com](https://build.nvidia.com) in your browser and create a free account.
2. Search for **Nemotron** and click on a model.
3. Click **Get API Key** and copy it. It starts with `nvapi-`.
4. Paste it somewhere private for now, such as a note on your PC.

> Never paste this key into a chat, not even with Claude. In step 3, Claude opens a small file for you, and the key goes only there.

## Step 2: Open the app

1. Make a new empty folder on your PC, for example `Ultron` inside `Documents`.
2. Open the Claude desktop app and click the **Code** tab in the sidebar. Don't have the app? [Download it here](https://claude.com/download).
3. Under the message box, choose **Local**. Don't pick Cloud, because Claude needs to work on your own PC.
4. Next to it, click **Open folder** and pick your new `Ultron` folder.
5. In the same row, set the permission mode to **Manual**. Claude then asks you before it runs anything.

**Using Codex?** Open the Codex app, choose the same folder as your project, and carry on with step 3.

## Step 3: Paste this message

Change the part in brackets and send it.

```
Please install this on my Windows PC and set it up for me: https://github.com/codeWithNitish01/OpenUltron
Follow its newest setup guide and put it in this folder.

What I want: [just talking / talking and pilot mode]

I'm not technical, so do everything yourself, one step at a time, in plain words.

- It should use my free NVIDIA key directly. Make the key file outside this folder and open it in Notepad so I can paste the key there. Never ask for the key in this chat.
- Add the small backup model that runs on my PC. Tell me its size first.
- Ask before you install, delete or replace anything. Keep it on this PC only, and don't connect my email or calendar.
- Never turn off antivirus or any Windows protection.

At the end, put an Ultron shortcut on my desktop and test with me: it hears "Ultron", it answers, and pressing Esc twice stops it.
```

### What happens next

- Claude asks for your OK before each step. Read the sentence, then approve. Ask "what does this do?" if something is unclear.
- Windows may show its own permission window when a program is installed. Claude should tell you before it appears.
- Notepad opens once. Paste your key after `NVIDIA_API_KEY=`, save, close it, and type "done".
- At the end you have an **Ultron** shortcut on your desktop.

### If you get stuck

Stay in the same conversation and paste this:

```
Something isn't working. I expected: [what you expected]. Instead I see: [what you see].
Find the cause and fix it yourself. Explain it in two plain sentences. Don't show my key, and don't turn off any Windows protection.
```

You can also paste a screenshot. Check first that your key isn't in the picture.

## Step 4: Your first 10 minutes

Double-click the **Ultron** shortcut. Close your email, bank and anything private first. Then try these in order:

| Say this | What you should see |
| --- | --- |
| "Ultron, what time is it?" | An answer almost at once. This one needs no AI. |
| "Ultron, what's the weather?" | A spoken answer. Your key or the local model works. |
| "Ultron, what's on my screen?" | It describes your screen with a model on your own PC. |
| "Ultron, pilot mode. Open Calculator and add 12 and 30." | The red cursor clicks the buttons and you see 42. |

**Test the brake before anything bigger.** Start the Calculator line again and press **Esc twice** while it works. Moving your mouse should stop it too. If it doesn't stop, don't use pilot mode until you've fixed that.

After that, try one small real task. Pilot mode looks at up to 8 screens for each request. On a longer job it stops and asks, and you can say "keep going".

## What leaves your PC

This is from the project's own privacy notes:

- **Stays on your PC:** the wake word, turning speech into text, your voiceprint, and screenshots from "what's on my screen".
- **Goes to the AI you chose:** the text of your request, plus your mail or calendar text when you ask about it.
- **Pilot mode sends** the names of the buttons on your screen. If an icon has no name, it can send one picture of that window.

Want your questions to stay on your PC? Skip step 1 and tell Claude: "Don't use a cloud key, only the backup model on my PC." Answers get slower, about 2 to 3 seconds instead of under 1, by the project's own numbers. Pilot mode uses a cloud AI by default, so leave it off.

**To stop Ultron,** right-click the orb and choose quit. **To update it later,** open the same folder in the Code tab and say: "Read what's new in OpenUltron, tell me in plain words, then update it for me."

## Common mistakes

- **Pasting your key into a chat.** It belongs only in the Notepad file Claude opens.
- **Choosing Cloud instead of Local.** Then Claude works on a computer far away, and nothing gets installed on your PC.
- **Trying pilot mode on real email first.** Start with Calculator.
- **Walking away.** It clicks real buttons and it can click the wrong one. Watch it the first few times.
- **Leaving the browser screen's microphone on.** Then the floating orb goes quiet, because only one of them listens at a time.
- **Expecting unlimited free use.** Free keys have limits. If it stops answering, wait a while or let the local model take over.
- **Skipping updates.** A project this new changes quickly. Update it now and then with the sentence above.

## Links

- [OpenUltron on GitHub](https://github.com/codeWithNitish01/OpenUltron)
- [Claude desktop app](https://claude.com/download)
- [How the Code tab works](https://code.claude.com/docs/en/desktop-quickstart)
- [Codex desktop app](https://developers.openai.com/codex/app)
- [Android test version](https://github.com/codeWithNitish01/OpenUltron/releases/tag/android-v1.0.6-test)
- [Free NVIDIA key](https://build.nvidia.com)
- [OpenJarvis, the Stanford project it builds on](https://github.com/open-jarvis/OpenJarvis)
- [OpenAI's Skydive announcement](https://openai.com/index/meet-skydive/)
