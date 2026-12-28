---
draft: true
order: 32
key: "FREE"
art: "video"
title: "The free Claude video editor stack"
topic: "Video"
summary: "Every free tool behind the \"Claude video editor\" people sell, how to install all of it with one prompt, and your first edit."
name: "Free video editor"
what: "The free tools behind paid \"Claude editors\"."
problem: "People charge for a Claude video editor."
fix: "The same kind of setup, free, from one prompt."
time: "30 min"
needs: ["Claude Code (desktop app or terminal)", "Mac / Windows / Linux", "Node.js 22+"]
---

## The stack (all free for solo creators)

| Tool | Job | Licence |
| --- | --- | --- |
| **[Remotion](https://github.com/remotion-dev/remotion)** + its [agent skills](https://github.com/remotion-dev/skills) | Turns code into video: layouts, text, cuts, renders MP4 | Free for individuals and companies up to 3 people; bigger companies need a licence |
| **[HyperFrames](https://github.com/heygen-com/hyperframes)** by HeyGen | Motion graphics from HTML, with a Claude Code plugin | Apache 2.0, no per-render fees |
| **[Whisper](https://github.com/openai/whisper)** | Captions with a timestamp for every word | MIT |
| **[FFmpeg](https://ffmpeg.org)** | Cuts, joins, compresses, exports | Free (LGPL/GPL) |
| **[yt-dlp](https://github.com/yt-dlp/yt-dlp)** | Downloads reference videos you're allowed to use | Public domain |
| **Claude Code** | The editor: you describe the edit, it writes and runs the code | Your Claude plan |

So what are paid "Claude editors" selling? Mostly the setup. Here it is.

## Step 1: Make a project folder

Create one folder, e.g. `video-studio`, with three subfolders: `footage/`, `references/`, `exports/`.

Open the **Claude desktop app → Code tab → Local**, and pick that folder. (Or open a terminal in it and run `claude`.)

## Step 2: Let Claude install everything

Paste this into Claude Code:

```
Set up a video editing studio in this folder. My OS is [Mac / Windows / Linux].

Install and verify, one at a time, and stop to tell me if anything fails:
1. FFmpeg (check with: ffmpeg -version)
2. yt-dlp (check with: yt-dlp --version)
3. Python 3 + OpenAI Whisper (pip install -U openai-whisper; check with: whisper --help)
4. Node.js 22+ (check with: node -v)
5. A Remotion project in ./remotion (npx create-video@latest), then Remotion's agent skills: npx skills add remotion-dev/skills
6. HyperFrames Claude Code plugin: claude plugin marketplace add heygen-com/hyperframes, then claude plugin install hyperframes@hyperframes

Use the official install method for my OS (Homebrew on Mac, winget on Windows, apt on Linux) and never use sudo without asking.
When done, render a 5-second 1080x1920 test video into ./exports/test.mp4 that says "Studio ready" and show me the path.
```

If a step fails, paste the error back to Claude and say "fix this and try again".

## Step 3: Your first real edit

Drop a talking-head clip into `footage/` and paste:

```
Edit footage/[clip name].mp4 into a vertical 1080x1920 reel:
1. Transcribe it with Whisper using --word_timestamps True and save the JSON.
2. Cut out silences longer than 0.4 seconds and the "um"s.
3. Add word-by-word captions in the lower middle, max 3 words on screen, white with a dark outline.
4. Add a 2-second title card at the start: "[your hook]".
5. Render to exports/ and tell me the length before and after.
Show me the plan before you start.
```

## Step 4: Make the edits actually good

The tools are only half of it. The three settings that make edits good (official skills, word-level captions and a saved "taste" file) are in the companion kit: **[the 3 settings kit](/kits/edit)**.

## Common mistakes

- **Skipping the agent skills.** Without them Claude writes Remotion code from memory and guesses old APIs. With them it follows the current docs.
- **Huge source files.** 4K 60fps phone footage renders slowly. Ask Claude to make a 1080p proxy first.
- **Using the Whisper "tiny" model for captions.** It mishears names. Use `small` or `medium` (slower, much more accurate), and give Whisper a prompt with names and jargon.
- **Downloading other creators' videos to repost.** yt-dlp is for references you study, not content you re-upload.
- **Remotion at a bigger company.** It's free for solo creators and teams up to 3. Check the licence if you're larger.

## Links

- [Remotion agent skills](https://github.com/remotion-dev/skills)
- [HyperFrames](https://github.com/heygen-com/hyperframes)
- [Whisper](https://github.com/openai/whisper)
- [FFmpeg](https://ffmpeg.org) · [yt-dlp](https://github.com/yt-dlp/yt-dlp)
