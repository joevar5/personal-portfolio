---
order: 1
key: "AWS"
art: "chart"
title: "Put your app on AWS for free with Claude"
topic: "Launch"
summary: "Connect AWS to Claude with one click, paste one short message, and Claude puts your website, database and login on AWS Amplify's free plan for you."
name: "AWS Amplify"
what: "Claude puts your app online, on AWS's free plan."
problem: "My app only runs on my laptop."
fix: "Website, database and login, all online."
time: "30-60 min"
needs: ["The Claude desktop app (paid plan) or the ChatGPT desktop app with Codex", "An email address and a card for your AWS account"]
---

## What you get

AWS Amplify puts your **website, database and login** in one place, for $0 a month on the Basic plan. If you use Vercel for the website and Supabase for the database, this does both jobs.

You do three things: connect AWS, paste a message, sign in. Claude does the rest.

## Step 1: Connect AWS to Claude

1. Open the [AWS connector page](https://claude.com/connectors/aws-mcp). It's made by Amazon.
2. Click **Add to Claude** and follow the screen.

That's it. Claude can now read Amazon's own up-to-date instructions, so it doesn't guess.

**Using Codex?** Skip this step. The message in step 3 has the link it needs.

## Step 2: Open your app's folder

**Claude desktop app:** click the **Code** tab, choose **Local** under the message box, then **Open folder** and pick your app's folder.

**Codex:** open the ChatGPT desktop app, pick **Codex**, then open the folder.

No app yet? Make a new empty folder and pick that.

> This is not possible in a normal Claude chat. It can't see your folder. Use the Code tab (paid Claude plan) or Codex.

## Step 3: Paste this message

Change the words in brackets and send it.

```
Put my app online with AWS Amplify and set everything up for me. Use the AWS connector if I have it, and follow Amazon's guide: https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.md

My app: [what it does, or "I don't have one yet, build me a simple ..."]
My AWS account: [I have one / I need to create one]

I'm not technical. Install whatever is missing and run everything yourself. When AWS opens in my browser, I'll sign in.
Stay on the free Basic plan. Ask me before anything costs money, gets deleted or goes live.
Start with a test link I can open.
```

**What happens next:**

1. Claude asks if it may install a small free helper from Amazon. The connector can't send your files by itself, so it needs this. Click **Allow**.
2. AWS opens in your browser. Sign in, or create your account there.
3. Claude gives you a **test link**. Open it and click around.

If a request looks odd, ask "what does this do?" before you allow it.

## Step 4: Add a login, then go live

If your app saves things for its users, paste this in the same chat:

```
Now add a database and let people sign up with email and password.

What to save: [for example each person's notes]
Who can see it: [only the person who made it / everyone]

Put it on the test link, not on my computer, so I don't have to install anything else.
Then create two test users and prove that one can't see or change the other's data. Tell me the result in plain words.
```

### Go live

When the test link looks right, just say:

```
The test link looks good. Check that no passwords or private data are visible, then put it live and give me the link.
```

## How to check it worked

- Open the live link in a private window and sign up with another email. You should see an empty account, not your own data.
- Open **Billing** on the AWS website after a few days. It should say $0.

## Things to say later

| You want to | Say this |
| --- | --- |
| Change something | "Change [thing] and show me on the test link first." |
| Check the free limits | "How much of my free Amplify plan have I used?" |
| Wake up a sleeping database | "My database was paused. Turn it back on." |
| Add Google sign-in | "Add Continue with Google. Guide me one click at a time, and don't ask me to paste any secret in this chat." |

## The catches

- **Only 2 apps can have a database and login.** You can have 25 websites, but only 2 with a database.
- **A database nobody uses for 7 days goes to sleep.** Your data is kept. Ask Claude to turn it back on.
- **A new AWS account has a deadline.** AWS's free account ends after 6 months, or earlier if its credits run out. Upgrade it before then, or AWS closes it and deletes everything 90 days later. Amplify's Basic plan stays $0 after you upgrade.
- **I haven't run this on a real AWS account myself.** The steps come from Amazon's own guide. If something looks different, tell Claude what you see.

## Common mistakes

- **Moving an app that already works.** Leave it. Use this for your next one.
- **Clicking Allow without reading.** Claude can change real things in your AWS account.
- **Skipping the two-user test.** A login page alone doesn't keep people's data apart.
- **Pasting passwords or secret keys into the chat.** Claude never needs them. You sign in on the AWS page.

## Links

- [AWS connector for Claude](https://claude.com/connectors/aws-mcp)
- [Amazon's guide for AI apps](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html), the one in the message
- [What the free plan includes](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html)
- [How the free AWS account ends](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html)
- [Check your app before you launch it](/kits/launch-checklist)
