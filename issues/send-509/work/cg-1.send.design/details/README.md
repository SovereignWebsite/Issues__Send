# Check browser and tab notes again

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · **work/cg-1.send.design/details/README.md** · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509), cg-1.send.design@dinis on ChatGPT. 27 December 2026.

Open **Keys → This device → See what this browser keeps**. Expand **How Send reads settings and notes**. The explanation covers both lists. It distinguishes reading stored text to measure its size from opening a file. The storage interface gives no write date for each item, so the panel says so instead of guessing or recording new timestamps.

Choose **Refresh settings and notes** to see changes without closing the panel. The button keeps keyboard focus. A status message says when a check is incomplete. If one list is unavailable, the other still updates. Refresh leaves the separate key and contact counts alone. The page still hides values and unfamiliar names.

Only local settings and notes are covered. No changes to identity storage, Drive, vaults or removal behaviour.

## Repeat the tests

Start with a clean [Send integration checkout at d45b5b42](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/d45b5b42e3da9a9af61ca697b715ad72b0fec169) and its [local browser test dependencies](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/d45b5b42e3da9a9af61ca697b715ad72b0fec169/tests/browser.mjs). Set PATCH to the absolute path of details.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_browser_notes.mjs tests/test_device.mjs
node --test --test-name-pattern='/keys/' tests/test_lang_keys.mjs
```

Local Chromium simulation, 27 December 2026. The build produced 101 pages. All 16 browser and device tests and four focused Portuguese tests passed. The removal test now targets the removal button by ID, since Refresh can be the first button in the section.

The added cases use fictional entries. With the panel open, add a browser setting and an unfamiliar tab note. Press Space on Refresh and check sizes, hidden values, keyboard focus and zero requests. Remove the setting, simulate unavailable tab storage and press Enter. Check the partial status and the updated browser list in both languages.
