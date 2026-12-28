---
order: 31
key: "LAUNCH"
art: "chart"
title: "Launch your startup in waves (with the 101-place list)"
topic: "Launch"
summary: "The free list of 101 places to post, how to pick your first 3, a post template that doesn't get removed, and the wave plan."
name: "101 places to post"
what: "A free list of places to share your startup."
problem: "I launched and nobody saw it."
fix: "Three waves of posts, in the right places."
time: "1 hour to plan, then 3 waves over 2-3 weeks"
needs: ["Something people can try (not just a landing page)", "A spreadsheet or notes app"]
---

## The list

**[PlacesToPostYourStartup](https://github.com/mmccaff/PlacesToPostYourStartup)** is a free, public-domain list of **101 places**: 19 subreddits and 82 websites (Product Hunt, Indie Hackers, Show HN, BetaList and more). It started from a 2014 Hacker News thread, so a few links are dead: skip those.

**The trap:** pasting the same link into all of them. It gets ignored or removed, and some communities ban you.

## Step 1: Pick your first 3 places

Only pick places where your users *already* hang out:

| You built... | Start with |
| --- | --- |
| A developer tool | Show HN, r/programming-adjacent subs that allow it, Dev.to |
| A side project / indie app | r/SideProject, Indie Hackers, r/alphaandbetausers |
| A SaaS for a niche | The subreddit and forums of *that niche*, then Product Hunt later |
| A consumer app | Product Hunt, BetaList, niche communities your users love |

Ask Claude to shortlist for you:

```
Here's a list of launch sites and subreddits: [paste the list from the repo].
My product: [one sentence]. My users: [who, where they hang out, what they care about].
Pick the 9 best places for me and split them into 3 waves of 3 (warmest audience first).
For each: why it fits, its self-promotion rules if you know them, and the best day/time to post.
Flag any that are likely dead or irrelevant.
```

## Step 2: Read the rules (seriously)

Many communities limit self-promotion: some require a flair, some only allow it on certain days, some need account history. Read the sidebar/rules of each place before posting. Show HN, for example, is for "something you've made that other people can play with", not landing pages.

## Step 3: Post something people can try

Template that works across communities (adapt the tone to each):

```
Title: I built [what it does] because [the problem you had]

Body:
- The problem: [1-2 sentences, personal]
- What I built: [1-2 sentences, plain words]
- Try it: [link, no sign-up if possible / demo account]
- What's rough: [1 honest limitation]
- What I'd love feedback on: [1 specific question]
```

The honest limitation and the specific question are what get real replies instead of silence.

## Step 4: Launch in waves (the step everyone skips)

1. **Wave 1:** post to your 3 warmest places. Reply to *every* comment in the first few hours.
2. **Learn:** what did people ask? What did they misunderstand? What landed? Fix the top issue and rewrite your one-liner.
3. **Wave 2** a week later with the better pitch. Then **Wave 3**.

Track it in a simple sheet: place, date, link, upvotes, comments, sign-ups, what you learned.

## Common mistakes

- **Same post everywhere, same day.** Looks like spam; you can't reply to everyone; you learn nothing.
- **Posting a landing page with a waitlist** where people expect something to try.
- **Disappearing after posting.** The comments are the launch. Reply fast and kindly, especially to critics.
- **Using a brand-new account** on Reddit. Many subs filter new accounts. Participate first.
- **Measuring upvotes instead of sign-ups.** Track what actually matters.

## Links

- [The 101-place list on GitHub](https://github.com/mmccaff/PlacesToPostYourStartup)
- [Show HN rules](https://news.ycombinator.com/showhn.html)
