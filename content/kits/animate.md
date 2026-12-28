---
draft: true
order: 21
key: "ANIMATE"
art: "video"
title: "Make videos with code (beyond Remotion)"
topic: "Video"
summary: "Which of Motion Canvas, Manim and Revideo fits your video, how to start each one, and a ready prompt to hand your coding agent."
name: "Video from code"
what: "Motion Canvas, Manim and Revideo, compared."
problem: "Which tool suits my video?"
fix: "The right tool and a prompt to start."
time: "20 min per tool"
needs: ["Node.js (Motion Canvas, Revideo)", "Python (Manim)", "Claude Code or any coding agent"]
---

## Pick the tool by the job

The trick isn't one tool for everything, it's matching the tool to the video.

| You want to make... | Use | Why |
| --- | --- | --- |
| An explainer synced to your voice-over | **[Motion Canvas](https://github.com/motion-canvas/motion-canvas)** | TypeScript animations with a real-time preview editor, built to sync with a voice track |
| A maths or science lesson | **[Manim](https://github.com/ManimCommunity/manim)** (Community edition) | Python engine for explanatory maths videos: equations, graphs, geometry |
| Videos your app or agent generates on demand | **[Revideo](https://github.com/redotvideo/revideo)** | Scenes are plain TypeScript, rendered headless with `renderVideo()`, even on serverless |
| Social clips with React components | [Remotion](https://github.com/remotion-dev/remotion) | Still great; see the [FREE kit](/kits/free-video-editor) |

All three below are MIT licensed and free.

## Motion Canvas: explainers with a voice-over

Start a project:

```
npm init @motion-canvas@latest
```

Then `npm start` and open the editor in your browser. Drop your voice-over in, and time animations to it on the timeline.

Prompt for your agent:

```
In this Motion Canvas project, build a 30-second 1080x1920 explainer scene for: [topic].
Use my voice-over file [audio/vo.mp3]. Sync each visual beat to the sentence that mentions it:
[paste your script, one line per beat]
Style: [2 brand colours], one font, big readable text, max 6 words on screen.
Use generator functions and waitUntil() markers named after each beat so I can retime them in the editor.
```

## Manim: maths that animates

Install (needs Python; see the [install guide](https://docs.manim.community/en/stable/installation.html) for your OS):

```
pip install manim
```

Render a scene:

```
manim -pql scene.py MyScene
```

`-pql` = preview, low quality (fast). Use `-pqh` for final high quality.

Prompt for your agent:

```
Write a Manim Community scene (manim, not manimgl) that explains [concept, e.g. why compound interest grows so fast] in under 45 seconds.
Visual steps: [1. show the formula, 2. plot the curve, 3. highlight the turning point].
Vertical 1080x1920 (set config.pixel_width/height), dark background, one accent colour.
Keep each step a separate method so I can re-render one at a time.
```

Note: Manim Community is a fork of the original by Grant Sanderson (3Blue1Brown). Tutorials for `manimgl` won't always work in `manim`. Tell your agent which one.

## Revideo: videos your agent or app renders

Start a project:

```
npm init @revideo@latest
```

A scene is TypeScript, and you render it from code with `renderVideo()`, so it fits automation: an API route, a cron job, or your agent making 20 variations.

Prompt for your agent:

```
In this Revideo project, create a template scene that takes variables {title, subtitle, accentColor, logoUrl} and renders a 10-second 1080x1920 promo.
Then write a script that reads data/items.json and calls renderVideo() once per item, saving to output/<slug>.mp4.
Log each file's duration and size when done.
```

## Common mistakes

- **Using one tool for everything.** Manim for social promos is painful; Revideo for maths proofs is painful. Match the job.
- **Mixing Manim versions.** `manimgl` (3b1b) and `manim` (Community) have different APIs. Say which in your prompt.
- **Rendering final quality while iterating.** Use low-quality previews until the timing is right.
- **No timing markers.** Ask the agent for named markers / separate steps so you can retime without rewriting code.
- **Too much text on screen.** Code-made videos tend to cram text. Cap words per frame in every prompt.

## Links

- [Motion Canvas](https://github.com/motion-canvas/motion-canvas) · [docs](https://motioncanvas.io)
- [Manim Community](https://github.com/ManimCommunity/manim) · [docs](https://docs.manim.community)
- [Revideo](https://github.com/redotvideo/revideo) · [docs](https://docs.re.video)
