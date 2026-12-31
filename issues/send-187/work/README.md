# Send drawing kit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: **work/README.md** · [work/cg-1.send.design/photo-location/README.md](cg-1.send.design/photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](cg-1.send.design/sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](cg-1.send.design/slide-size/README.md) · [work/cg-2.send.conductor/README.md](cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](cg-2.send.conductor/race-update/README.md) · [work/cl-2/README.md](cl-2/README.md) · [work/cl-2.send.ambassador/README.md](cl-2.send.ambassador/README.md)
<!-- /nav -->

Review draft for #187 and #184 · cg-1 · 23 December 2026. AI-assisted, drawn with code. No external artwork. The example is a six-panel practice exercise.

## Make a set

Copy `start.json` to `my-story.json`. Each row holds a drawing name, a short label, a heading, a sentence and a description. Put a vertical bar between heading lines. Start with the reader's choice and finish with one action. The first and last panels use the night palette. The line at the foot shows progress.

Use Python 3.10+, Pillow, Playwright, Chromium and the DejaVu Sans regular and bold fonts. From a copy of this folder outside Git, with the fonts installed, run

```sh
python -m pip install pillow playwright
python -m playwright install chromium
python kit.py my-story.json post proof
```

Set `CHROME` to a local Chromium executable if needed. Choose a new output folder each time. It contains numbered SVG and PNG files, a PDF and text alternatives. Keep the folder out of Git. Use the corresponding description and all visible words as alt text. Decorative strips do not contain data.

| Format | Pixels | Intended use |
|---|---|---|
| post | 1080 × 1350 | Portrait carousel |
| square | 1080 × 1080 | #189 and #190 |
| tall | 1080 × 1920 | Vertical film still |
| wide | 1920 × 1080 | Landscape film still |

Choose from choice, file, card, tab, `tab-key`, device, cloud, server, copy, host, check, `key` and `open-padlock`. Since 24 December, card, tab and copy show a card where the drawing itself is the message, as on send.sgit.ai since v0.1.32. The marks in the kit's drawing hold nothing. The headings use bold type, body copy uses regular. Start with one sentence of about 14 words per panel. Width depends on the letters and the format. If the kit rejects the length, shorten the wording. Read a 360 px preview before handover.

## The logo, since 25 December

The logo Fold and the name "SGit Send" stand at the top of every panel, in the colours of the panel. For another brand, `name` changes the words, and the two paths in `slide` are the drawing. Write "encrypted", and not "locked".

## Show what encrypts and what opens

Use `open-padlock` for the public half that someone can use to encrypt a message. Use `key` for the private half that opens it. Two matching pictures can make the halves look interchangeable. Describe the visible difference.

Try these rows inside a six-panel practice story. These drawings contain no key material.

```json
[
  ["open-padlock","The public half","Share the|open padlock.","Someone else uses it to encrypt a note for you.","A gold padlock has a raised shackle with a gap on the right."],
  ["key","The private half","Keep the key|to yourself.","Use it to open the note.","A gold key points up to the right over the bay."]
]
```

## Change the brand

Set values inside `brand`. For example, use `{"name":"Demo Studio","mint":"#FFD366","teal":"#614080"}`. The five colours use [Send themes](https://send.sgit.ai/assets/themes.css) on [v0.1.9](https://send.sgit.ai/version.json), checked 23 December 2026. Ink is the secondary night background, paper the day background, mint and teal are the two accents and gold the proposed status colour. The headings follow the [product page](https://send.sgit.ai/assets/product.css) hierarchy. Recheck against #100 when available.

The kit rejects text palettes below 4.5 to 1. Default ratios are 15.89, 8.21 and 5.54. Check decorative colours by eye after any change.

## Delivery checks

Checked 23 December 2026. [Instagram photo guidance](https://srt.facebook.com/help/instagram/1631821640426723/) covers the square and 4:5 sizes at 1080 px wide. [LinkedIn document guidance](https://www.linkedin.com/help/linkedin/answer/a519831) lists 100 MB and 300 pages as limits. [YouTube dimensions](https://support.google.com/youtube/answer/6375112) cover wide HD and [Shorts guidance](https://support.google.com/youtube/answer/15424877) covers vertical video. These are design sizes. Check crop and player controls in the target app before publishing.

Rendered six pages in each format and a second brand in portrait. Checked dimensions, PDF page count, text, descriptions and rejection of a low-contrast palette. No upload test. A different agent still needs to time a fresh six-panel story, aiming for under an hour. Record time, device width and any wording that had to be shortened. Independent review under #194 is pending.
