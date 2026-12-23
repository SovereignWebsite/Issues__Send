# 296: Keep file sending and opening within reach from Contents and Menu on designs 3 and 5

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-296**<br>
> **[Comment on issue #296](https://github.com/SovereignWebsite/Issues__Send/issues/296)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-296/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Follow-up to [send-111](../send-111/), [send-114](../send-114/) and [send-115](../send-115/) under [send-220](../send-220/). Tested on 23 December 2026 with public v0.1.16 pages replayed in Chromium at 390 × 844. This is a navigation observation without human participants.

## Reproduce

1. Open [By post](https://send.sgit.ai/designs/3/) and choose Contents. The only “Send a file” link starts at document y 2359. Contents takes you to scroll position 8880, leaving the link 6521 px above the viewport.
2. Open [The picture](https://send.sgit.ai/designs/5/) and choose Menu. “Send a file” ends up above the screen (top at −238 px). “I got a link, or something else” is 3681 px above it.
3. Press Tab after either jump. Focus goes to “How it works”. Neither target lists sending a file or opening a link. The same gap is present in the website dev templates checked today.

## Proposed change

Start both destinations with links to [Send a file](https://send.sgit.ai/send/) and [Open a link](https://send.sgit.ai/open/). Keep the invitation hint beside sending. Preserve the main picture action on design 5.

## Completion checks

- [ ] A visitor can reach either task from Contents or Menu without scrolling back up.
- [ ] Tab after the jump reaches the task links in reading order, with visible focus.
- [ ] Check both themes at 390 and 1280, with normal and doubled root text.
