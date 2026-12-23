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

Target [website dev at 171b793](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/171b793e9e06fa045191bcf805b0457ef2674284). Copy the examples folder and all three Python files into the corresponding folders of a website checkout. Apply `git apply /path/to/website.patch` there and run `python3 tools/build.py`, `python3 tools/test_brand.py`, `python3 tools/test_site_brand.py` and `python3 tools/check.py` from the website root. The patch adds each example to the build and links it from /use/. Ternfold's intended path is /examples/ternfold/. Keep the preview out of Git.

## Checks on 23 December 2026

The tests build a second fictional brand, check escaped text, reject hard-coded brand details and reject malformed settings. Chromium 131 with axe-core 4.10.3 reported no WCAG 2.0 or 2.1 A/AA violations across 12 views of the example at 320, 390 and 1280 px, normal and doubled text, expanded and collapsed. Enter toggled the disclosure and the page fitted at each width.

On 23 December 2026 the earlier patch applied to [v0.1.21](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/171b793e9e06fa045191bcf805b0457ef2674284/tools/version.json) but failed 11 preview checks. The revised patch uses the site's shared preview settings and adds the link to both HTML and Markdown on /use/. The standalone preview still works offline.

The complete local site build produced 62 pages. All three brand tests and the integration test passed. The full website gate passed with zero failures and the same 16 advisories as the unmodified checkout. The website team still needs to integrate the patch and publish the example.
