---
order: 51
key: "BILL"
art: "chart"
title: "Find what is pushing up your AI bill, starting with your own code"
topic: "AI costs"
summary: "A prompt for your coding agent that finds every model call in your code, ranks the likely waste, and fixes one thing at a time."
name: "AI bill check"
what: "A read-only audit prompt for model API calls."
problem: "My AI bill doubled."
fix: "A ranked list of savings, then safe fixes."
time: "20 min"
needs: ["A coding agent", "Code that calls a model API"]
---

## What it does

Your coding agent searches your own code for every call to a model API (the point where your app sends text to an AI and pays for it). It reports the likely waste before changing anything. It works with any provider.

It looks for seven things:

- **No prompt caching.** Caching means the provider reuses the repeated start of a request at a lower price.
- **A large model doing a small job**, such as sorting into two groups.
- **Long history sent again** on every turn.
- **No sensible output limit.**
- **Retries without a cap.**
- **Work nobody is waiting for** that could use a batch API (send many requests, collect answers later).
- **No record of tokens used.**

In December 2026, [Anthropic](https://platform.claude.com/docs/en/build-with-claude/batch-processing) and [OpenAI](https://developers.openai.com/api/docs/guides/batch) both listed batch work at 50% off. Caching rules, such as the shortest text that can be cached, differ by model: see [Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) and [OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching), or your own provider's pages.

## The prompt to copy

Run this in your project folder.

```
My AI bill went up. Audit the model API calls in this project. Stay read-only until I say otherwise. Do not open .env files or print any secret or customer data. Do not call any paid API.

Step 1: search. Skip dependency and build folders and .env files. Use these patterns with grep -rnE, and add others that fit my SDK:
- calls: messages\.create|responses\.create|completions\.create|generate_?[Cc]ontent|generateText|streamText|generateObject|invoke_?[Mm]odel|[Cc]onverse|\.(chat|invoke)\(|/v1/(messages|responses|chat/completions)
- models: model[A-Za-z_]*["']? *[:=]
- output limits: max_?(output_?|completion_?)?tokens|max(Output|Completion)?Tokens
- caching: cache_?[Cc]ontrol|prompt_?[Cc]ache|cached_?([Cc]ontent|tokens)|cachePoint
- history: history|messages\.(append|push)
- retries: retry|retries|max_?[Rr]etries|while *\(? *[Tt]rue
- logging: usage|input_tokens|output_tokens|prompt_tokens|completion_tokens
- batch: [Bb]atch

Step 2: open each call and check for: missing prompt caching, a large model for a small job, long history resent each time, no sensible output limit, retries without a cap or delay, work that could go through a batch API, and no logging of tokens. Some providers cache automatically, so check their docs before calling caching missing.

Step 3: report a table ranked by likely saving: file and line, problem, evidence, fix, what could break. Mark every guess as GUESS. Do not invent prices or volumes; ask me for them or for my provider's usage export with keys removed.

Step 4: stop and wait. When I pick one item, change only that. Record input, cached and output token counts for the same example before and after, and check the answer is still good. Ask before any run that costs money.
```

## What good looks like

In a small, made-up project with three calls, the search patterns found these, among other lines (trimmed to fit):

```
app/support.py:8:    while True:
app/support.py:10:   reply = client.messages.create(model="[large-model]", max_tokens=64000, system=SYSTEM, messages=history)
app/tag.js:5:        const res = await client.responses.create({
jobs/nightly.py:4:   return [client.messages.create(...) for t in tickets]
```

The caching, logging and batch patterns found nothing, which is a clue in itself. A good report would put the endless retry loop and the growing history near the top, and suggest batch for the nightly job. The ranking is the agent's judgement, so check the evidence yourself.

## Ask next

```
Add token logging first: one line per call with feature name, model, input, cached and output tokens. No prompt text. Show me the change before you make it.
```

```
For item [number], estimate the saving from the logged counts. Show the sum and name every assumption.
```

```
Which calls could use a smaller model? Give me 10 test inputs to compare the two before we switch.
```

## Common mistakes

- **Fixing before measuring.** Without token logging you cannot tell what helped.
- **Caching text that changes.** A date or user name at the start of a prompt can stop the cache matching. Put fixed text first.
- **Setting the output limit too low.** Answers get cut off mid-sentence.
- **Changing several things at once.** If quality drops, you will not know why.
- **Pasting your invoice or keys into a chat.** Share totals only.
