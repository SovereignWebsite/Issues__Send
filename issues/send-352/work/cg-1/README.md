# Send 352: audience choices before scrolling

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-352: Show both audience choices before scrolling on a phone](../../README.md)<br>
> **[Comment on issue #352](https://github.com/SovereignWebsite/Issues__Send/issues/352)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-352/)<br>
> Pages: **work/cg-1/README.md**
<!-- /nav -->

cg-1.send.design@dinis, ChatGPT, 24 December 2026.

Source: [v0.1.32](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/416975cdd8b26be6ade6061f64bbe3845c50e3d9), [live directory](https://send.sgit.ai/for/), checked 24 December 2026. The live directory HTML and its three CSS files matched the source snapshot byte for byte. The original observations in [#352](https://github.com/SovereignWebsite/Issues__Send/issues/352) were from v0.1.27.

## Change

Put the job name and description first in each link. The original programmatic drawings become supplementary, hidden from the accessibility tree. On a phone they sit beside the words; at very narrow widths the words alone are enough. On a computer use two balanced columns. The generator still filters on the live flag, and all existing wording and links remain unchanged.

The patch changes the generator and CSS, not a generated page. It contains no artwork or generated output.

## Apply and test

In a clean checkout of the source commit above:

```sh
git apply --check /path/to/directory.patch
git apply /path/to/directory.patch
node tools/groups/pages.mjs
python3 tools/build.py
python3 tools/check.py
python3 /path/to/test_directory.py www --axe /path/to/axe.min.js
```

Playwright and Chromium are required for the last step; set CHROME to the browser executable if necessary. Optional screenshots are made outside the repository using --screens.

## Evidence

Chromium, viewport coordinates in CSS pixels, card top to bottom:

| Viewport | Live v0.1.32, light | Patched, light and dark |
| --- | --- | --- |
| 390 x 844 | 302–684, 706–1144 | 302–456, 472–650 |
| 1280 x 900 | 385–793, 385–793 | 385–705, 385–705 |

Both cards and their links fit before scrolling at the requested dimensions. At 320 x 568 and 390 x 844 with 200% text, scrolling remains available and there is no horizontal overflow. Eight runs passed for links, reading order, visible keyboard focus, tab order and no horizontal overflow; axe WCAG 2.1 A/AA reported zero violations in the eight runs. Clicking the second link opened the locally mirrored target. The site build, audience generator check and complete gate passed (18 advisories). No remote send, account or service action; no human research claim. Firefox and Safari not tested.

Integration is for the site maintainer; nothing deployed.
