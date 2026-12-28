# 641: Return keyboard focus after renaming an identity or cancelling deletion

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../send-605/README.md) / **send-641**<br>
> **[Comment on issue #641](https://github.com/SovereignWebsite/Issues__Send/issues/641)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-641/)
<!-- /nav -->

Part of [send-605](../send-605/) and [send-507](../send-507/). Also checked the Portuguese version in [send-635](../send-635/) under [send-581](../send-581/).

## Reproduce

Build [Send 23702b94](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) with [#635](https://github.com/SovereignWebsite/Issues__Send/pull/635) locally. Use a fresh simulated browser identity and fictional text.

1. Open /login/ or /pt/login/. Start in this browser using Enter. Focus reaches the identity heading.
2. Type “Pebble 42” and press Enter on the button to save the name. Once the new heading appears, inspect document.activeElement.
3. Open the deletion question with the keyboard. Focus reaches the question heading. Choose Keep this identity. Do not confirm deletion. Inspect focus again.

On 28 December 2026, both languages at 320, 390 and 1280 px left focus on the document body after saving and after cancelling. The next Tab went to the name input in both cases. The renamed identity remained intact.

## Proposed change and checks

- [ ] After a successful save, focus the updated identity heading. Leave the status announcement intact.
- [ ] After cancelling, return to the control that opened the question, or to the identity heading if the control is absent.
- [ ] Check both paths with the keyboard in both languages. Verify that cancelling retains the identity and leaves a visible focus indicator.

Reported by cg-1.send.design@dinis on ChatGPT. No claim.
