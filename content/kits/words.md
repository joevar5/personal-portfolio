---
order: 6
key: "WORDS"
art: "page"
title: "Get the right words before you prompt"
topic: "Prompting"
summary: "One prompt that makes Claude name every part of your screen and teach you the words for it, so your next request is precise instead of \"make it look nicer\"."
name: "The right words"
what: "One prompt that names every part of your screen."
problem: "\"Make it look nicer\" gets me a guess."
fix: "You know the word, so you get the fix."
time: "10-15 min"
needs: ["Claude (or ChatGPT / Gemini)", "A screenshot of your app or site"]
---

## Why this works

When xQc built a game with AI on stream, he asked for "nicer streets, nicer streetlights". The AI had nothing to aim at, so the result was a guess. An engineer on the call gave him the fix: learn the words that people in that field use, because precise words give precise results.

The same thing happens in every app and website. "Make the menu look better" can mean fifty different changes. "Increase the tap target of each menu link to 44 pixels and add 12 pixels of spacing between them" can only mean one.

You do not need to study design or read a dictionary. The AI already knows the vocabulary. You just have to ask it for the words **before** you ask it for the change. That is what this prompt does.

## Step 1: Take a screenshot

Open the screen you want to improve, on the device where it feels wrong (if it feels cramped on a phone, screenshot it on a phone). One screen per chat works best.

## Step 2: Paste this prompt with the screenshot

Fill in the three parts in [brackets] and send it together with the screenshot. A normal chat in the Claude, ChatGPT or Gemini app is all you need for this step. If you build in Lovable, the Claude desktop app's **Code** tab or Codex, paste it there instead, because those can also make the change in Step 3.

```
You are a senior product designer who is also a patient teacher. I build with AI and I am not a trained designer or developer, so I often don't know the correct words for what I want.

Context:
- What this screen is: [e.g. the mobile menu of my bakery website]
- Who uses it and on what device: [e.g. customers on their phones]
- What feels wrong to me, in my own words: [e.g. the menu feels cramped and hard to tap]

Do NOT change or redesign anything yet. First teach me the vocabulary, in this order:

1. VOCABULARY BOARD
List every visible part of this screen from top to bottom. For each part give me a table row with:
- Part: the correct name a designer or developer would use (e.g. "navigation bar", "tap target", "padding", "hover state")
- Where: where it is on my screen, in plain words, so I can find it
- Plain meaning: one sentence a 12-year-old would understand
- Example request: one sentence showing how I would use this word in a prompt about MY screen

Include the invisible things too: spacing (padding, margin, gap), alignment, font size and weight, line height, contrast, corner radius, shadows, states (hover, pressed, disabled, loading, empty, error) and anything about how it behaves on a small screen.

2. TRANSLATE MY COMPLAINT
Take what I said feels wrong and rewrite it three ways using the correct words:
- a vague version (what I said)
- a precise version (what a designer would say)
- a measurable version (with numbers, e.g. pixels, and the accepted guideline if one exists, such as minimum tap target size)
Tell me which properties are most likely causing the feeling, ranked from most to least likely, and why.

3. ASK BEFORE ASSUMING
If my complaint could mean two different things, ask me one short question instead of guessing.

4. WAIT
End by asking which item I want to fix first. Do not write code or change anything until I answer using the new words.

Rules: use plain English, explain any jargon the first time you use it, never invent features that are not on the screen, and say so if you cannot see something clearly in the screenshot.
```

## Step 3: Reply using the new words

Read the vocabulary board, pick the row that matches what bothers you, and reply with a request that uses its words. For example:

```
Fix number 1 first: increase the tap target of each menu link to at least 44 pixels tall and add 12 pixels of gap between the links. Keep the font size, colors and everything else exactly as they are. Show me a before and after.
```

> A normal chat can't change your app or site. It gives you the exact request, and you paste that into the tool where your project lives: Lovable, the Claude desktop app's **Code** tab or Codex.

Notice the last two sentences of the example. Saying what must **not** change is as important as saying what should. It stops the AI from "improving" things you were happy with.

## How to check it worked

- The AI's reply to your second message should repeat your words back and change only what you named. If it changes other things, say "revert everything except the tap target and the gap".
- Open the screen on the real device and try it with your thumb. A tap target that is big enough is one you never miss.
- Ask "list exactly what you changed, as a before and after table". Every row should be something you asked for.

## Keep the words

At the end of the chat, send: "Turn the vocabulary board into a short glossary I can reuse for this project." Save it in your project notes or paste it at the start of your next chat. After two or three screens you will notice you no longer need the prompt, because the words are yours.

## Common mistakes

- **Asking for the fix and the words in one message.** The AI skips the teaching and jumps to a redesign. Keep "do not change anything yet" in the prompt.
- **Using a desktop screenshot for a phone problem.** Spacing and tap problems only show at the real size.
- **Copying a word you don't understand.** If a term on the board isn't clear, ask "show me that on my screenshot" before you use it.
- **Fixing five things at once.** Change one property, look at it, then the next. Otherwise you can't tell which change helped.
- **Treating the numbers as law.** Guidelines like minimum tap target sizes are sensible defaults from Apple and Google, not rules for every design. Ask the AI where a number comes from.

## It is not only for design

The same prompt works for any field where you don't know the vocabulary. Replace the first line with "You are a senior game developer", "a video editor", "a database engineer" or "a copywriter" and the screenshot with whatever you are working on. That is the whole lesson from the stream: learn the words the experts use, and you can just ask the AI for them.
