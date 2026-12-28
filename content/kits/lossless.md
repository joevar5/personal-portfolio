---
draft: true
order: 20
key: "LOSSLESS"
art: "video"
title: "Trim, split and fix videos in seconds without re-exporting"
topic: "Video"
summary: "How to use LosslessCut for the 5 jobs creators do most, with the exact clicks, and when you still need a real editor."
name: "LosslessCut"
what: "A free app that trims video without re-exporting."
problem: "Trimming two seconds means a full export."
fix: "Trimmed in seconds, at the same quality."
time: "10 min"
needs: ["Mac", "Windows or Linux", "LosslessCut (free download)"]
---

## Why it's fast

A normal editor **re-encodes** every frame when you export, even to trim two seconds. That's slow and loses a bit of quality each time.

**[LosslessCut](https://github.com/mifi/lossless-cut)** does an almost direct data copy using FFmpeg: no re-rendering. A 2-hour recording trims in seconds at the original quality. It's free on GitHub for Mac, Windows and Linux (GPL-2.0).

Download: go to the repo → **Releases** → pick your OS.

## The 5 jobs it's perfect for

**1. Trim the start and end** Open the file → set the start (press `I`) → set the end (press `O`) → Export. Done.

**2. Keep only the good parts** Mark several segments (`I` / `O`, then add a new segment with `+`). On export, choose to **merge** the segments into one file, or export each as a separate clip.

**3. Split a long recording into clips** Use **scene detection** (in the Edit / tools menu): it finds scene changes and creates segments, one file per scene. Also works with **silence** and **black frame** detection. Great for chopping a livestream or a podcast into clips.

**4. Pull the audio out (or replace it)** Open the **Tracks** panel: turn off the video track to export audio only, or add/replace/remove audio and subtitle tracks, without re-encoding the video.

**5. Change the container** MKV from OBS that won't play on your phone? Export as **MP4**. It just repackages the same video (remux), in seconds.

## Pro tips

- **Cuts snap to keyframes.** Because it doesn't re-encode, a cut may start a fraction of a second earlier than where you clicked. Leave a little room, or use a real editor for frame-exact cuts.
- **Merge needs matching files.** Joining whole files losslessly only works when they share the same codec and settings (e.g. clips from the same camera).
- **Batch it.** It has a CLI and an HTTP API, so a script (or Claude Code) can process a folder of files.

## Let Claude Code batch it

```
I have a folder of OBS recordings in ./recordings (MKV). For each file:
1. Remux to MP4 without re-encoding (use FFmpeg with -c copy, the same lossless approach LosslessCut uses).
2. Trim the first 5 seconds and the last 3 seconds.
3. Save to ./clean with the same name.
Show me the commands before running them, and report each file's duration before/after.
```

## Common mistakes

- **Expecting frame-perfect cuts.** Lossless means keyframe-based. For precise cuts, finish in a normal editor.
- **Merging clips from different sources.** Different resolutions or codecs won't join losslessly.
- **Using it for edits that change pixels.** Text, colour, zooms, captions all need a real editor (or the [EDIT kit](/kits/edit) setup).
- **Deleting the original right away.** Check the exported file plays fully first.

## Links

- [LosslessCut on GitHub](https://github.com/mifi/lossless-cut)
- Cutting silences out of talking videos? See the **[SILENCE kit](/kits/silence)**.
