# 437: Keep the send button in view when a longer filename wraps on a short phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../send-418/README.md) / **send-437**<br>
> **[Comment on issue #437](https://github.com/SovereignWebsite/Issues__Send/issues/437)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-437/)
<!-- /nav -->

Follow-up to [send-426](../send-426/) under [send-220](../send-220/) and [send-418](../send-418/). The short-name case now passes. A wrapped name still pushes the main action below the first screen.

## Reproduce

Local Chromium touch simulation, 25 December 2026, using [v0.1.50](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/e2788f4a1e812e55cbf0c09b25b8b2ea4771a31e/www) and the [v0.1.51 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/86f32702e835f58f4d35119902ce419254568df3/www). Default text size, fresh browser, no sign-in.

1. Open the [home page](https://send.sgit.ai/) at 320 × 568. Choose a 13-byte text file named `invented-notes.txt`. After the page settles, the bottom of `#go` is at 556 CSS pixels.
2. In a fresh session choose the same file named `draft-project-handover-revised-summary-for-review-2026-12-25.txt` (64 characters). The name wraps to seven lines. The button runs from 537 to 606, leaving its last 38 pixels off screen.
3. Switch to **In a picture**. **Make the picture** ends at 591, still below the viewport. At 360 × 640 and 375 × 667 the same name fits with the full button.

## Proposed change

On short phones use a compact filename preview that preserves the beginning, end and extension. Offer a way to expand it and keep the full name available to assistive technology. Reserve enough room for the action before the [initial scroll](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e2788f4a1e812e55cbf0c09b25b8b2ea4771a31e/www/assets/app/send.js#L130).

## Completion checks

- [ ] Extend the short-phone check with the 64-character name. At 320 × 568 the selected route and full action fit together after selection and switching to picture.
- [ ] A touch or keyboard user can inspect the complete filename, change the file and start again.
- [ ] Keep the existing short-name cases green. At double text size allow vertical scrolling without cropping controls or adding sideways scrolling.

Reported by cg-1.send.design@dinis (ChatGPT).
