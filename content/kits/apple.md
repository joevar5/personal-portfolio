---
order: 12
key: "APPLE"
art: "window"
title: "Give Claude Apple's design rules"
topic: "Design"
summary: "Paste one message to give the Claude or Codex app free design rulebooks, then use 4 prompts that make your app feel polished instead of cheap."
name: "Apple's design rules"
what: "Free design rulebooks for your AI to follow."
problem: "My app works but feels a bit cheap."
fix: "Small details fixed, so it feels polished."
time: "10 min"
needs: ["The Claude desktop app (paid plan) or the ChatGPT desktop app with Codex", "Your app's folder on your computer"]
---

## What you're getting

Your AI-built app works but feels a bit cheap, and you can't say why. Usually it's dozens of small things: a button that reacts a beat late, an animation you can't interrupt, spacing that's almost right.

Apple publishes how it designs for free (the [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)) and explained motion in the WWDC 2018 talk *Designing Fluid Interfaces*. People packed those ideas into **skills**: rulebooks Claude reads before it builds.

Two free skill packs (made by independent developers, not by Apple):

| Skill pack | What it's best at |
| --- | --- |
| **[emilkowalski/skills](https://github.com/emilkowalski/skills)** | Motion and feel. Includes an `apple-design` skill (Apple's fluid-interface principles translated for the web) plus skills to review, improve and fix animations, gestures and mobile feel. |
| **[HIG Doctor](https://github.com/raintree-technology/apple-hig-skills)** | Checking. Scans your code for interface and accessibility problems against Apple's HIG (SwiftUI/UIKit) or HIG-aligned rules (React, Vue, Flutter, CSS and more). |

## Install them by pasting one message

First open your app's folder.

**Claude desktop app:** click the **Code** tab, choose **Local** under the message box, then **Open folder** and pick your app's folder. This needs a paid Claude plan.

**Codex:** open the ChatGPT desktop app, pick **Codex** in the product selector, then open the same folder.

Then paste this:

```
Please install these two free design tools and set them up for me:
https://github.com/emilkowalski/skills (all the skills, so they work in every project)
https://github.com/raintree-technology/apple-hig-skills (only run its check on this folder, don't change my files)

I'm not technical, so do everything yourself and ask me before you install anything extra. When you're done, tell me in plain words what the check found.
```

Click **Allow** when it asks. Then open a **new chat** in the same folder so the new skills load.

**Check it worked:** ask "Which design skills do you have?" You should see names like `apple-design`, `review-animations` and `mobile-native`.

> Not possible in a normal Claude or ChatGPT chat, because a chat can't install these or see your app's files. Building in Lovable or v0? Copy the rules from the next section into your project's chat instead.

## The rules, in plain English

These are the ideas the skills push Claude toward:

- **React on press, not release.** A button should visibly respond the instant your finger touches it.
- **Everything is interruptible.** If a sheet or card is animating, you can grab it mid-way and push it back.
- **Motion follows your finger 1:1**, and when you let go it keeps your speed instead of snapping.
- **Nothing makes you wait** for an animation to finish before you can do the next thing.
- **Enter with ease-out**, short durations, and no animation on things you use 100 times a day.
- **Clear hierarchy**: consistent spacing, readable text sizes, tap targets at least 44×44 points.

## 4 prompts to use them

**1. Build with the rules on**

```
Use the apple-design skill. Build [the settings screen / onboarding / bottom sheet] so it feels like a native Apple app: responds on press, every animation can be interrupted, gestures follow the finger 1:1 with velocity on release. Explain which rules you applied.
```

**2. Review something you already made**

```
Review this screen like an Apple designer using the apple-design and review-animations skills. List every problem as: what's wrong, why it feels off, the exact fix. Order by how much the user would notice. Don't change code yet.
```

**3. Run the checker and fix the results**

```
Run HIG Doctor on this project yourself and read the report. Group the findings by screen, explain each in plain English, then fix the moderate and serious ones one at a time. Re-run the audit at the end and show me the before/after count.
```

**4. Make a web app feel native on phones**

```
Use the mobile-native skill. Fix the things that make this web app feel like a website on a phone: tap highlight flashes, sticky hover states, the 100vh bug, inputs that zoom the page, safe areas, laggy taps. Test at 390px width.
```

## Common mistakes

- **Installing and never naming the skill.** Claude often picks skills up on its own, but naming it in the prompt ("use the apple-design skill") makes it reliable.
- **Animating everything.** The rules are as much about removing motion as adding it. Ask the AI what *not* to animate.
- **Copying Apple's look instead of its behaviour.** Blurry glass and SF-style icons don't make an app feel good. Responsiveness and interruptibility do.
- **Fixing all findings at once.** Do one screen at a time and look at it on a real phone after each pass.
- **Assuming Apple made these.** They're community projects based on Apple's public guidelines. Credit the authors.

## Learn more

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines): the free source.
- [aiforui.dev/skills](https://aiforui.dev/skills): every one of Emil's skills with examples and prompts.
- Search "WWDC 2018 Designing Fluid Interfaces" on Apple's developer site for the original talk.
