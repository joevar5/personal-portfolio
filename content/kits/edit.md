---
draft: true
order: 30
key: "EDIT"
art: "video"
title: "The 3 settings that make Claude video edits good"
topic: "Video"
summary: "Official skills, word-perfect captions and a saved \"taste\" file. Full commands and my complete taste prompt."
name: "Claude video edits"
what: "Three settings for better video edits with Claude."
problem: "Claude's edits don't look like mine."
fix: "Accurate captions, and it knows your taste."
time: "20 min"
needs: ["Claude desktop app (Code tab) or Claude Code", "Node.js 22+", "Python 3", "FFmpeg"]
---

## Setup (1 minute)

Open the **Claude desktop app → Code tab → Local**, and point it at **one folder** for your footage, references and exports. Everything lives there, so Claude can see your clips and your past edits.

Don't have the tools yet? Start with the **[free stack kit](/kits/free-video-editor)**, it installs everything with one prompt.

## Setting 1: Stop Claude guessing (official skills)

Without skills, Claude writes video code from memory, which is often out of date. Install the official ones so it reads the real docs.

Remotion agent skills (run in your project):

```
npx skills add remotion-dev/skills
```

HyperFrames plugin for Claude Code (run in your terminal):

```
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Then in prompts, name them: "Use the Remotion skills" / "Use HyperFrames for the motion graphics."

## Setting 2: Captions on every word

Captions that pop word by word, exactly when you say them, need word-level timestamps:

```
whisper footage/clip.mp4 --model small --word_timestamps True --output_format json --output_dir captions
```

Tips: - `--model small` or `medium` is much more accurate than the default for names and tech words. - Add `--initial_prompt "Claude, Remotion, HyperFrames"` (your own words) so it spells your jargon right. - Then tell Claude: "Use captions/clip.json word timings. Show max 3 words at a time, highlight the current word."

## Setting 3: Save your taste once

This is the one nobody shows. Put 3-5 videos whose editing you love in `references/` and paste:

```
Study the videos in ./references as an expert short-form video editor.

For each video, analyse (use FFmpeg to pull frames every 0.5s and Whisper for the words):
- Pacing: average shot length, how often something changes on screen, where the cuts land (on words? on beats?)
- Hook: what happens in the first 2 seconds, visually and in words
- Captions: font style, size, position, words per line, colours, how the active word is highlighted
- Colour and look: palette, contrast, grain, background style
- Motion: zooms, slides, pop-ins, how long animations take
- Sound: music volume vs voice, sound effects on cuts, silence

Then write STYLE.md in this folder:
1. A one-paragraph summary of the shared style.
2. 15-25 concrete, measurable rules ("cut every 1.5-2.5s", "captions 3 words max, 80px, bottom third").
3. A "never do" list.
4. What makes each reference different, so I can pick a flavour per video.

Rules: be inspired by these, never copy them. No copying their exact graphics, music, wording or branding.

From now on, read STYLE.md before every edit, and tell me which rules you applied.
```

Every future edit starts from your taste instead of Claude's defaults. Update STYLE.md whenever you like an edit ("add what worked in this one to STYLE.md").

## Common mistakes

- **Picking references with different styles.** 5 wildly different videos produce mushy rules. Pick ones that share the feel you want.
- **Vague style rules.** "Make it dynamic" does nothing. Ask for numbers: seconds, pixels, words per line.
- **Not saying "read STYLE.md first".** Add it to your CLAUDE.md so it's automatic.
- **Copying another creator.** The rules are for pacing and craft. Your visuals, words and music stay yours.
- **Remotion licence.** Free for solo creators and teams up to 3. Bigger companies need a company licence.

## Links

- [Remotion agent skills](https://github.com/remotion-dev/skills)
- [HyperFrames](https://github.com/heygen-com/hyperframes)
- [Whisper](https://github.com/openai/whisper)
- [Claude Code desktop docs](https://code.claude.com/docs/en/desktop)
