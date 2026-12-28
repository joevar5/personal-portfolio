---
order: 5
key: "INSPO"
art: "venn"
title: "Give your AI a design reference, not a description"
topic: "Design"
summary: "Three design galleries, how to pick and crop one section, and the full prompt that turns a screenshot into a page that still looks like yours."
name: "Design references"
what: "Show your AI a screenshot instead of describing a style."
problem: "\"Modern and clean\" looks like every site."
fix: "A page built from a design you like."
time: "20-40 min"
needs: ["Lovable, v0, Bolt, Claude or Cursor", "A site or page to improve", "A screenshot tool"]
---

## Why a design reference works better

"Make it modern and clean" can mean a thousand different pages, so your AI picks the safe one. That's why so many AI-built sites look alike: same centered headline, same three cards, same purple gradient.

A **design reference** is a screenshot of something real that you like. It answers the questions your words leave open: how much empty space, how big the headline, how loud the color.

Think of it like a haircut. "Modern and clean" gets you what everybody gets. A photo gets you *that* cut, adjusted to your head.

## The three galleries, and when to open each one

| Gallery | Open it when | Start here |
| --- | --- | --- |
| **[Lapa Ninja](https://www.lapa.ninja)** | You know what kind of site you're building and want to see lots of them. It lists more than 7,000 landing pages. | [Apps](https://www.lapa.ninja/category/app/), [stores](https://www.lapa.ninja/category/ecommerce/), [portfolios](https://www.lapa.ninja/category/portfolio/), [SaaS](https://www.lapa.ninja/category/saas/) |
| **[Landbook](https://land-book.com)** | One part of your page is weak and you only want to see that part. | [Tops of pages (heroes)](https://land-book.com/sections/hero), [FAQs](https://land-book.com/sections/faq), [all sections](https://land-book.com/sections) |
| **[Recent](https://recent.design)** (it used to be called Godly) | Your page feels flat and you want ideas for how things move. | [The main feed](https://recent.design) |

**The honest catch:** Landbook's free plan is limited. You get restricted access to sections, categories and search, and the rest is on its paid [PRO plan](https://land-book.com/pro). The free part is enough for this kit.

## Pick a reference in 10 minutes

1. **Name the one section that bothers you.** The top of the page, the pricing, the FAQ. One.
2. **Open one gallery, not three.** Use the table above.
3. **Save three candidates, then keep one.** Ask: would my customer trust this? Does it work with the amount of text I have?
4. **Open the real site.** Check it on your phone too. Some designs only look good on a wide screen.
5. **Screenshot only that section.** On a Mac press `Cmd + Shift + 4` and drag. On Windows press `Windows + Shift + S`.
6. **Write down three things you like**, one each for spacing, type and mood. If you can't name three, pick another one.

Here's what useful notes sound like:

| Instead of | Say |
| --- | --- |
| "I like the layout" | Spacing: "lots of empty space above the headline, text and picture sit side by side" |
| "Nice font" | Type: "the headline is huge and thin, everything else is small and plain" |
| "It feels cool" | Mood: "calm and warm, one strong color, no gradients" |

## The full prompt

First, open the place where your site lives:

| Your site is in | Where to paste |
| --- | --- |
| Lovable, v0 or Bolt | The chat of that project |
| A folder on your computer | The Claude desktop app: **Code** tab, **Local**, **Open folder**. Or the ChatGPT desktop app: pick **Codex**, then open the folder |
| Wix, Squarespace, Shopify or similar | A normal Claude or ChatGPT chat. It can't change your site from there, so add "I use [Wix]. Don't write code, give me the changes as clicks in the editor" at the end |

Then drag your screenshot into the chat and paste this with the brackets filled in. You don't need to understand every line. The technical ones are there so the AI checks its own work.

```
You are a senior web designer working on my live site. I attached a screenshot of ONE section from another website. Use it as a reference for design decisions only. Do not clone it.

ABOUT MY SITE
- What it is: [one sentence]
- Who it is for: [your customer]
- The one action I want visitors to take: [book / buy / sign up]
- The section to redesign: [top of the homepage / pricing / FAQ]
- My brand colors and fonts: [list them, or "read them from the project"]

WHAT I LIKE IN THE REFERENCE
- Spacing: [e.g. lots of empty space above the headline]
- Type: [e.g. very large thin headline, small plain body text]
- Mood: [e.g. calm, warm, one strong color]

STEP 1: LOOK, DON'T BUILD YET
Describe the reference in a short table with these rows: layout, spacing, type sizes and contrast, use of color, imagery, what draws the eye first. For each row add "why it works" and "how it applies to my site". If you can't tell something from the image, say so. Do not guess.

STEP 2: PLAN
List the changes you will make to my section, most important first. Tell me anything in the reference that would NOT suit my content or my customer. Wait for my OK.

STEP 3: BUILD
Redesign only that section.
- Use my text, my logo, my images, my colors and my fonts.
- Never copy the reference's words, logo, illustrations, photos or exact color combination.
- Keep every link, button and form working as it does now.
- Do not touch any other section.
- Do not invent customer quotes, numbers or company logos. Leave a clearly marked placeholder instead.

STEP 4: CHECK
Check the section at 375px, 768px and 1440px wide. Fix text that overflows, tap targets smaller than 44px, and text that is hard to read against its background. Respect the "reduce motion" setting if anything moves.

FINISH WITH
1. A before / after table of what changed and why.
2. One sentence on how my section is different from the reference.
3. The one thing you would improve next.
```

## Follow-up prompts that fix the usual problems

If it came out too close to the reference:

```
This is too close to the reference. Keep the spacing and the size contrast between headline and body text. Change the layout, the color balance and the imagery so it clearly belongs to my brand. Tell me what you changed.
```

If it still looks generic:

```
Compare your result with the reference screenshot, side by side. List the 5 biggest differences in spacing, headline size, contrast, alignment and use of color. Fix the top 3, then list what is still different.
```

If you want movement, using an idea from Recent. A screenshot can't show motion, so describe it in words:

```
Add ONE motion idea to this section: [e.g. the picture slides in from the right as I scroll, about half a second, then stays still].
Keep it under 600 milliseconds, never block reading or clicking, and turn it off for visitors who have "reduce motion" enabled. Do not add motion anywhere else.
```

To carry the look to the rest of the site:

```
Write down the design rules this section now follows: spacing steps, type sizes, colors, corner style, button style and motion. Save them in a file called DESIGN.md. Then list which of my other sections break those rules. Do not change them yet.
```

## How to check it worked

- **The squint test.** Squint at the page. One thing should stand out first, and it should be your main action.
- **The side by side test.** Put your section next to the reference. You should see the same *feeling* and a different *page*.
- **The logo test.** Cover your logo. Could this still only be your business? If not, your words or images are too generic.
- **The phone test.** Open it on a real phone. No sideways scrolling, no tiny buttons.
- **The click test.** Click every button and link in the section. They should do what they did before.

## Common mistakes

- **Handing over the whole page.** The AI averages everything again. Crop to one section.
- **Mixing three references.** You get a bit of each and none of them. One reference per section.
- **Sending the image with no notes.** The AI doesn't know which part you liked. Always say spacing, type and mood.
- **Picking a design that needs photos you don't have.** Choose a reference that works with your real content.
- **Cloning.** Someone made that design. Taking the text, artwork or whole look can get you into legal trouble, and it won't fit your business anyway.
- **Adding motion everywhere.** One moment is enough.

## Links

- [Lapa Ninja](https://www.lapa.ninja)
- [Landbook](https://land-book.com) and its [plans](https://land-book.com/pro)
- [Recent](https://recent.design), previously Godly
- [How to attach images in Lovable](https://docs.lovable.dev/tips-tricks/using-images)
- [Three free icon sets](/kits/icons): the next thing to change once your layout looks like yours
