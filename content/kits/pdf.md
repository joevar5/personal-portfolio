---
order: 2
key: "PDF"
art: "page"
title: "Convert a PDF before you give it to Claude"
topic: "Prompting"
summary: "Give Claude one link and one short message. It sets up Microsoft's free converter and turns your PDF into light, clean text. Plus the PDFs to leave alone."
name: "MarkItDown"
what: "A free Microsoft tool that turns a PDF into clean text."
problem: "PDFs eat up my Claude limit."
fix: "Light, clean text Claude reads once."
time: "5 min"
needs: ["The Claude desktop app (paid plan) or the ChatGPT desktop app with Codex", "A PDF you use often"]
---

## Why convert a PDF first

Claude takes in every page of a normal PDF **twice**: once as text and once as a picture. That uses up your limit faster.

Microsoft has a free tool called **MarkItDown** that keeps the text and drops the pictures. You don't install it yourself. You give Claude the link and it does that for you.

## Step 1: Open your PDF's folder

Put your PDF in a folder, for example one called **PDFs**.

**Claude desktop app:** click the **Code** tab, choose **Local** under the message box, then **Open folder** and pick that folder.

**Codex:** open the ChatGPT desktop app, pick **Codex**, then open the folder.

> This is not possible in a normal Claude chat. If you attach the PDF there, Claude has already read the heavy version. Use the Code tab (paid Claude plan) or Codex.

## Step 2: Paste this message

Change the file name. Type it, don't attach the PDF.

```
Please install this and set it up for me: https://github.com/microsoft/markitdown

Then use it to turn "report.pdf" in this folder into a text file, saved next to it. Don't open the PDF yourself, only convert it. Keep my original.

I'm not technical, so do everything yourself. Tell me when it's ready, and warn me if the text came out empty or messy.
```

Click **Allow** when it asks. The first time takes a minute or two.

**You should see** a new file next to your PDF, called something like `report.md`.

## Step 3: Ask your question

Stay in the same chat:

```
Use only the converted file. [Your question, for example "What are the 5 biggest cost changes and why?"]
Quote the line behind every number. If it isn't in the document, say so.
```

Want it in a normal chat? Drag the new file in there instead of the PDF.

## Next time, say one sentence

Paste this once:

```
Remember how you did this as a skill called "pdf-to-text", so next time I can just say "convert this PDF" in any folder.
```

Then open a new chat and say **"Convert all the PDFs in this folder."**

## Which PDFs to convert

| Your PDF | What to do |
| --- | --- |
| Mostly text (contracts, articles, notes) | Convert it |
| Reports with simple tables | Convert it, then check one table |
| Scans, photos, handwriting | Give Claude the real PDF |
| Charts or design matter | Give Claude the real PDF |
| Research papers in two columns | Give Claude the real PDF |

**Quick test:** try to select a sentence in the PDF with your mouse. If you can't, it's a scan. Don't convert it.

## What I got when I tested it

| Test file | Lighter by |
| --- | --- |
| 2-page report, full of tables | 79% |
| 1-page text document | 59% |
| 14-page research paper, two columns | 20%, with many words glued together |
| A scanned page | Nothing came out |

These are my own estimates, not Anthropic's numbers. Your files will be different.

## Common mistakes

- **Attaching the PDF to the chat.** Then Claude reads the heavy version anyway. Type the file name instead.
- **Converting everything.** If the chart is the point, the text version loses it.
- **Trusting it without a look.** Compare one row of numbers with the PDF.
- **Expecting the same with Word files.** Claude already reads those as text only.

## Links

- [MarkItDown by Microsoft](https://github.com/microsoft/markitdown), the link in the message
- [Claude desktop app](https://claude.com/download)
- [ChatGPT desktop app](https://chatgpt.com/download)
- [Anthropic: how Claude reads PDFs](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
