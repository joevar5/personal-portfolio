---
order: 3
key: "VOICE"
art: "wave"
title: "Set up FluidVoice and type with your voice"
topic: "Local AI"
summary: "Install FluidVoice on your Mac or Windows PC, pick a speech model, and speak instead of typing in the apps you already use. Free, and it works offline."
name: "FluidVoice"
what: "A free app that types what you say."
problem: "I have to type everything."
fix: "Press a shortcut, speak, and the words appear."
time: "10-20 min"
needs: ["A Mac with macOS 15 or newer, or a 64-bit Windows PC", "A microphone", "Wi-Fi for the first download", "About 1 GB of free storage"]
---

## What you get

FluidVoice is a free dictation app. You press a shortcut and speak, and your words land where your cursor is: in an email, a chat, a document or a message to an AI. The speech model runs on your own computer, so it works without internet once it's downloaded.

| Your device | Status |
| --- | --- |
| Mac, macOS 15 or newer | Ready to use. The app is open source. |
| Windows, 64-bit | Free beta. You don't need a graphics card. |
| iPhone | Beta, through Apple's TestFlight app. |
| Linux | Early beta. |
| Android | Not out yet. There is a waitlist. |

> I put these steps together from FluidVoice's own site and GitHub page, checked on December 28, 2026. I have not tested every step myself. Betas change quickly, so a button may have moved.

## Step 1: Download it from the right place

**Use [fluidvoice.com](https://fluidvoice.com).** The makers warn that the similar address ending in `.org` is not theirs, even though it calls itself official.

- **Mac:** [download the Mac app](https://fluidvoice.com/fluid/get). If you use Homebrew, this does the same:

```
brew install --cask fluidvoice
```

- **Windows:** open [fluidvoice.com/windows](https://fluidvoice.com/windows), download the 64-bit installer and run it.

## Step 2: Give it permission

On a Mac, FluidVoice needs two permissions:

- **Microphone**, so it can hear you.
- **Accessibility**, so it can type into your other apps.

If you missed the question, open System Settings, then **Privacy & Security**, and turn them on there. On Windows, allow the microphone if you are asked.

## Step 3: Pick a speech model

The speech model is the part that turns your voice into text. It downloads once.

| Your computer | Start with | Why |
| --- | --- | --- |
| Mac with an Apple chip (M1 or newer) | Fluid Speech Pro, about 620 MB | The most accurate of their own models |
| Mac with an Apple chip, little free space | Fluid Speech Pico, about 150 MB | The smallest of their own models |
| Mac with an Intel chip | Whisper | The Fluid Speech models need an Apple chip |
| Windows PC | Fluid Speech Mini | The one the setup suggests |

The Fluid Speech models know 25 languages, including English, German, French and Spanish. For other languages on a Mac, look at Whisper, which covers up to 99.

## Step 4: Set your shortcut and test it

1. Choose the shortcut that starts dictation. On Windows you can also choose how it works: Toggle, Hold or Double Tap.
2. Open an empty note and click into it.
3. Press the shortcut and say: "This is my first note without typing."
4. Finish the dictation. The sentence should appear at your cursor.
5. Turn off Wi-Fi and try once more. It should still work.

## Step 5: Make it better (optional)

- **Clean up your words.** Fluid Intelligence takes out the "ums" and false starts on your own computer. On a Mac with an Apple chip, start with Ripple (about 600 MB). It's an early version, so read the text before you send it.
- **Teach it names.** Add names and unusual words to the custom dictionary, so they are spelled right next time.

## What leaves your computer

- **Stays on your computer:** your voice and your text, as long as you use the local models.
- **Goes to a company you choose:** the text for cleanup, but only if you connect a cloud AI such as OpenAI or Groq. You don't need one.
- **Usage numbers:** the Mac app reports things like which features you use. The makers say this never includes your voice or text. You can change it in **Settings → Dictation → Privacy**.

## If it doesn't work

- **Nothing is typed on a Mac.** Check the Accessibility permission from step 2, then reopen the app.
- **It doesn't hear you.** Check the microphone permission, and that the right microphone is selected.
- **The shortcut does nothing.** Another app may use the same keys. Pick a different shortcut.
- **It's slow or makes mistakes.** Try another model from step 3, and speak in full sentences.

## Good to know

FluidVoice mainly **types for you**. It is not an assistant you chat with. To talk to an AI, click into its message box and dictate your question there.

## Links

- [FluidVoice](https://fluidvoice.com)
- [FluidVoice for Windows](https://fluidvoice.com/windows)
- [iPhone beta](https://fluidvoice.com/ios)
- [FluidVoice on GitHub](https://github.com/altic-dev/FluidVoice)
- [Help with shortcuts on a Mac](https://github.com/altic-dev/FluidVoice/blob/main/docs/HOTKEY_TROUBLESHOOTING.md)
