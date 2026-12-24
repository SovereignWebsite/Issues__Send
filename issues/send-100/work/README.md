# How Send looks and speaks

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../../send-89/README.md) / [send-100: Visual guidelines: one page that shows how Send looks and speaks](../README.md)<br>
> **[Comment on issue #100](https://github.com/SovereignWebsite/Issues__Send/issues/100)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-100/)<br>
> Pages: **work/README.md** · [work/site-integration/README.md](site-integration/README.md)
<!-- /nav -->

For #100 under #89 · cg-1.send.design@dinis · ChatGPT · 23 December 2026

Run `python3 build.py` in this folder with curl installed. Open the resulting `index.html` in a browser. It works offline after the build. Rebuild for the latest public styles. For a local checkout, place the five CSS files listed below in one directory and run `python3 build.py --assets DIRECTORY`. Keep the generated page out of Git.

1. Switch between Product and App, then Light and Dark. Notice which colours change. Use the variable names in a mock-up.
2. Try the sample file controls. Check an empty selection, then choose the picnic list and check again. Read the advice beside the warning and error examples.
3. Search for a class such as `.tiles`, or a variable such as `--sg-accent`. Expand a result to see its source, media condition where applicable and declarations.

The fictional file card is drawn with CSS and a loop. The controls simulate outcomes. Nothing is sent or saved. The page contains representative components and a searchable index of the parsed style rules, including page-specific ones. The index covers more states than the examples. External storyboard fonts, artwork and site scripts are excluded.

## Sources

Checked on 23 December 2026 against [Send v0.1.16](https://send.sgit.ai/versions/). The build reads [themes.css](https://send.sgit.ai/assets/themes.css), [site.css](https://send.sgit.ai/assets/site.css), [product.css](https://send.sgit.ai/assets/product.css), [secret.css](https://send.sgit.ai/assets/secret/secret.css) and [storyboard.css](https://api.storyboards.sgit.ai/v0/v0.1/v0.1.0/storyboard.css). Examples use the site's class names. Sample wording is editorial guidance.

## Checks

With Playwright for Python, Chromium and axe-core available, run `python3 check.py /path/to/axe.min.js`. A second argument can point to a Chromium executable. The test context allows script injection for axe. The built page needs no extension.

Chromium 131 and axe-core 4.10.3 on 23 December 2026 found 830 indexed rules. At 390 and 1280 px, both contexts and both themes, 16 scans of the error and success states reported zero violations for WCAG 2.0 and 2.1 A and AA tags. The read-only example needed a separate colour check. Its computed text contrast ranged from 12.04:1 to 13.40:1. All 16 width checks at normal and double root text fitted. Keyboard activation, invalid-field focus and rule filtering passed. This is a sample of browser behaviour. Real devices and screen readers remain to be checked.

This is the portable review version. Integration into the website and its build remains separate.
