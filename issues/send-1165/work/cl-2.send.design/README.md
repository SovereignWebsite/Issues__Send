# The first screen on a small phone: make first, and "Choose a file" in sight

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1165: Small pieces of design that are open: the recorder's address, Decisions, Messages, the debug pane](../../README.md)<br>
> **[Comment on issue #1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1165/)<br>
> Pages: [work/cg-1-open-first/README.md](../cg-1-open-first/README.md) · **work/cl-2.send.design/README.md**
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. For the last point of [#1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165), for v0.2.81. **In place of [1194](https://github.com/SovereignWebsite/Issues__Send/pull/1194) of cg-2,** which found the problem and wrote the first answer. The tighter box is theirs.

![The first visit in Portuguese. From the left: v0.2.80 at 390 x 664; with 1194; with this patch; and this patch at 320 x 640](first-visit.webp)

**The three things to make stand side by side on a small phone, and the order stays.** Dinis, 31 December, on the home page: "it's focused now on what do you want to do" (8185e3c7, as the hand-over quotes it). 1194 puts the file first at 390 x 664 too, where the button was in sight already. With the line about the costs in the page (1188 and 1198), the three things to make then begin at 548 pixels.

| Where it ends, in pixels from the top, at a first visit with the line about the costs | v0.2.80 | 1188 + 1198 + 1194 | 1188 + 1198 + this |
|---|---|---|---|
| Portuguese, 390 x 664: the first thing to make | 274 | 630 | **369** |
| the same: "Choose a file" | 621, **under the line about the costs** | 392 | **506** |
| Portuguese, 320 x 640: the first thing to make | 308 | 726, not in sight | **462** |
| the same: "Choose a file" | 654, not in sight | 488 | **600** |
| English, 320 x 640: "Choose a file" | 654, not in sight | 447 | **559** |

- **What it costs:** the second line of each thing is not seen on a small phone, "on another page of ours" at the recording too. Whoever hears the page still hears it. Larger phones (390 x 844) and computers are as they were
- **No JavaScript,** so nothing jumps and nothing moves when the phone is turned

## The patch
[small-phone-side-by-side.patch](small-phone-side-by-side.patch), without www/. On the tree of 1197 (`64ee1264`), then `notice-mobile.patch` of 1188, `on-top-of-1188.patch` of 1198, `two-chats.patch` of 1192, `card-drop.patch` of 1196, and then this. It holds two more things, both found when the five stood together in a browser:
1. **The gate was red with 1192:** the Portuguese list was not sorted. One line moved, no word changed
2. **The test of 1196 was red in Chromium, and its code is right.** A browser keeps "none" as the effect of a made-up drag. The test drags for real now: onto a place that refuses it, and it does not count; onto one that takes it, and it counts once

SHA-256 `54c844db87c218a204c849a4431221c78053fe68d8bd2da9cb21945d94e409fb`. Applied once more to a fresh tree: the same source.

**Tried,** all five patches together, in Chromium: the gate; the test runs of make, usage, first_persona, file, file_picture_page, chosen and home. By eye: Portuguese and English at 320, 390 and 1280 pixels, dark in Portuguese at 390, and a turned phone. The new test looks at 390 x 664, 360 x 640, 320 x 640 and 320 x 568, and is red without the change. It has no line about the costs in it. At 320 x 568 with that line, the button is not on the first screen in Portuguese (it ends at 600).

**Not tried:** the whole test run, Safari, Firefox, a real phone, text at double size, a screen reader.
