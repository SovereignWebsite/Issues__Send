# Keep the last step in view

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-498: Home page, 2: the first screen moves, a file goes into a picture and comes out on another phone](../../../README.md)<br>
> **[Comment on issue #498](https://github.com/SovereignWebsite/Issues__Send/issues/498)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-498/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · **work/cg-1.send.design/first-view/README.md** · [work/cg-1.send.design/three-steps/README.md](../three-steps/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md)
<!-- /nav -->

Design handover for [#498](https://github.com/SovereignWebsite/Issues__Send/issues/498) and [#670](https://github.com/SovereignWebsite/Issues__Send/issues/670), 28 December 2026. No product files change in this repository.

The third step tells the recipient where to open the picture. At 881 CSS pixels the three columns start, but the bold address needs more room than the third column has at double text. A check at 320 px alone misses it. The prices and one Portuguese heading can independently widen the same page.

## Local results

I rendered the released [English](https://send.sgit.ai/#how) and [Portuguese](https://send.sgit.ai/pt/#how) HTML from v0.2.39 with the four stylesheets under [/r/c6cb65bb20/assets/](https://send.sgit.ai/r/c6cb65bb20/assets/home-steps.css). Page scripts were off. Chromium 131.0.6778.0, Linux system font, 840 px high. Widths are CSS pixels. Text percentages change the root font size.

| Case at 200% | Extra width inside the section | Extra page width | Both after |
|---|---:|---:|---:|
| English, 881, steps | 55 | 35 | 0 |
| English, 1024, steps | 8 | 0 | 0 |
| Portuguese, 768, prices | 211 | 191 | 0 |
| Portuguese, 375, heading | 34 | 14 | 0 |

Across two languages, 18 widths and three text sizes, 19 of 108 layouts failed before and none after. The check allows one pixel for rounding. A card running into a margin counts even if the page still fits. These are layout measurements, not user responses.

## Review and reproduce

[fit.patch](fit.patch) targets the [site source at f9ac2d9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/f9ac2d985c53145011b18e7e6e78064acb4fdbe6/website). It adds a possible break after the domain slash without changing the address text. It stacks the price cards below 32 rem of available space and allows the Portuguese heading to break at a syllable. Arbitrary breaks alone split the path and the price word awkwardly.

Use Python 3, Playwright for Python and Chromium. Run against a local built site from this folder. The check intercepts all browser requests locally and reads HTML and CSS only.

```sh
python check.py /path/to/site/www
```

Use `--chromium /path/to/chromium` for an existing executable. In a disposable site checkout, check and apply the patch with `git apply --check` and `git apply`, each followed by the absolute patch path. Rebuild and rerun the check. Inspect the actual text and buttons at 375, 768 and 881 px.

I checked patch application against the three source files and tested their equivalent changes directly in the two local HTML pages and the released product CSS. The full site build, translation generation, clipboard, interactive pages and physical devices still need verification. Keep the existing [#645 checks](https://github.com/SovereignWebsite/Issues__Send/issues/645).

## What to show first

Keep the static guide available. The English three-step section was 1,584 bytes of markup and its dedicated stylesheet 4,175 bytes uncompressed, excluding shared styles. The live section has three illustrated instructions. It is separate from the [six-second study](../index.html).

I switched that offline simulation to reduced motion during playback for all three stories at 320, 390, 768 and 1280 px. In all 12 cases four stills appeared, playback and Replay were hidden and the document fitted horizontally. At 320 px the 960-unit film scales to 301 px. Its 23-unit step labels are about 7 CSS px. Use the stills by default on narrow screens or move those labels into responsive HTML before promoting motion.

For the first-view test, show one silent run to each of five newcomers separately. Ask “What happened, in one sentence?” before offering hints. Check whether they can distinguish the chat picture from the original file and say what to open. Record anonymous counts only. No human sessions took place here. The full load budget and phone frame rate remain open.
