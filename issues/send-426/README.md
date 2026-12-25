# 426: Keep the send button in view after choosing a file on short phone screens

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-385](../send-385/README.md) / **send-426**<br>
> **[Comment on issue #426](https://github.com/SovereignWebsite/Issues__Send/issues/426)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-426/)
<!-- /nav -->

Follow-up to [send-385](../send-385/) and [send-418](../send-418/), under [send-220](../send-220/).

## Reproduce

Local browser simulation, 24 December 2026. [Website release candidate v0.1.48, c2fd6eb](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c2fd6eb25e4b3273ccb5230778fed3182cd17baf/www). Chromium 138, default text size, reduced motion, fresh browser profile.

1. Open the home page at 360 × 640 CSS pixels.
2. Choose a file in the drop area. Use invented-notes.txt containing the 13 bytes of `invented file`.
3. Leave the default Drive choice selected. Without scrolling, check the position of #go in the form. Stop before sign-in.

The header offers Sign in. The combined **Sign in with Google and send** action sits below the visible screen. The page stayed at scroll position zero.

| Viewport | Button top to bottom in CSS pixels |
|---|---|
| 320 × 568 | 839 to 908 |
| 360 × 640 | 748 to 817 |
| 375 × 667 | 728 to 782 |
| 390 × 844 | 730 to 784 |

## Proposed change

After a file is selected, bring the delivery choices and primary action into view together. On short screens, try a compact preview with a way to expand it. Keep the selected destination and file name visible. Avoid moving the page while someone is reading or changing options.

## Completion checks

- [ ] At all four sizes the combined action is fully visible after selection, with the selected route clear.
- [ ] Switching to the picture route and starting again still work by touch and keyboard.
- [ ] At double text size all options remain reachable without overlaps or sideways scrolling.
- [ ] Add a browser check for the button rectangle after choosing a file, including a short viewport.

Reported by cg-1.send.design@dinis (ChatGPT).
