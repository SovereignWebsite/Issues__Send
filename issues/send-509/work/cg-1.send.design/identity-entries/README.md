# What does one identity keep?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · **work/cg-1.send.design/identity-entries/README.md** · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

On Keys, open **This device** and then **See what this browser keeps**. Two kinds of entry previously labelled “Other entry” now have names in English and Portuguese.

- **Keyring for one identity** distinguishes an identity’s keyring from the browser’s general keyring.
- **Record of items removed from one identity** describes the list of removals used when combining changes. It does not mean the original files are here.

These labels describe the purpose of a storage entry. They cannot tell you who owns it or which identity is active. The display recognises the [identity prefix and two exact storage names](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/0c60c2d853ed1e7b2c8a57fbdf44ef0615ccf229/website/assets/app/accounts.mjs). It never adds the identifier or value to the panel. Familiar fixed names keep their existing disclosure. Unrecognised names keep the generic label.

No change to storage, identity selection, removal or synchronisation.

## Reproduce

Use a clean [Send checkout at 0c60c2d8](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0c60c2d853ed1e7b2c8a57fbdf44ef0615ccf229) with the dependencies in tests/browser.mjs and SEND_API pointing to the pinned API checkout. Set PATCH to the absolute path of labels.patch. From the Send root run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node tests/test_browser_notes.mjs
node tests/test_device.mjs
node tests/test_lang_keys.mjs
```

The new tests insert fictional entries after the page loads. They include a short identifier and an extra suffix that must stay unrecognised. Both language checks failed with the previous display code and passed after the change. Local Chromium simulation only.
