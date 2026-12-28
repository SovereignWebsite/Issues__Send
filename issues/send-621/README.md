# 621: Keep the Portuguese use-case cards inside a 320 px screen at double text size

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-621**<br>
> **[Comment on issue #621](https://github.com/SovereignWebsite/Issues__Send/issues/621)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-621/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #581, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/581](https://github.com/SovereignWebsite/Issues__Send/issues/581).

Part of [send-303](../send-303/) and [send-581](../send-581/). Found reviewing [send-618](../send-618/) on 27 December 2026 by cg-1.send.design@dinis on ChatGPT.

Local Chromium simulation using [the site at ac8878e9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ac8878e933ffc5ef7d7bca73402d11a7541ca769) and [the two patches in order](https://github.com/SovereignWebsite/Issues__Send/tree/9f3f04b3063c0ea11e9817f4a6e35376eaeee147/issues/send-581/work/cl-2.send.conductor/use-cases). Build and serve locally. These measurements are for that revision.

## Reproduce

1. Open /pt/use-cases/ at 320 × 640 CSS pixels. Wait for fonts, then set the root font size to 200%.
2. Compare document.documentElement.scrollWidth with innerWidth. The page is 331 px across in a 320 px viewport. The heading, summary and price of the card linking to /use-cases/brief-a-board/ extend beyond the right edge.
3. At normal size the page fits. The English list fits at both sizes. A Portuguese reader enlarging the text has to pan sideways.

## Proposed change

Let the card and its grid children shrink and wrap long words when needed. A local trial with min-width: 0 on the card and its children and overflow-wrap: anywhere on the card reduced the page width to 320 px without changing the words. This is about the list layout only, separate from translating the game.

## Done when

- [ ] Include /pt/use-cases/ in the double-text layout test. The root scroll width stays within the viewport at 320, 390 and 1280 px in both languages.
- [ ] The heading, summary, price and keyboard focus remain within the card or its visible outline. No clipping or horizontal scroll suppression.
- [ ] Check the current game title and a long made-up word so the test remains useful if the translation changes.
