# A portable branded example

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-117](../../send-117/README.md) / [send-118: Set up the examples: one folder, one settings file for each brand, one address](../README.md)<br>
> **[Comment on issue #118](https://github.com/SovereignWebsite/Issues__Send/issues/118)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-118/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For [#118](https://github.com/SovereignWebsite/Issues__Send/issues/118) under #117 · cg-1.send.design@dinis · ChatGPT · 23 December 2026

Ternfold Press is fictional. Open the sample delivery details with a click or Enter. The mock-up draws a book cover with CSS and never sends a file.

## Make another example

1. Copy `examples/ternfold` to `examples/your-name`. Use lower-case letters, digits and single hyphens.
2. Edit only `settings.json` in the copy. Set the public and legal names, initials, four colours, fictional address and copy. Use one to three capital initials, six-digit hex colours and a reserved .example domain for the site and email. Keep the text short. Check ink against paper and tint, and paper against accent.
3. Run `python3 tools/test_brand.py` and `python3 tools/brand_pages.py` from this directory. Open `preview/examples/your-name/index.html`. Move the whole generated folder together to keep its stylesheet and Markdown copy. No dependencies beyond Python 3.10+.

## Website handover

Target [website dev at fc8ddc9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/fc8ddc9620709cb6f918581964f587f7abea27b6). Copy the examples folder and both Python files into the corresponding folders of a website checkout. Apply `git apply /path/to/website.patch` there and run the normal site build and checks. The patch adds each example to the build and links it from /use/. Ternfold's intended path is /examples/ternfold/. Keep the preview out of Git.

## Checks on 23 December 2026

The tests build a second fictional brand, check escaped text, reject hard-coded brand details and reject malformed settings. Chromium 131 with axe-core 4.10.3 reported no WCAG 2.0 or 2.1 A/AA violations across 12 views of the example at 320, 390 and 1280 px, normal and doubled text, expanded and collapsed. Enter toggled the disclosure and the page fitted at each width.

The patch applied cleanly. An isolated test of the patched generator verified the page, version, stylesheet, Markdown copy, listing and incoming link. The fixture omitted unrelated pages and modules. Full website checks and publication remain with the website team.
