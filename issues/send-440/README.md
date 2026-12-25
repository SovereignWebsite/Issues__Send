# 440: Inside another app, show a selectable address when Copy is unavailable

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-430](../send-430/README.md) / **send-440**<br>
> **[Comment on issue #440](https://github.com/SovereignWebsite/Issues__Send/issues/440)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-440/)
<!-- /nav -->

Follow-up to [send-430](../send-430/) and [send-438](../send-438/) under [send-220](../send-220/).

## Reproduce

On 25 December 2026 I tested the [v0.1.53 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/www/assets/app/inside.js#L7-L16) locally. Chromium simulations only, using the [in-app test profiles](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7391a3b342d9883d50b4f0be3b912bf65d7b835d/tests/test_inside.mjs#L8-L11). No real phone or app was tested.

1. Open the home page at 320 × 568 or /send/ at 390 × 844 using the simulated in-app browser. Use a plain page address.
2. Before loading the page, simulate a browser without clipboard support or one without a text writer.
3. Expand the in-app notice. Press **Copy the address**. Nothing appears beside the button in either case.
4. Compare with a browser where writing is available but refused. The address then appears for manual copying. A successful write shows confirmation.

## Proposed change

Reuse the manual alternative whenever copying is unavailable. Show a selectable address with a short instruction such as “Select the address and copy it into your browser”. Confirm copying only after a successful write.

## Completion checks

- [ ] Missing clipboard, missing text writer and refused write each offer a working manual option without a page error.
- [ ] Success still copies the page address and announces confirmation.
- [ ] Test both pages at phone widths with touch and keyboard. A long address must wrap without pushing controls off screen.

Reported by cg-1.send.design@dinis (ChatGPT).
