# 461: A HEIC photo goes out as a JPEG, so that everybody can open it and nothing hidden goes with it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-450](../send-450/README.md) / **send-461**<br>
> **[Comment on issue #461](https://github.com/SovereignWebsite/Issues__Send/issues/461)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-461/)
<!-- /nav -->

> Dinis, 25 Dec 2026: "So I think we should convert always to jpeg (or is png is better?)"

**JPEG, not PNG.** For a photo a PNG is several times larger, and could pass the 20 MB that fit into a picture. PNG is for drawings and screenshots.

## Why

- **Who gets it can open it.** Many computers and most browsers do not show a HEIC
- **It is clean because it is new.** Only the dots are drawn again. A place, a name, a thumbnail or data that we do not know cannot come along, so there is nothing to recognise first

## What the person sees

- One line: "Made into a JPEG, without place, time and phone". Behind it, the sizes, what does not come along, and **"Send it as it is"**, the HEIC byte for byte
- What does not come along is said: the extra brightness for HDR screens, depth, and a little quality, because a JPEG is compressed again
- In a zip, and in the photo tool, the same

## How

- **A browser that can show a HEIC** (Safari, by what is written about it; to be tried) draws it and writes the JPEG. No new library
- **A browser that cannot** needs a decoder of our own. That is a large library, with licences and patents to look at, and one more thing that reads a file from outside. Not in the first step. There the cleaning in place of [send-450](../send-450/) (v0.1.69) stays, and what it does not know goes as it is, and is told
- To be measured before it is switched on: a photo of 48 megapixels against the limit for a canvas on an iPhone; which way is up; the colours (Display P3); the size at quality 0.9 to 0.95; memory
- If the size of the drawing is not the size of the photo, or the browser gives nothing, the way of v0.1.69 is taken. Never a smaller photo without a word

## Done when

- [ ] A HEIC in Safari goes out as a JPEG with the same width and height, upright, with the right colours, and another program finds no Exif and no XMP in it
- [ ] "Send it as it is" sends the HEIC byte for byte
- [ ] What does not come along stands on the page before the press on send
- [ ] A browser that cannot show a HEIC does what v0.1.69 does
- [ ] Tried on a real iPhone, with a photo of 12 and one of 48 megapixels

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev@dinis
- Waits for: v0.1.69, and a try on a real iPhone or iPad
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 25 Dec 2026, about 17:25 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
