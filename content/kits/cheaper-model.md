---
order: 52
key: "COMPARE"
art: "checklist"
title: "Test a cheaper model on your own examples before you switch"
topic: "AI costs"
summary: "A starter Promptfoo config that runs two models on the same inputs and checks answers, cost and speed."
name: "Cheaper model test"
what: "A side by side test of two AI models."
problem: "Is the cheaper model good enough?"
fix: "Pass or fail on your own examples."
time: "30 min"
needs: ["Node.js 24 LTS", "A model API key", "10 to 20 real examples"]
---

## What it does

[Promptfoo](https://promptfoo.dev) is an open source testing tool. You give it a prompt, two models and some example inputs. It runs every example on both and marks each answer pass or fail.

**Every run calls the models and costs money.** Start with a few examples.

## Set it up

Check `node --version`. In December 2026 the [install page](https://www.promptfoo.dev/docs/installation/) asked for Node 22.22.2 or later, 24.15.0 or later, or 26 and up.

Put your API key in an environment variable (a setting your terminal holds), never in the config file or a chat:

```
export OPENAI_API_KEY=[your key]
```

For Claude models use `ANTHROPIC_API_KEY`, and write the model as `anthropic:messages:[model-id]`.

## The config to copy

Save this as `promptfooconfig.yaml`. Take both model ids from your provider's model list.

```
description: Is the cheaper model good enough?

prompts:
  - |-
    [Your real instructions, for example: Sort this support message.
    Reply with one word only: billing, bug or other.]

    Message: {{input}}

providers:
  - id: openai:responses:[current-model-id]
    label: current
  - id: openai:responses:[cheaper-model-id]
    label: cheaper

# These checks run on every test case
defaultTest:
  assert:
    - type: javascript
      value: output.length < 200
    - type: cost
      threshold: 0.002 # most you accept per answer, in US dollars
    - type: latency
      threshold: 5000 # milliseconds

tests: file://tests.yaml
```

Then have your agent write `tests.yaml` in the same folder:

```
Write tests.yaml for Promptfoo with 15 test cases, based on the examples in [file with anonymised examples]. Use this shape:

- description: double charge
  vars:
    input: I was charged twice this month.
  assert:
    - type: icontains
      value: billing

Cover normal cases, unclear ones, very short and very long ones, and any I got wrong before. Use only checks that can be decided by code. Remove names, emails and account numbers. Show me the list with the expected answers so I can correct them. Do not run anything.
```

Run it, then open the results in your browser:

```
npx promptfoo@latest eval --no-cache
npx promptfoo@latest view
```

`--no-cache` asks the models again each time, which the speed check needs.

## What good looks like

This result used **stand-in answers** from a small script, not real models. It shows how to read the output, not which model is better. There were three examples:

| | current | cheaper |
| --- | --- | --- |
| Right answer | 3 of 3 | 2 of 3 |
| Within cost limit | 0 of 3 | 3 of 3 |
| Cases passed | 0 of 3 | 2 of 3 |

The one failure that matters read: `Expected output to contain "billing"`. The message mentioned a crash and a refund, and the cheaper stand-in answered `bug`. Read every failure like this and decide whether you could live with it.

## Ask next

```
Read results.json from my last run (made by adding -o results.json to the eval command). Group the cheaper model's failures by cause. Suggest one prompt change for the biggest group. Do not edit or run anything.
```

```
Add 5 harder test cases like the ones that failed. Show them to me first.
```

```
Using my monthly number of calls [number] and the cost per answer in results.json, what would switching save? Show the sum.
```

## Common mistakes

- **Testing made-up easy examples.** Use real ones with private details removed.
- **Trusting one run.** Answers vary. Add `--repeat 3` if a result is close, knowing it costs three times as much.
- **Checking words too loosely.** `not a billing problem` still contains `billing`. Use `equals` when you expect one exact word.
- **A cost check that cannot work.** If Promptfoo has no price for a model, the cost check fails. See the [checks reference](https://www.promptfoo.dev/docs/configuration/expected-outputs/deterministic/).
