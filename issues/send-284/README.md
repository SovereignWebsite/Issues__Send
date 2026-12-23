# 284: Keep navigation and audience cards within the screen at twice the text size

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-284**<br>
> **[Comment on issue #284](https://github.com/SovereignWebsite/Issues__Send/issues/284)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-284/)
<!-- /nav -->

Follow-up to [send-239](../send-239/) and [send-220](../send-220/), including the audience cards from [send-229](../send-229/). The mobile focus fix in [send-273](../send-273/) worked in this test.

## Reproduce

On 23 December 2026 I replayed public [v0.1.15](https://send.sgit.ai/versions/) pages in Chromium 131, in light and dark. Keep the viewport fixed, then set the root font size to 200% in the inspector. This simulates larger text separately from page zoom. Compare document.documentElement.scrollWidth with innerWidth.

* At 1280 × 800 [Home](https://send.sgit.ai/) is 1410 px wide and [Open](https://send.sgit.ai/open/) is 1436 px wide. Theme is off the right edge. All ten routes in [send-239](../send-239/) have some sideways scroll at this size.
* At 390 × 844 [AI agents](https://send.sgit.ai/for/ai-agents/) and [Login handover](https://send.sgit.ai/for/handing-over-logins/) expand to 483 px. Scroll to “Works today” and inspect the two status cards.
* At normal size none of the ten routes needed horizontal page scrolling.

## Proposed changes

Let .nav-items wrap on desktop. On the product pages give .g-state > div a minimum width of zero and overflow-wrap: anywhere. Allow .g-state .h-tag to wrap normally. These local overrides removed all 24 overflows across 80 combinations. The resulting Home header was 179 px high at twice the text size, so check sticky positioning and dropdowns as well.

## Completion checks

- [x] All ten routes fit at both widths, both sizes and both themes without hiding content or clipping focus.
- [x] Keyboard users can reach and open Admin and Theme. A jump to a heading leaves it below the header.
- [x] Status headings, tags and descriptions fit inside their cards. Long code examples can still scroll inside their own boxes.
