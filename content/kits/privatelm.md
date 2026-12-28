---
order: 7
key: "PHONE"
art: "phone"
title: "Turn an old phone into a private, offline AI"
topic: "Local AI"
summary: "The full setup for PrivateLM. Install it safely, pick a model your phone can actually run, then set up offline chat, the phone AI server and the phone cluster, with a test for every step."
name: "PrivateLM"
what: "A free app that runs AI on the phone itself."
problem: "My old phone sits in a drawer."
fix: "A private AI that works offline."
time: "20-40 min"
needs: ["An Android phone (Android 9 or newer)", "Wi-Fi for the first download", "About 3 GB of free storage", "A laptop (only for the server step)"]
---

## What you'll have at the end

**[PrivateLM](https://github.com/orailnoor/cross-platform-llm-client)** is a free, open-source app (MIT licence, about 3,000 stars on GitHub) that runs AI models *on the phone itself*. This kit takes you through all three things from the reel:

1. **Offline chat.** An AI that answers with airplane mode on.
2. **A phone AI server.** Apps on your laptop use the model in your pocket.
3. **A phone cluster.** Several phones share one bigger model.

Do them in that order. Each step ends with a quick test so you know it worked before moving on. Most people only need step 1 to 3, and that takes about 20 minutes.

**Honest expectations before you start:**

- These are small models. Think "handy assistant", not ChatGPT. Great for rewriting, summarising, quick questions and private notes. Weak at hard reasoning and at facts it has to remember.
- The full app is for **Android**. iPhone and iPad work too, but you have to sideload (step 1B), which is fiddly.
- It is not on the Play Store or the App Store. You install it from the developer's GitHub page.

## Before you start: check your phone (2 min)

You need three numbers. Write them down, the next steps use them.

| What | Where to find it | What you need |
| --- | --- | --- |
| Android version | Settings → About phone | 9 or newer |
| RAM (memory) | Settings → About phone (sometimes under "Device care" or "Memory") | 4 GB minimum, 6 GB+ is comfortable |
| Free storage | Settings → Storage | 3 GB free for a small model, 6 GB+ for a medium one |

Old phone from the drawer? Charge it fully, connect it to Wi-Fi and update Android first. Keep it plugged in while models download.

## Step 1: Install the app (Android)

1. On the phone, open the **[Releases page](https://github.com/orailnoor/cross-platform-llm-client/releases)**.
2. Pick your build:
   
   - **Just want offline chat and the server?** Take the newest normal release (1.0.7 at the time of writing) and download `app-arm64-v8a-release.apk`. That is the right file for almost every phone made after 2017. If it refuses to install, use `app-universal-release.apk` instead.
   - **Want the phone cluster too?** Take the release tagged **1.0.7-cluster**. Its file is named as a *test* build, so expect rough edges.
3. Tap the downloaded file. Android asks to "allow installs from this source" for your browser. Allow it, install, then switch that permission back off.
4. Open the app. On first launch it reads your phone's memory and sets the context size and token limits for you. Accept what it suggests.

**Only download from that Releases page.** Never from a random APK mirror: you'd have no idea what was added to it.

**Already have an older version?** Version 1.0.6 changed the app's signing key, so updating from anything older means uninstalling once and reinstalling. That deletes your downloaded models, so you'll download them again.

**Check it worked:** the app opens and shows a Models screen with a list of models to download.

### Step 1B: iPhone or iPad (sideload)

The developers ship an iOS build you install with **AltStore**. You need a Mac or Windows PC running **AltServer**, on the same Wi-Fi as the phone (or connected by cable).

1. Install AltServer on the computer and AltStore on the phone (follow [altstore.io](https://altstore.io)).
2. In Safari on the phone, download the iOS package from the Releases page and unzip it to get the `.ipa` file.
3. In the Files app, tap the `.ipa` → Share → **AltStore**. Sign in with your Apple ID if asked.
4. On iOS 16 and newer, switch on Settings → Privacy & Security → **Developer Mode**.

Catches: sideloaded apps expire every 7 days and AltStore has to refresh them while your computer is on. iPad is the better choice because local models need memory. In a cluster, iPhones and iPads can only join as helpers, they can't lead one.

## Step 2: Pick a model that fits your phone

This is where most people go wrong. A model has to fit in your phone's memory with room to spare. Rule of thumb: **the model file should be no bigger than about half your RAM.**

| Phone RAM | Model size to pick | File size (roughly) | Good for |
| --- | --- | --- | --- |
| 4 GB | around 1B, Q4 | under 1 GB | Short answers, rewriting a message |
| 6 to 8 GB | 2B to 4B, Q4 (a small Gemma or Qwen) | 1.5 to 2.5 GB | Everyday chat, summaries, drafts |
| 12 GB or more | 7B to 8B, Q4 | 4.5 to 5 GB | Better writing and reasoning, but slower |

Reading the names:

- **1B, 4B, 8B** = how many billion "parameters" the model has. Bigger is smarter and slower.
- **Q4** = compressed to 4 bits. Much smaller file, small quality drop. This is the one you want.
- **Q2** = squeezed much harder. Quality falls off a cliff. Skip it, even though the "uncensored" downloads you'll see are often Q2.
- **GGUF** = the file format the app runs. You don't need to do anything with that word.

Download your pick over Wi-Fi, with the phone plugged in.

**Check it worked:** switch on **airplane mode**, then send "Explain what a budget is in 3 bullet points." If it answers, the AI is running fully on the phone. Slow is normal. If the app closes itself, the model is too big: delete it and go one size down.

## Step 3: Make a small model actually useful

Small models drift and ramble unless you give them tight rules. Paste this as the system prompt in the app's settings (or as your first message in a new chat). Fill in the two brackets.

```
You are my offline assistant, running on my phone with no internet.

About me: [one line, e.g. "I run a small salon and write a lot of customer messages"]
Reply language: [English / Hindi / your language]

How to answer:
- Give the answer first. No greeting, no "Sure!", no summary at the end.
- Keep it to 5 bullet points or 80 words unless I ask for more.
- For writing tasks, give ONE finished version I can copy, not options.
- Match the tone I ask for (polite, firm, friendly). If I don't say, use polite and plain.

What you must not do:
- You have no internet. Never claim to look anything up, and never invent links, prices, dates, laws, names or statistics.
- If you are not sure, say "I'm not sure" and tell me what I should check.
- Do not do maths in your head for anything important. Show the steps so I can check them.
- If my request is unclear, ask me ONE short question before answering.
```

Then use it for jobs small models are good at. Copy any of these and swap the brackets:

```
Rewrite this message so it sounds polite but firm. Keep it under 60 words:
[paste message]
```

```
Summarise these notes into 3 bullets and 1 next step:
[paste notes]
```

```
I have a meeting about [topic] with [who]. Give me 5 questions I should ask.
```

```
Explain [thing] like I'm 12, in 4 sentences. Then give one everyday example.
```

```
Here is a draft: [paste]. List the 3 weakest parts, then fix only those.
```

The app can also read PDF and Word files and, on stronger phones, look at photos. Try those once the basics work.

**Check it worked:** ask "What is the price of gold today?" A well-set-up model says it can't know that offline. If it makes up a number, paste the system prompt again in a fresh chat.

### Not sure what to pick? Ask a bigger AI to plan it for you

Paste this into Claude or ChatGPT (while you're online) and it will build a setup plan for your exact phone:

```
You are helping me set up PrivateLM, a free open-source Android app that runs AI
models on the phone itself (GGUF models through llama.cpp). I am not a developer.

My phone: [brand and model, e.g. "OnePlus 7T"]
RAM: [e.g. 8 GB]   Free storage: [e.g. 20 GB]   Android version: [e.g. 12]
What I want to use it for: [e.g. "rewriting customer messages and summarising notes, in English and Hindi"]
I also want (delete what you don't need): the laptop AI server / the phone cluster

Do this, in order:
1. Tell me honestly whether this phone is good enough, and what speed to expect.
2. Recommend ONE model to start with and ONE to try after, by size and quantisation
   (e.g. "about 3B parameters, Q4"). Explain in one line why each fits my RAM.
   The model file must be no bigger than about half my RAM.
3. Give me a 5-step checklist to install and test it, in plain words.
4. Write a system prompt for my use case, under 120 words, built for a small model.
5. List the 3 things most likely to go wrong on my phone and the fix for each.

Rules: do not invent model names, download sizes or benchmark numbers. If you are not
sure a specific model exists in the app's catalogue, describe the size to look for
instead. Ask me one question first if anything above is missing.
Output: short sections with the headings 1 to 5, no long intro.
```

## Step 4 (optional): Use your phone's AI from your laptop

Most people can stop at step 3. This part lets a normal app on your laptop send its questions to the model on your phone.

1. Put the phone and laptop on the same home Wi-Fi.
2. In PrivateLM, load a model, then open the **Server** screen and switch it on.
3. Allow Wi-Fi access. The app makes you set a key, which is just a password. Keep the screen with the address and key open.
4. On the laptop, install [AnythingLLM](https://anythingllm.com/desktop). It's a normal download with a chat window, and PrivateLM's makers name it as one that works.
5. In its settings, find the AI provider (LLM) page and choose **Generic OpenAI**. Fill in the address as `http://<phone-ip>:8080/v1`, using the numbers from your phone's screen, and paste the key. If it asks for a model name, copy the one PrivateLM shows. For the context size, use the number in PrivateLM's settings. If the phone shows a different address, use that one.

**Check it worked:** turn on the server, ask something in AnythingLLM, and watch your phone answer. Keep the phone plugged in with the screen on, because Android puts idle apps to sleep.

**Not working?** Let an app find the problem. Open the Claude desktop app's **Code** tab with **Local** selected (or Codex in the ChatGPT desktop app), pick any empty folder, and paste this:

```
My phone is running an AI server on my home Wi-Fi with the PrivateLM app. Please test it from this computer. I'm not technical, so run the checks yourself.

Address on my phone's screen: [http://192.168.x.x:8080/v1]
Key: [paste the key the app shows]

1. Check whether this computer can reach that address.
2. If it can, send the chat server the message "Say hello in five words" and show me the reply.
3. If it fails, tell me which of these it is, in plain words, and what to tap: different Wi-Fi, phone asleep, Wi-Fi access switched off in the app, wrong address, or wrong key.

Don't change any settings on my computer, and don't save the key anywhere.
```

> A normal Claude or ChatGPT chat can't do this test, because it runs on the internet and can't see your home Wi-Fi. It has to be the desktop app working on your own computer.

When you're done testing, change the key in PrivateLM if you pasted it into a chat.

## Step 5: The phone cluster

This is the one that sounds fake. One **Android** phone is the leader: it loads the model and runs the chat. Other phones join as helpers by scanning a QR code, and each one holds part of a model that is too big for any single phone. Android phones, iPhones and iPads can all be helpers.

1. Install the **1.0.7-cluster** build on every phone (see step 1).
2. Put every phone on the **same Wi-Fi**, plugged in, screens on.
3. On the leader, open the cluster screen and start a cluster. It shows a QR code.
4. On each helper, choose to join and scan the code.
5. Load a bigger model on the leader. The app splits it across the phones based on each one's free memory and speed.

What to expect: the developers' own example is a 26B model spread over four devices at roughly 4 to 5 tokens a second. That is about three words a second, on their hardware, from their own test. A cluster lets you run a **bigger** model, not a faster one. One phone running a model that fits will feel quicker.

**Check it worked:** the leader's cluster screen lists every helper as connected, and a chat on the leader answers. If a helper drops off, the leader looks for it again by itself. Give it a minute before restarting anything.

## Common mistakes and honest catches

- **Picking a model too big for your RAM.** The app crashes, freezes or crawls. Go one size down. This fixes most problems.
- **Thinking "offline" means nothing ever leaves the phone.** Your chats and settings are stored on the phone, and local models don't need internet. But the app includes Firebase (Google) services for notifications, background tasks and crash reports, and it has a cloud mode that sends chats to OpenAI, Anthropic, Google or Kimi if you add a key for them. For real privacy: stay in local mode, and keep airplane mode on when you use it.
- **Chasing "uncensored" models.** They're usually the most heavily compressed files and worse at everything else. Not worth the download.
- **Turning on the server on public Wi-Fi.** Anyone on that network could reach it. Home network only, always with a key, and switch it off when you're done.
- **Trusting it with facts.** Small models make things up confidently. Use the phone for private writing and thinking jobs, and a cloud AI for anything you need to be correct.
- **Leaving "install unknown apps" switched on.** Turn it back off after installing.
- **Expecting an old phone to stay cool.** Running AI is heavy work. The phone gets warm and the battery drains fast. Keep it plugged in and out of the sun, and take the case off for long sessions.
- **Installing the cluster build when you don't need the cluster.** It's a test build. The normal release is the steadier choice for everyday use.

## Quick fixes

| Problem | Try this |
| --- | --- |
| App closes when the model loads | Model too big. Delete it, pick a smaller one, close other apps. |
| Answers take forever | Normal on old phones. Use a 1B to 2B model and ask for shorter answers. |
| "App not installed" error | Uninstall any older PrivateLM first, or use the universal APK. |
| Download keeps failing | Free up storage, stay on Wi-Fi, keep the screen on. |
| Laptop can't reach the server | Same Wi-Fi? Wi-Fi access enabled in the app? Address and key copied exactly? |
| Answers are rambling or strange | Start a new chat and paste the system prompt from step 3 again. |

## Links

- [PrivateLM on GitHub](https://github.com/orailnoor/cross-platform-llm-client) (made by orailnoor and contributors, MIT licence)
- [Releases: Android APKs and the iOS package](https://github.com/orailnoor/cross-platform-llm-client/releases)
- [AltStore](https://altstore.io) for the iPhone and iPad install
- Don't want to sideload at all? Google's free **AI Edge Gallery** app runs offline models and is on both stores: [Android](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery) · [iPhone](https://apps.apple.com/us/app/google-ai-edge-gallery/id6749645337)
