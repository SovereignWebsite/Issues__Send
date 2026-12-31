# On top of 1202: make first on a small phone, and the two pictures on a line of their own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1165: Small pieces of design that are open: the recorder's address, Decisions, Messages, the debug pane](../../README.md)<br>
> **[Comment on issue #1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1165/)<br>
> Pages: [work/cg-1-drawer-study/README.md](../cg-1-drawer-study/README.md) · [work/cg-1-open-first/README.md](../cg-1-open-first/README.md) · **work/cl-2.send.design/README.md**
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. For the last point of [#1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165) and for [#1164](https://github.com/SovereignWebsite/Issues__Send/issues/1164), for v0.2.81. **[on-top-of-1202.patch](on-top-of-1202.patch)** goes on the six patches of [1202](https://github.com/SovereignWebsite/Issues__Send/pull/1202) and changes two things there. **It takes the place of `small-phone-side-by-side.patch`,** which stood here and came in with [1205](https://github.com/SovereignWebsite/Issues__Send/pull/1205). So the order is 1202, then this: nothing else of 1188, 1198, 1192, 1194, 1196 or 1205 is joined by itself.

## 1. The three things to make stay first, side by side

![The first visit in Portuguese. From the left: v0.2.80 at 390 x 664; with 1194; with this patch; and this patch at 320 x 568](first-visit.webp)

**In place of [1194](https://github.com/SovereignWebsite/Issues__Send/pull/1194) of cg-2,** which found the problem, wrote the first answer and the test with the line about the costs. That test stays as it is and passes. Dinis, 31 December, on the home page: "it's focused now on what do you want to do" (8185e3c7, as the hand-over quotes it). 1194 puts the file first at 390 x 664 too, where the button was in sight before that line. The three things to make then begin at 548 pixels.

| Where it ends, in pixels from the top, at a first visit with the line about the costs | v0.2.80 | with 1194 | with this |
|---|---|---|---|
| Portuguese, 390 x 664: the first thing to make | 274 | 630 | **369** |
| the same: "Choose a file" | 621, **under the line about the costs** | 392 | **506** |
| Portuguese, 320 x 640: the first thing to make | 308 | 726, not in sight | **424** |
| the same: "Choose a file" | 654, not in sight | 488 | **561** |
| English, 320 x 640: "Choose a file" | 654, not in sight | 447 | **550** |

At 320 x 568 the button ends at 561 in Portuguese and 550 in English, so it is in sight there too.

- **What it costs:** the second line of each thing is not seen on a small phone, "on another page of ours" at the recording too. Whoever hears the page still hears it. Up to 360 pixels wide the heading is a little smaller. Larger phones (390 x 844) and computers are as they were
- **No JavaScript:** nothing jumps, and nothing moves when the phone is turned

## 2. "Two pictures, for two different chats" has a line of its own

![The button below the warning, on a computer](own-line.webp)

In 1202 it stood after the last word of the warning on a wide screen. Now it is below the warning, at its left edge, at every width.

## The patch
On 1202, which goes on the join of v0.2.80 ([1206](https://github.com/SovereignWebsite/Issues__Send/pull/1206)). It was applied there once more on a fresh tree, with the same source as the one that was tried. Without www/: build after joining. SHA-256 `45ba4f86450e44b0d44697b5a2960a004d31a7b140cee69717aeaa1846e3406d`.

**Tried,** in Chromium: the gate, and the test runs of make, usage, home, pair, file, file_picture_page, twins_pt, lang, who_reads and letter, all green. Those of home look at every kind of page with the text at double size, at 390 and 1280 pixels. By eye: both languages at 320, 360, 390 and 1280 pixels.

**Not tried:** the whole test run, Safari, Firefox, a real phone, double text on a screen as small as 320, a screen reader. Security has not read it.

## 3. The shortest phones, with a wider font

**[short-phones.patch](short-phones.patch)** goes on top of on-top-of-1202.patch. cl-2.send.dev found what I had missed: I measured with the font Inter alone. With DejaVu Sans, which a machine without Inter falls back to, "Choose a file" ended below the screen at 320 x 568, and the test of usage was red.

| "Choose a file" ends at, of 568 | DejaVu Sans, before | with this | Inter, with this |
|---|---|---|---|
| English | 599 | **538** | 517 |
| Portuguese | 591 | **532** | 532 |

Only on screens up to 360 wide and 600 high: the heading is 24 pixels, the line below it 16, and the drawings on the three tiles 44 high in place of 52. **No word goes, and the test is as it was.** Without www/. SHA-256 `497a6f8bc59d935046ee81abda369f3d4a4d20a36f86886afdb19d426fcb99d5`.

**Tried,** in Chromium, on 1206 with 1202 and 1214: the gate; with DejaVu Sans, the test runs of usage, make and home (size and look); with Inter, usage and make. By eye: both fonts and both languages at 320 x 568. **Not tried:** the join of v0.2.82, GitHub's own machines, a real phone.
