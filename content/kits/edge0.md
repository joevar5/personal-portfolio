---
order: 14
key: "LOCAL"
art: "chip"
title: "Run the 145B Edge0 model on your own machine"
topic: "Local AI"
summary: "Can your computer run it, the setup path step by step, a prompt that makes Claude Code do the build for you, and the licence catch."
name: "Edge0 145B"
what: "A very large AI model you run on your own computer."
problem: "Big AI models live on someone else's server."
fix: "A 145B model on your own machine."
time: "1-3 hours (mostly downloads and builds)"
needs: ["NVIDIA GPU 16 GB+ with CUDA 13 (Linux/Windows) or Apple Silicon Mac", "20 GB+ RAM", "A fast SSD with lots of free space", "Comfort with a terminal"]
---

## Can your machine run it?

Check this before downloading anything. From the [official setup guide](https://github.com/Edge0-AI/Edge0/blob/main/edge0-infer/docs/edge0-145b.md):

|  | Minimum |
| --- | --- |
| **Windows / Linux** | NVIDIA GPU with **16 GiB+** video memory, **CUDA 13**, **20 GiB+** system RAM |
| **Mac** | Apple Silicon with Metal. Their Mac numbers come from an **M2 Ultra** desktop, so a base MacBook will be slow. |
| **Disk** | A fast NVMe SSD with plenty of free space: parts of the model stream from disk while it runs |

**How it fits:** it's a "mixture of experts" model. It has 145B parameters but only uses about 10B for each word. The busy parts sit on your GPU; the rest stream in from RAM and your SSD. That's why memory and SSD speed matter more than raw GPU power.

## The setup path

The guide is detailed; this is the order you'll follow:

1. **Clone the repo:** `git clone https://github.com/Edge0-AI/Edge0`
2. **Build `edge0-infer`** (the command-line tool) using the repo's *Getting started → Build* steps (`cpu` preset on Linux, `cpu` or `mac-metal` on Mac, or the Windows steps).
3. **Build `edge0-strata`** (the engine for this model) as described in `edge0-strata/EDGE0.md` in the repo.
4. **Download the model folder** (`Edge0-145B-q3k` or `-fp4`) from the links in the repo and keep its files exactly as provided.
5. **Check the folder is complete:**

```
export EDGE0_145B=/path/to/Edge0-145B-q3k
build/cpu/bin/edge0-infer inspect --model "$EDGE0_145B" --json
```

`"ok": true` means you're good. Missing files are listed.

1. **Chat in the terminal:**

```
build/cpu/bin/edge0-infer chat --model "$EDGE0_145B"
```

1. **Or run it as a local API** (works with any OpenAI-compatible app):

```
build/cpu/bin/edge0-infer serve --model "$EDGE0_145B"
```

Wait for the `Listening:` line, then point apps at `http://127.0.0.1:8000/v1` with model name `edge0_145b`.

On Windows, set the path with `$env:EDGE0_145B = "C:\path\to\Edge0-145B-q3k"` and use `build\windows\bin\edge0-infer.exe`.

## Let Claude Code do the build

Builds fail on small things (CUDA version, compiler, Python env). Let an agent handle it:

```
I want to run Edge0 145B locally. My machine: [OS, GPU model + VRAM, RAM, free SSD space].
Repo: https://github.com/Edge0-AI/Edge0. Follow edge0-infer/docs/edge0-145b.md and the Getting started guide exactly.

1. First check my hardware against the requirements and tell me honestly if it will work and roughly how fast. Stop if it won't.
2. Then build edge0-infer and edge0-strata step by step. Run each command, read errors, fix them, and explain what you did.
3. Don't use sudo or change system drivers without asking me.
4. When the model folder is downloaded, run `edge0-infer inspect` and fix anything missing.
5. Start `chat` and send a short test prompt. Report the first-token time and tokens per second it prints.
```

## The honest catches

- **Benchmarks are theirs.** The "beats Claude Opus 4.6 on a coding-agent test (86 vs 78)" result is Edge0's own test, and the Qwen model it's built on already scored 83.
- **Speed depends on your SSD and RAM**, not just your GPU. Slow disk = slow answers.
- **Licence:** free for personal and internal use. Building and selling a product (like a coding assistant) on it needs their permission. Read the licence in the repo before you build anything commercial.
- **One GPU at a time.** Don't run `chat` and `serve` on the same GPU together.

## Common mistakes

- **Skipping the requirements check** and spending an hour downloading for a GPU that can't run it.
- **Moving files around in the model folder.** Keep it exactly as released, or `inspect` fails.
- **Running from an external USB drive.** Streaming experts from a slow disk makes it painfully slow.
- **Comparing it to cloud AI on speed.** It's about privacy and cost, not speed.

## Lighter options

Not the hardware for it? Start with **[LM Studio](https://lmstudio.ai), [Jan](https://jan.ai) or [Ollama](https://ollama.com/download)** with a small model.

## Links

- [Edge0 repo](https://github.com/Edge0-AI/Edge0)
- [Edge0 145B setup guide](https://github.com/Edge0-AI/Edge0/blob/main/edge0-infer/docs/edge0-145b.md)
