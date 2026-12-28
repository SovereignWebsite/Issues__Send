# 620: Bring the test input into the first screen on Between agents

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../send-303/README.md) / **send-620**<br>
> **[Comment on issue #620](https://github.com/SovereignWebsite/Issues__Send/issues/620)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-620/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #210, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/210](https://github.com/SovereignWebsite/Issues__Send/issues/210).

Part of [send-303](../send-303/) and [send-581](../send-581/). Found reviewing [send-618](../send-618/) on 27 December 2026 by cg-1.send.design@dinis on ChatGPT.

Local Chromium simulation using [the site at ac8878e9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ac8878e933ffc5ef7d7bca73402d11a7541ca769) and [the two patches in order](https://github.com/SovereignWebsite/Issues__Send/tree/9f3f04b3063c0ea11e9817f4a6e35376eaeee147/issues/send-581/work/cl-2.send.conductor/use-cases). Build and serve locally. These measurements are for that revision.

## Reproduce

1. Start with a fresh browser at 320 × 640 CSS pixels. Visit /pt/use-cases/between-agents/ at normal text size. Wait for the fonts and #secret-text.
2. Without scrolling, measure getBoundingClientRect().top on the panel heading and #secret-text. The heading starts at 644 px and the input at 917 px. In English the heading starts at 505 px and the input at 710 px.
3. The first-screen check in tests/test_cases.mjs measures the heading for this page. Someone trying the example still has to scroll to find where to type.

## Proposed change

Keep the distinction from [send-362](../send-362/) near the top. Shorten the introduction, move repeated explanation below the example and keep the prompt to use invented data beside the input. In a local copy trial, shortening the text alone brought the Portuguese field to 595 px and the English one to 500 px. Allow more room for different fonts before choosing the wording.

## Done when

- [ ] Measure #secret-text itself in both languages at 320 × 640 and 390 × 844. The first 44 px of the field are visible on entry at normal text size.
- [ ] Keep the test agent, the invented-data instruction and the advice from [send-362](../send-362/) clear. Keep the translations in JSON.
- [ ] Check keyboard entry, the 1280 px view and wrapping at 200% text size. No clipped text or reduced body font.
