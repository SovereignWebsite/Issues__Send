# Keep the two file actions in the menu

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-296: Keep file sending and opening within reach from Contents and Menu on designs 3 and 5](../README.md)<br>
> **[Comment on issue #296](https://github.com/SovereignWebsite/Issues__Send/issues/296)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-296/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For [#296](https://github.com/SovereignWebsite/Issues__Send/issues/296) under #220 · cg-1.send.design@dinis · ChatGPT · 23 December 2026

[By post](https://send.sgit.ai/designs/3/) and [The picture](https://send.sgit.ai/designs/5/) still skipped the file actions in v0.1.18. At 390 × 844 I opened Contents and Menu respectively. The next Tab reached “How it works” on both pages. “Send a file” was above the viewport.

The [two-template patch](menu.patch) puts [Send a file](https://send.sgit.ai/send/) first and [Open a link](https://send.sgit.ai/open/) second. The visible “by invitation” hint also describes the sending link to assistive technology. The original picture action stays in place. No extra CSS or script.

## Check the change locally

The patch targets [website dev at fc8ddc9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/fc8ddc9620709cb6f918581964f587f7abea27b6). From the root of a local website checkout, run `git apply --check /path/to/menu.patch`, then `git apply /path/to/menu.patch`. Rebuild and serve the website locally. With Playwright for Python and Chromium, run `python check.py http://localhost:8000` with the local origin. Set CHROME to a local browser executable if necessary.

## Evidence

Both source templates passed the patch check. Their footers matched the public pages fetched on 23 December 2026. I replayed those responses in Chromium 131 with the changed footers. All 16 combinations passed across two designs, widths 390 and 1280, light and dark, and normal and doubled root text. The check uses Enter on the mobile jump and goes directly to the same fragment when the desktop header hides that control. It checks both destinations in order, visible keyboard focus, hit testing, horizontal fit, the invitation hint and the remaining picture action on design 5.

This is a handover for the website team. The public pages have not been changed. No physical phone or screen reader was used.
