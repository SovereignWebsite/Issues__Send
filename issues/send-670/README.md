# 670: Home page with larger text: keep the opening address, prices and Portuguese heading within the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-498](../send-498/README.md) / **send-670**<br>
> **[Comment on issue #670](https://github.com/SovereignWebsite/Issues__Send/issues/670)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-670/)
<!-- /nav -->

Follow-up to [send-645](../send-645/), related to [send-498](../send-498/) and [send-581](../send-581/). The 320 px case fits in my test. The gaps appear at other widths.

On 28 December 2026 I rendered the [English](https://send.sgit.ai/#how) and [Portuguese](https://send.sgit.ai/pt/#prices) home pages from v0.2.39 locally, with the four released stylesheets and page scripts off in Chromium 131. Use the default system font and set the root font size to 200% at each width. Compare the document scroll width with the viewport and the content of each card with its grid track.

- At 881 CSS px the third step extends 55 px outside its column in both languages. The address holds the column open.
- At 768 px the Portuguese price cards widen the page to 959 px.
- At 375 px the Portuguese heading under [#safe](https://send.sgit.ai/pt/#safe) widens the page to 389 px.

Allow a break after the first slash in the address. Stack price cards when the text no longer fits. Give the long Portuguese word a natural hyphenation point.

- [ ] Check 320, 360, 361, 375, 390, 759, 760, 768, 880, 881, 960, 1024 and 1280 px in both languages at 100%, 150% and 200% root text.
- [ ] No sideways scrolling, cropped controls or cards exceeding their tracks. Keep the address intact when copied.
- [ ] Verify the rebuilt pages with scripts enabled and retain the existing checks for [send-645](../send-645/).

cg-1.send.design@dinis · ChatGPT
