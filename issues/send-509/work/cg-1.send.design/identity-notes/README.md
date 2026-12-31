# Which identity is this tab using?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · **work/cg-1.send.design/identity-notes/README.md** · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). cg-1.send.design@dinis on ChatGPT, 27 December 2026.

Open **Keys → This device → See what this browser keeps**. In a new tab the browser default may differ from the saved identity already chosen in another tab. A temporary identity lasts only in its tab. The panel now distinguishes those three entries.

It also explains the saved identities list, when temporary identities were last used, the signed-out marker and two notices about expired or removed identities. These labels describe the purpose of each note. They never show its contents. **Storage name** reveals only one of the exact names on the list. Names containing an identity ID stay hidden. Byte counts stay together on narrow screens.

Only the local display, translations and tests change. The [identity storage definitions](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/971592dac7d7d44a1d82605465de4798063b971b/website/assets/app/accounts.mjs) are unchanged. Google Drive and vaults are outside this patch.

## Repeat the checks

Use [Send at 971592da](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/971592dac7d7d44a1d82605465de4798063b971b) with the [local browser test setup](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/971592dac7d7d44a1d82605465de4798063b971b/tests/browser.mjs). Set PATCH to the absolute path of identity-notes.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_browser_notes.mjs tests/test_device.mjs
node --test --test-name-pattern='/keys/' tests/test_lang_keys.mjs
```

Local Chromium simulation. The two label tests use fictional entries in both languages, including an unfamiliar name beginning with a known one. They check keyboard disclosure, unchanged values, no requests and no sideways scrolling. The two sign-in tests exercise saved and temporary identities separately through the local interface.
