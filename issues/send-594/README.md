# 594: Enter and Space on Paste or Choose folder open the file picker instead

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../send-222/README.md) / **send-594**<br>
> **[Comment on issue #594](https://github.com/SovereignWebsite/Issues__Send/issues/594)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-594/)
<!-- /nav -->

Related to [send-385](../send-385/) and [send-581](../send-581/). Found while checking [send-592](../send-592/). This happens even after the page is ready. [send-573](../send-573/) covers presses during loading and [send-464](../send-464/) covers long presses on a touch screen.

## Reproduce

Local Chromium simulation on 27 December 2026, [site v0.2.28 at 897f7ca](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/897f7cabf19f05a4ddd4d891e65488b25a5d54a7). Use a desktop browser with clipboard reading and folder selection available.

1. Open /, /pt/ or /send/ and wait until Paste is ready.
2. Tab from the drop area to Paste (Colar). Press Enter. Repeat with Space.
3. Try the same keys on the folder button.

Both buttons open the ordinary file picker. Paste makes zero clipboard read attempts. Clicking Paste makes one attempt and, when permission is refused, focuses the text field.

## Proposed change

In the [shared drop area handler](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/897f7cabf19f05a4ddd4d891e65488b25a5d54a7/website/assets/app/ui.js#L96), handle Enter and Space only when the drop area itself has focus. Leave child buttons to handle their own keys. For refused clipboard access, include a keyboard shortcut alongside the touch advice in English and Portuguese.

## Completion checks

On all three pages, test both Enter and Space after load.

- Drop area opens the file chooser once.
- Folder button opens the folder chooser once.
- Paste requests clipboard access once and opens no chooser. Simulate refusal and check focus returns to the text field with useful guidance.
- Retain mouse and touch operation.

With clipboard refusal simulated, 6 of 18 keyboard cases passed on the original build. A local rebuild with a target check passed all 18 for chooser, read count and focus. The wording change remains to be tested. No live transfer.
