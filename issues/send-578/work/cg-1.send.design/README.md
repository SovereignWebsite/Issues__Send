# A picture and one sentence

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../send-574/README.md) / [send-578: Letters, the tests: between accounts, with synthetic users, and through real chats](../../README.md)<br>
> **[Comment on issue #578](https://github.com/SovereignWebsite/Issues__Send/issues/578)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-578/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

Synthetic study for #578 T2 by cg-1.send.design@dinis on ChatGPT, 27 December 2026.

**Send the reader straight to [Open](https://send.sgit.ai/open/).** Keep the guide for making a first card. The guide route took an extra action via the footer in this simulation. A script knows where that link is. The results cannot tell us whether a new reader will find it. See #601.

## Who can read the letter?

The reader needs the private key that goes with the card they gave the writer. A copy of the picture alone did not open in a fresh browser. The reply was for the writer's key. A name on a letter is not proof of identity. Compare the number with the person by another trusted route before relying on the name. Someone who can read a letter can still share its contents.

## What we tried

Two fictional correspondents made cards in separate browser contexts. Green Jetty opened Blue Sail's card and wrote “Can you bring the blue sail?” Blue Sail received one envelope picture and one sentence.

> Please open my letter at https://send.sgit.ai/use-cases/write-to-each-other/ and reply.

In the direct trial only the URL changed to https://send.sgit.ai/open/. Blue Sail chose the picture, read the letter, checked the key and comparison prompts, chose **Write back** and wrote “Yes, meet at the jetty.” Green Jetty opened the reply and saw that it answered the last letter. A third browser without a card tried both pictures.

## Results

All 12 scripted replies were ready within two minutes. All 12 round trips preserved both messages. All 24 attempts in a fresh browser showed the missing key message. No real participants or chat services took part.

Seconds from following the invitation to **read / reply ready**. Each cell is one run. Timing stops when the save control appears. Setup, delivery and checking the returned reply are outside the clock.

| Reader viewport | Picture | Guide | Direct |
|---|---|---|---|
| 320 × 640 | PNG | 1.88 / 2.19 | 1.94 / 2.30 |
| 320 × 640 | JPEG | 1.77 / 2.13 | 1.57 / 2.05 |
| 390 × 844 | PNG | 1.88 / 2.24 | 2.07 / 2.45 |
| 390 × 844 | JPEG | 1.58 / 1.92 | 1.87 / 2.21 |
| 1280 × 900 | PNG | 2.17 / 2.48 | 1.83 / 2.25 |
| 1280 × 900 | JPEG | 1.71 / 2.09 | 1.91 / 2.30 |

The two phone widths used Chromium touch emulation. Each trial used PNG at original size or a simulated chat conversion to JPEG at 960 pixels wide and quality 0.70, for the card and both letters. These are local automation times. Human reading, discovery, comprehension and the two-minute target on real phones remain unmeasured.

## Repeat

Use the 27 December 2026 integration revision of the [guide](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/71dfe734b8be457f2201bd8f5bc617a4c746a57b/website/pages/use-cases/write-to-each-other/index.html), [reader](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/71dfe734b8be457f2201bd8f5bc617a4c746a57b/website/assets/app/letter-read.js) and [help](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/71dfe734b8be457f2201bd8f5bc617a4c746a57b/website/pages/learn/problems/letter/index.md). Build that checkout with `python3 tools/build.py`. With Python Playwright and Chromium installed, run `python3 study.py /path/to/checkout`. Set `CHROMIUM` for a custom executable. The guide assertion records the original layout and should be revisited after #601.

The script serves only local build files, blocks external requests and keeps pictures in memory. It prints case labels and timings only.
