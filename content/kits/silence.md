---
draft: true
order: 23
key: "SILENCE"
art: "wave"
title: "Cut the silences out of talking videos automatically"
topic: "Video"
summary: "Install auto-editor, the 3 commands that matter, the settings for natural-sounding cuts, and how to send the result to Premiere, Resolve or Final Cut."
name: "auto-editor"
what: "A free tool that cuts the pauses out of a video."
problem: "Half an hour spent cutting pauses."
fix: "Silences gone in seconds."
time: "10 min"
needs: ["Mac", "Windows or Linux", "A talking-head video", "Optional: Premiere / DaVinci Resolve / Final Cut Pro"]
---

## What it does

**[auto-editor](https://github.com/WyattBlue/auto-editor)** is a free (public domain) command-line tool that reads your video's loudness and cuts out the dead space: pauses, breaths, the bit before you start talking. What used to be 30 minutes of blading the timeline takes seconds.

It cuts by **loudness** (or motion). It doesn't pick your best take or judge content: that part stays yours.

## Install

Follow the official [Installing page](https://auto-editor.com/installing) for your OS. Not a terminal person? There's also a [desktop app and an online version](https://app.auto-editor.com/download).

Or ask Claude Code:

```
Install auto-editor on my [Mac/Windows/Linux] using the official instructions at auto-editor.com/installing, then run `auto-editor --help` to confirm it works.
```

## The 3 commands that matter

**1. Cut the silence**

```
auto-editor my-video.mp4
```

You get `my-video_ALTERED.mp4` next to the original. Your original is never touched.

**2. Keep it natural with margin**

```
auto-editor my-video.mp4 --margin 0.2sec
```

`--margin` keeps a little silence around each cut so it doesn't sound choppy. 0.2s is the default; try **0.1s** for fast-paced reels, **0.3-0.4s** for calmer tutorials.

**3. Export a timeline you can still edit**

```
auto-editor my-video.mp4 --export premiere
auto-editor my-video.mp4 --export resolve
auto-editor my-video.mp4 --export final-cut-pro
```

Instead of a finished file you get a project/timeline with every cut as a separate clip, so you can undo any cut that went too far. (ShotCut, Kdenlive and EDL exports exist too.)

## Tune it for your recording

| Problem | Fix |
| --- | --- |
| Quiet words get cut | Lower the threshold: `--edit audio:-24dB` (default is around -19dB) |
| Background noise counts as talking | Raise it: `--edit audio:-15dB`, or clean the audio first |
| Cuts feel too tight | `--margin 0.3sec` |
| Screen recording with no voice (cut when nothing moves) | `--edit motion:threshold=0.02` |

Test on a 1-minute clip first, then run the full video.

## Let your coding agent run it

auto-editor ships an agent skill:

```
npx skills add WyattBlue/auto-editor
```

Then:

```
Use auto-editor on every .mp4 in ./raw. Margin 0.15s. Export a Premiere timeline for each into ./timelines, and tell me how much time was removed from each video.
```

## Common mistakes

- **Running it on music or B-roll.** It'll cut the quiet parts of your soundtrack. Use it on voice tracks.
- **Margin of 0.** Sounds robotic and clips the start of words.
- **Exporting a final MP4 when you still want control.** Export a timeline instead, so every cut can be undone.
- **Noisy room audio.** Clean the audio first (noise reduction), then cut. Otherwise noise looks like talking.

## Links

- [auto-editor on GitHub](https://github.com/WyattBlue/auto-editor)
- [Install guide](https://auto-editor.com/installing)
- Need precise trims without re-encoding? See the **[LOSSLESS kit](/kits/lossless)**.
