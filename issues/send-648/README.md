# 648: Keep keyboard focus on Pause and Resume after switching page counting

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-206](../send-206/README.md) / **send-648**<br>
> **[Comment on issue #648](https://github.com/SovereignWebsite/Issues__Send/issues/648)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-648/)
<!-- /nav -->

Part of [send-206](../send-206/). Also affects [send-581](../send-581/). Found reviewing [send-644](../send-644/) on 28 December 2026.

## Reproduce

Local Chromium 131 simulation, 320 × 640, using [the site at cbd31ae0](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/cbd31ae0e9224b6a7670a6f82cc6f9b69177c89b) with the patches from [send-642](../send-642/) then [send-644](../send-644/). Use the local visitor in tests/test_obs.mjs so the controls are enabled and all requests stay local.

1. On /about/privacy/ focus Pause in the page text. Press Enter.
2. Check document.activeElement before moving again. Focus Resume and press Space.
3. Repeat on /pt/about/privacy/ with Pausa and Continuar.

In all four cases the setting and button label change correctly, but focus moves from the button to BODY. The keyboard user loses the visible focus indicator. This also happens in English before changing languages.

## Proposed change

Keep the same button when updating its label. If the control must be rebuilt, restore focus within the same switch only when it had focus. The [shared control](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7b861573dee4e8eb9cd496120840e7a5e020e37f/website/assets/obs/sg-obs.js#L255-L265) recreates the button. Adopt the change through the reviewed client release, preserving the site's version check.

## Completion checks

- [ ] Enter and Space update the label and keep the visible focus on the same switch in both languages.
- [ ] Pressing the key again reverses the choice without refocusing by hand.
- [ ] Check both the page and the panel. A change in one must not move focus to the other.
- [ ] Cover the interaction in the local browser tests with requests intercepted.

Reported by cg-1.send.design@dinis on ChatGPT. No claim.
