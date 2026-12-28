---
order: 11
key: "LAUNCH"
art: "checklist"
title: "The pre-launch legal checklist for your vibe-coded app"
topic: "Launch"
summary: "One prompt that makes Claude audit and fix the 16 things that get small apps in trouble, plus what each one means in plain English."
name: "Legal checklist"
what: "One prompt that checks 16 legal basics before launch."
problem: "What could get my app in trouble?"
fix: "16 common risks checked and fixed."
time: "45-90 min"
needs: ["Claude", "Claude Code", "Cursor or Lovable", "Your app's code"]
---

## Read this first

This is **not legal advice**. It's the checklist of things that regularly get indie apps fined, sued, banned from app stores or kicked off Stripe, written so you and your AI can actually fix them. If you're handling health data, money, kids or anything regulated, get a proper review later. For a first launch, this gets you from "nothing" to "reasonable".

Which rules apply depends on **where your users are**, not where you are. If anyone from the EU, UK or California can sign up, assume their rules apply.

## The full prompt

Paste this into Claude Code, Cursor or Lovable with your project open. Fill in the brackets.

```
You are helping me prepare my app for a public launch. Act as a careful product engineer who knows common consumer-protection, privacy and accessibility requirements. You are not a lawyer and shouldn't pretend to be.

About my app:
- What it does: [one sentence]
- Who uses it: [e.g. adults worldwide / small businesses in the US / students]
- Do I charge money? [no / one-time / subscription]
- Data I collect: [e.g. email, name, payment via Stripe, uploaded photos]
- Do I use AI features? [yes/no, which]

How to work:
1. AUDIT first. Go through all 16 items below. For each: PASS, FAIL, or NOT APPLICABLE, with the file/screen where you checked. Don't change anything yet.
2. Show me the FAIL list, ordered by risk (money and data first).
3. Fix them one at a time. For text (privacy policy, terms), write a plain-English draft based on what the code ACTUALLY does, and mark anything I must confirm with [CONFIRM].
4. Never invent facts about my business (address, company name, data partners). Ask me.
5. At the end, list what you changed and what I still need to do by hand.

THE 16 CHECKS

Sign-up and data
1. Privacy policy + terms: linked at sign-up with an unticked checkbox or clear "By signing up you agree to..." text, and linked in the footer. The privacy policy must match what the app really collects, who it's shared with (analytics, Stripe, AI providers, email tools), and how long it's kept.
2. Consent before tracking: non-essential cookies, analytics and ad pixels load only AFTER a user accepts (needed for EU/UK visitors). "Reject" must be as easy as "Accept".
3. Unsubscribe: every marketing email has a working one-click unsubscribe and a physical/business address in the footer. Transactional emails (receipts, password resets) are separate.
4. Download + delete my data: users can export their data and delete their account from settings (or a clear email process), and deletion really removes or anonymises their data, including in third-party tools where possible.
5. Only the data I need: list every field collected. Flag anything not used by a feature. Don't store full card numbers, ever (let Stripe/Paddle handle it).
6. Kids: if the app could attract under-13s (under-16 in parts of the EU), either block them with an age gate or get verifiable parental consent before collecting data.

Money
7. Cancel as easy as sign-up: if you can subscribe in 2 clicks online, you can cancel in about 2 clicks online. No "call us to cancel".
8. Renewal reminders: clear notice before a free trial converts or an annual plan renews, with the date and amount.
9. Full price up front: the total price including mandatory fees is shown before checkout. No surprise fees at the last step.
10. Refund policy: written down and linked from checkout.

Honesty
11. No fake social proof: remove fake reviews, made-up user counts, fake "3 people viewing" and countdown timers that reset.
12. Claims I can prove: remove "guaranteed", "#1", "bank-level security", "SOC 2 / HIPAA compliant", "AI-powered results" claims unless I have proof.
13. Label AI: anything AI-generated that users might mistake for human-made (text, images, chat replies) is clearly labelled, and there's a way to reach a human for important issues.
14. No training on user data without asking: if user content is sent to an AI provider, say so in the privacy policy, use providers/settings that don't train on it, and ask before using it to improve the product.

Access and ownership
15. Accessibility basics (WCAG 2.2 AA): text contrast at least 4.5:1, alt text on meaningful images, every action works with a keyboard, visible focus, form fields have labels, nothing relies on colour alone.
16. Licences + contact: every image, font, icon set and code package is allowed for commercial use (list any that aren't), and the site shows a real business or person name and a contact email.

Start with the audit table. Don't change code yet.
```

## What each check means (plain English)

| # | Why it matters |
| --- | --- |
| 1, 4, 5 | Privacy laws (GDPR in the EU/UK, CCPA in California, DPDP in India) give people the right to know, download and delete their data. App stores and Stripe also require a privacy policy. |
| 2 | In the EU/UK, analytics and ad cookies need opt-in consent first. Loading Google Analytics on page load without asking is the #1 thing small sites get wrong. |
| 3 | US CAN-SPAM and EU rules: marketing emails must have unsubscribe + sender info. Gmail and Yahoo also require one-click unsubscribe from bulk senders (5,000+ emails a day). |
| 6 | US COPPA (under 13) is enforced hard. Fines are per child. |
| 7, 8, 9 | The US FTC goes after hard-to-cancel subscriptions and hidden fees, and payment processors freeze accounts with high chargebacks. |
| 11, 12 | Fake reviews and unprovable claims are deceptive advertising. The FTC's fake-review rule allows penalties of tens of thousands of dollars per violation. |
| 13, 14 | Newer AI transparency rules (like the EU AI Act) require telling people when they're dealing with AI. And users get angry fast if their content trains a model. |
| 15 | Web accessibility lawsuits run into the thousands every year in the US. Easy fixes cover most of them. |
| 16 | "Found it on Google Images" isn't a licence. |

## Check the AI's work

- Open your site in an **incognito window**, then DevTools → Network. Before clicking Accept, you should see **no** requests to google-analytics, facebook, hotjar etc.
- Sign up, subscribe, then try to cancel. Count the clicks.
- Use **Tab** to go through your whole sign-up flow without a mouse.
- Run [WAVE](https://wave.webaim.org/) on your main pages for contrast and missing labels.
- Read the generated privacy policy out loud. Every sentence should be true about *your* app. Fix every `[CONFIRM]`.

## Common mistakes

- **Copy-pasting someone else's privacy policy.** It lists data you don't collect and misses data you do. Generate it from your own code.
- **A cookie banner that does nothing.** The banner shows, but analytics already loaded. Check the Network tab.
- **Forgetting the tools behind your app.** Supabase, Stripe, Resend, OpenAI, Vercel Analytics, PostHog: each one receives user data and belongs in the policy.
- **"Delete account" that only hides the account.** Make sure it actually deletes or anonymises rows.
- **Free trial that silently charges.** The top reason for chargebacks and angry reviews.

## Templates and tools

- [FTC Business Guidance](https://www.ftc.gov/business-guidance): free, plain-English rules on advertising, reviews, subscriptions and kids' privacy (US).
- [ICO guide for small businesses](https://ico.org.uk/for-organisations/advice-for-small-organisations/): the UK regulator's simple GDPR guidance.
- [WAVE accessibility checker](https://wave.webaim.org/): free scan of any page.
- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/): the full accessibility checklist.
