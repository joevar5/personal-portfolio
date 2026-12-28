---
order: 43
key: "GPU"
art: "chip"
title: "Work out which GPU your model needs, with the sums shown"
topic: "Cloud and servers"
summary: "A simple memory formula, a worked example and a prompt that makes the AI read the model's real settings and show its working."
name: "GPU size check"
what: "A memory sum and a prompt for picking a GPU."
problem: "Which GPU do I need for this model?"
fix: "A memory estimate you can check yourself."
time: "10 min"
needs: ["The model's Hugging Face page", "An AI that can open web links"]
---

## What it does

A GPU is the chip that runs AI models, and its own memory (VRAM) decides which models fit. This gives you a rough sum and a prompt to do it for you. It estimates memory for **running** a model, not training it, and says nothing about speed.

## The sum

Three parts add up:

- **Weights** (the model itself) = parameters × bytes per parameter. A 16-bit number is 2 bytes, 8-bit is 1, 4-bit is about half.
- **KV cache** (the model's working memory of the text so far) = 2 × layers × key-value heads × head size × tokens × requests at once × bytes per number. A token is a small piece of text. Head size is usually hidden size ÷ attention heads.
- **Overhead** for the software itself. Adding about 15% is a rule of thumb, not a fact.

The layer and head numbers are in the model's `config.json` file on Hugging Face, a site that hosts models.

## The prompt to copy

```
How much GPU memory do I need to run [Hugging Face model link]?
I want [context length] tokens per request, [number] requests at once,
and [16-bit / 8-bit / 4-bit] weights.

1. Open the model's config.json and model page. Quote the values you use:
   layers, hidden size, attention heads, key-value heads, data type,
   longest context, and the parameter count.
2. Do not guess or use memory. If you cannot open a file, stop and ask me
   to paste config.json.
3. Show each sum with numbers: weights, KV cache (16-bit unless I say
   otherwise), then 15% overhead, stated as an assumption.
4. Say which memory sizes it fits on, and how much is spare.
5. If this model design needs a different formula, say so.
6. For price, give me the official pricing pages and today's date.
   Do not quote prices from memory.
```

## What good looks like

This example was worked out with a small script from the real [Qwen2.5-7B-Instruct](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct) settings (December 2026), with 8,192 tokens, 4 requests at once and 16-bit numbers. It has 28 layers, 4 key-value heads, a head size of 128 and 7,615,616,512 parameters. 1 GB here is 1,000,000,000 bytes.

```
Weights   7,615,616,512 × 2 bytes              = 15.23 GB
KV cache  2 × 28 × 4 × 128 × 8,192 × 4 × 2     =  1.88 GB
Together                                        = 17.11 GB
With 15%                                        = 19.68 GB
```

So a 16 GB card is too small and a 24 GB card fits, with about 4 GB spare. A good answer shows every one of these lines. If it only says "you need a 24 GB card", ask for the working.

### Check the price

Prices change often, so look on the day. For rented GPUs, compare [RunPod](https://www.runpod.io/pricing), [AWS](https://aws.amazon.com/ec2/pricing/on-demand/) and [Google Cloud](https://cloud.google.com/compute/gpus-pricing). Check the price per hour, the region, and what storage costs while the machine is off.

For a second opinion on the weights, try the Hugging Face [model memory calculator](https://huggingface.co/spaces/hf-accelerate/model-memory-usage).

## Ask next

```
Redo the sum with 8-bit and 4-bit weights. What quality might I lose, and
how would I test it on my own examples?
```

```
How many requests at once fit on a [size] GB card at [context] tokens?
```

```
Plan a one hour test on a rented GPU to check this estimate. Do not create
or pay for anything.
```

## Common mistakes

- **Counting only the weights.** The KV cache grows with context length and with every extra request.
- **Using the longest context by default.** Choose what you really need.
- **Trusting a "7B" label.** Use the exact parameter count.
- **Expecting speed from memory size.** A model can fit and still be slow.
- **Leaving a rented machine running.** Stop it when your test ends.
