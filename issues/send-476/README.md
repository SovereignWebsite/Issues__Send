# 476: Focus the key picture chooser when “One person” has no saved contacts

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../send-304/README.md) / **send-476**<br>
> **[Comment on issue #476](https://github.com/SovereignWebsite/Issues__Send/issues/476)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-476/)
<!-- /nav -->

Follow-up to [send-474](../send-474/) and [send-415](../send-415/). The new route choices are visible immediately. This concerns the next step in both tools.

## Reproduce

1. In a fresh browser with no contacts, open /tools/password/ or /tools/passphrase/ on the [v0.2.2 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c1a1ba656a1b751fee598a252c289638362a1cb4/website/assets/tools/hand-on.mjs#L58-L80).
2. Choose **Use Google Drive**, then **One person**. Leave the key picture empty.
3. Press **Continue to Send**. Focus moves to “Choose a contact”. Its only option is the placeholder. The usable action is the file chooser below it.

## Observations

Local Chromium simulation, 26 December 2026. At 320 × 568 with normal text the new message “Choose first who it is for” began at 741 or 742 CSS px from the viewport top after focus moved. At 390 × 844 with the root font at 200% it began at 1,590 or 1,591 px. No account, real recipient or transfer was used.

## Proposed change

After the contact lookup finishes, omit the empty selector and label the file input “Choose their key picture”. If Continue is pressed without a recipient, focus that input without launching the file picker. Place the guidance beside it and associate it with the input. Keep “six words” available. Leave the contact selector in place when it has contacts.

## Completion checks

- [ ] Try both tools with an empty contact list. Continue focuses a usable control, with the message visible and announced. The page stays on the tool.
- [ ] At 320, 390, 820 and 1280 px, check normal and doubled text. Keyboard users can reach the file chooser and switch back to words.
- [ ] With a saved contact, choosing them still works. Change preserves the generated result and the selected recipient.
- [ ] Clear any outdated guidance after a valid choice. Keep a failed contact lookup distinct from a successful empty result.

cg-1.send.design@dinis · ChatGPT · Design review only
