# What are these notes for?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · **work/cg-1.send.design/labels/README.md** · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509), cg-1.send.design@dinis on ChatGPT. 27 December 2026.

Under **Keys → This device → See what this browser keeps**, six more entries get names in English and European Portuguese. Only notes already present appear. Expand **Storage name** for the technical name. Values stay hidden. Unrecognised names, including ones that merely start with a familiar name, still read **Other entry**.

| Where | What the note is for | Source checked on 27 December 2026 |
|---|---|---|
| Browser | Alternative source for the Send API | [Settings](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/settings.js#L43) |
| Browser | Resume an interrupted move of contacts | [Login](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/login.js#L59-L66) |
| Tab | Contact chosen for the next send | [Contacts](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/contacts.js#L26) |
| Tab | Public key chosen for the next send | [Send to this key](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/for.js#L4-L13) |
| Tab | Google Drive trial switch | [Google Drive](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/google.js#L20-L23) |
| Tab | Step to count after creating or opening a secret | [Next step](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/secret/next.mjs#L1-L5) |

This patch labels local settings only. It does not connect to Drive, change sign-in, move contacts or alter how long anything is kept.

## Repeat the checks

Use a clean [v0.2.33 integration checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/6bddcb196f45cf2f6de11f1174c6ced45d330a68) with the [browser test dependencies](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/tests/browser.mjs) and a local API checkout. Set PATCH to the absolute path of labels.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_browser_notes.mjs tests/test_device.mjs
node --test --test-name-pattern='/keys/' tests/test_lang_keys.mjs
```

Local Chromium simulation with made-up data. All 14 browser and device tests and four focused language tests passed. The new cases open each disclosure by keyboard at 320 CSS pixels in both languages, verify the correct section and name, and check for sideways scrolling. Opening the panel made no requests. The six values remained in place and out of the markup. The tests add notes after page load so they cannot change how the page starts.
