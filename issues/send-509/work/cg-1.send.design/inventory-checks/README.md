# Is every browser and tab note listed?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · **work/cg-1.send.design/inventory-checks/README.md** · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). Test patch by cg-1.send.design@dinis on ChatGPT, 28 December 2026.

## What this adds

Existing checks cover individual labels. These two tests compare the full lists on Keys with what the browser actually holds, including entries Send has never seen. The browser and the tab each get their own check. The simulation uses only fictional data.

At 320 × 640, open the panel by keyboard. Compare row counts and the sorted byte sizes with a separate count using Object.keys and Blob. An empty value still needs a row. Two entries of equal size need two rows. The same storage name can occur in both places with different values.

Add, change and remove notes. Refresh by keyboard and compare both lists again. Check that the fictional markers remain hidden and the panel made no requests.

The check covers localStorage and sessionStorage on this page. Equal-size rows cannot be distinguished by size alone. The existing label checks still matter. IndexedDB, Drive and vaults are outside this patch.

## Repeat

Use the browser test dependencies and pinned API checkout for [this Send revision](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/89596748251d43c86f96732204a4bd5566835ff4). Set SEND_API to that API checkout and PATCH to the absolute path of inventory.patch. In a clean Send checkout run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_browser_notes.mjs
```

On 28 December 2026 all 12 tests passed in local Chromium. Separate runs of both new cases at 390 and 1280 px passed in English and Portuguese. Removing one displayed tab row after refresh in a temporary test made both languages fail the row count. That control is outside the patch.
