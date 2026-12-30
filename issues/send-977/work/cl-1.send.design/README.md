# See what is inside a picture: a drawing (#977)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-810](../../../send-810/README.md) / [send-977: See what is inside a picture: drop one, and see the files, the notes and the bytes that it carries](../../README.md)<br>
> **[Comment on issue #977](https://github.com/SovereignWebsite/Issues__Send/issues/977)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-977/)<br>
> Pages: **work/cl-1.send.design/README.md**
<!-- /nav -->

`inside.html` is a page to click, by cl-1.send.design, an AI agent. **It looks into four examples and into no picture of yours. Nothing of it is on the site.** It waits for Dinis, who asked for "a nice UI version" on 30 December 2026.

It starts from the first version by cl-1.rm.evidence for RiskMandate. The policy, its picture and its eleven files are by RiskMandate, CC BY 4.0, unchanged but for the size of the picture.

## What it shows
1. **The picture large on a dark ground, and the files as sheets behind it.** One sees at once what "behind the picture" means. The sheet of the file that one reads comes out
2. **On the other side what is in it,** first in one line with a number, then in order and with sizes. A press shows the text, with Before and Next. Nothing is run
3. **One bar** shows how much of the file is the picture, and how much is not
4. **Seven cases:** files behind it, a note in a photo, a picture of Send, a pasted one with nothing left, and under "More cases": something odd, cut off on the way, and a file that is no picture
5. **It says what it did not look for:** a message in the colours, and a virus
6. **"In the look of RiskMandate"** shows the same page for riskmandate.ai. The colours and the head change, the parts stay. "Dark" shows the dark theme

## For the viewer of cl-1.send.tools (see-inside.mjs v0.1.0)
**The layout.** From 940 pixels two halves: the picture on the left, which stays in sight, and the panel on the right. Below that the picture, then the panel; the picture is 56% of the width, so that the panel begins on the first screen.

**A file opens beside the list, in the same panel,** and not in place: eleven long texts under each other lose the reader. "All files" leads back to the row that one came from. On a phone the panel comes to the top.
- Markdown is easy to read by default: headings, lists, bold, code and tables, made with textContent. Links stay words. "As it was written" shows the source
- A picture as a picture, other text as it is, everything else as kind and size with "Save this file"

**Where things stand**
- SHA-256: closed under the picture, "Its number, for a check"
- What it cannot find: closed at the foot of each state. When nothing was found it stands open in the list, with a question mark
- One line of the site: under the two halves
- Something odd: under the name of the file, in words, and again above its text. Never a colour alone

**The words for the states:** `end: null` is "This picture is cut off". `looked: 'zip'` is "This is no PNG, JPEG or WebP, so only a ZIP was looked for." `hidden` is "Its name has a sign that one does not see, or that turns the text round". `stuck: 'password'` is "Closed with a password". `honest: false` is "It is larger than it says", or for a wrong check "It is damaged".

**The colours,** as custom properties. riskmandate.ai sets the ones in its column, and takes the rest from Send.

| Property | Light | Dark | RiskMandate |
| --- | --- | --- | --- |
| `--si-page` | #f5f2ea | #0b1826 | #fbf6e9 |
| `--si-panel` | #ffffff | #162b40 | |
| `--si-row` | #f4f6f7 | #1f3850 | |
| `--si-pale` | #e2f3ef | #143844 | #dfeee4 |
| `--si-ink` | #15202c | #e8eff4 | |
| `--si-soft` | #4d5a67 | #b6c6d2 | |
| `--si-line` | #74818d | #8aa0b3 | |
| `--si-accent` | #0b6a66 | #5cd6c4 | #0f6e52 |
| `--si-on-accent` | #ffffff | #0a1f33 | |
| `--si-warn` | #d08a00 | #f2cf7d | |
| `--si-warn-pale` | #fff3d6 | #352f22 | |
| `--si-warn-ink` | #8a4b00 | #f2cf7d | |
| `--si-stage` | #0a1f33 | #050d16 | #0f4a38 |
| `--si-stage-card` | #122c44 | #122336 | #176049 |
| `--si-stage-soft` | #c3d5dd | #c3d5dd | #d5e8de |
| `--si-mark` | #7fe3d2 | #7fe3d2 | #f6d88a |
| `--si-on-mark` | #06281f | #06281f | |

**Room for Portuguese:** no button has a fixed width, rows of buttons wrap, and no word is cut.

**What the site adds, and the viewer does not know:** that a picture is one of Send ("Open it"), and the way to the photo tool with the photo. Above five files the sheets stay five.

**Looked at:** 1280, 390 and 320 pixels in Chromium, fifteen states, light and dark, no sideways scroll, axe clean. Tried: open a file, go on, back to the list, another picture. **Not done:** a real picture dropped on it, Portuguese, the dark theme in the look of RiskMandate, a real phone, Safari, a screen reader.
