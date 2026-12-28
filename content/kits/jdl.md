---
order: 0
key: "JDL"
art: "window"
title: "Give Claude my design language, so your site has a style of its own"
topic: "Design"
summary: "The Joel Design Language is one free file of design rules and named patterns. Give it to Claude with a short brief, and it plans the look before it builds."
name: "Joel Design Language"
what: "My own design rules and patterns, in one file for Claude."
problem: "I can't explain the look I want."
fix: "Pick a style by its code. Claude builds it."
time: "10 min + the build"
needs: ["Claude", "A few lines about your product"]
---

## What it is

The Joel Design Language (JDL) is a file I made for my own websites. It tells an AI how to design a site, step by step, and gives every pattern a short code.

So instead of "make it modern", you can say `NV20` for the menu and `SC08` for stacking cards. You and Claude both know exactly what that means.

**[Open the Joel Design Language on Claude](https://claude.ai/artifact/H6XQE8b8pb2PYmeob5q9kF)**

It has three parts:

| Part | What's inside |
| --- | --- |
| **A. Instructions** | How to plan a site, how many effects are allowed, which patterns clash, and what to avoid so it doesn't look AI-made |
| **B. Library** | The coded patterns: styles, layouts, heroes, menus, colours, fonts, scroll effects, buttons, cards, forms and more |
| **C. Finish** | A final check, and a brief for you to fill in |

## Give it to Claude

1. Open the **[Joel Design Language](https://claude.ai/artifact/H6XQE8b8pb2PYmeob5q9kF)** and press **Copy all** at the top.
2. **In a Claude chat:** paste it into a new chat. **In Claude Code:** save it in your project as `joel-design-language.md`.
3. Send the brief below with your own details.

Paste the file itself, not only its link. That way Claude has all of it, whichever app you use.

## The brief to send

Only the first three lines are required.

```
Use the Joel Design Language file. Follow Part A.

Product:
Audience:
Main action visitors should take:

Pages:
Brand colours, fonts, logo:
Real text, photos, prices:
Feel in three words:
Must avoid:
Codes I want (optional):
Build as (HTML / React / Framer / Webflow):
Show me the plan before building? yes
```

**Check it worked:** Claude should reply with a plan that lists its codes, such as `style: ST05` and `nav: NV20`, before any code. If it doesn't, ask: "Show me the plan from section 2 first."

## Change the look with codes

You don't need to learn the codes. Browse the library, find something you like, and name it.

**Swap one thing**

```
Keep everything else the same. Change the menu to NV20 Split Underline.
```

**See some choices first**

```
Give me three different sets of codes for this site: one calm, one bold, one playful. One line on why each fits my audience. Don't build yet.
```

**Fix a site you already have**

```
Use the Joel Design Language file. Check this site against sections 4, 5 and 12. List what fails, most noticeable first, with the fix for each. Don't change any code yet.
```

## Common mistakes

- **Asking for too many effects.** The file allows three at most, with one as the star. More than that and nothing stands out.
- **Leaving out your real words and photos.** Claude will use marked placeholders, and the site will feel empty until you replace them.
- **Forgetting your own brand.** If you have colours and fonts, add them. They come before every default in the file.
- **Skipping the plan.** Changing a code in the plan takes seconds. Changing it after the build takes much longer.
