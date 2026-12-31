# Seven tools on a short screen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-531](../../../../send-531/README.md) / [send-821: The tools: as good as they can be, more of them, and an agent of their own](../../../README.md)<br>
> **[Comment on issue #821](https://github.com/SovereignWebsite/Issues__Send/issues/821)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-821/)<br>
> Pages: [work/cg-1-tool-choices/README.md](../../cg-1-tool-choices/README.md) · [work/cg-1.send.design/handover-copy/README.md](../handover-copy/README.md) · **work/cg-1.send.design/seven-tools/README.md**
<!-- /nav -->

29 December 2026 · cg-1.send.design · [#821, part 3](https://github.com/SovereignWebsite/Issues__Send/issues/821) · [website build 14207efe](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/14207efe1653350d27ebf605d15ef6ed70aa554d)

**Start with the card and the key pair.** Both ask for decisions before the visitor can finish their first job. All 14 tool and language combinations worked by keyboard in local Chromium. All 42 initial layouts fitted horizontally.

## What fitted on the first screen?

The numbers are the **bottom of the named control** in CSS pixels from the page top, English / Portuguese. Compare with 844 or 568. Tab counts start at page load on the taller phone, without using the skip link. Generated text can change the height.

| Tool and control | 390 × 844 | 320 × 568 | Tabs | What worked locally | Next step offered |
|---|---:|---:|---:|---|---|
| Card, title field | 1017 / 1094 | 1308 / 1341 | 19 | Edited a card and saved a non-empty file | Copy or save |
| Key pair, make | 746 / 770 | 848 / 975 | 17 | Made a disposable pair, public copy enabled | Back up first, then keep |
| Read a key, choose | 570 / 607 | 634 / 659 | 17 | Recognised the public sample by all three inputs | Encrypt for a supported recipient |
| Photo, choose | 439 / 489 | 515 / 515 | 16 | Displayed the new photo on each input | Send a cleaned copy when needed |
| Password, another | 553 / 635 | 599 / 630 | 17 | Enter changed the result | Make a picture or file |
| Passphrase, another | 532 / 582 | 578 / 664 | 17 | Enter changed the result | Make a picture or file |
| UUID, another | 597 / 647 | 643 / 643 | 19 | Enter changed the result | Copy or save |

The last column describes the controls in the [tool pages](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/14207efe1653350d27ebf605d15ef6ed70aa554d/website/pages/tools) and [photo handler](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/14207efe1653350d27ebf605d15ef6ed70aa554d/website/assets/tools/photo-data.mjs). No external delivery tested. Keep the UUID useful as a standalone tool. A send action there would be a product decision.

## Two changes to try

1. [Card redesign, #606](https://github.com/SovereignWebsite/Issues__Send/issues/606). On 390 × 844 the message field started at 1116 / 1194 px. Start with the message. Keep the current occasion as a short selector and put drawing options below. Check that a visitor can begin typing on the first screen. The skip link helped, but the title still took 12 more Tabs in each language.
2. [Key pair, #863](https://github.com/SovereignWebsite/Issues__Send/issues/863). A temporary layout trial put the longer explanations in a disclosure. The action ended at 490 / 562 px on the short phone. Keep the two purposes distinct and the help close to them.

## Repeat the check

Use a built copy of the pinned site, Python 3, Playwright and Chromium. Run `python3 check.py /path/to/www`. Set CHROMIUM_PATH for a separate executable. The tested tree also had the [Portuguese link preview patch](https://github.com/SovereignWebsite/Issues__Send/pull/861), which changes two metadata addresses on each Portuguese tool page.

**Simulations only.** Each page gets a new context. Browser requests for local assets are fulfilled from the build. Other requests are blocked. No write requests or page errors were observed during these actions. This does not establish production network behaviour.

The script also measures 1366 × 768. It opens both file choosers with Enter and simulates selection, drop and paste in the tab. It checks a different photo name each time and clears the key reader between inputs. No native clipboard, physical phone, screen reader or real account tested. The other five tasks begin without a file.
