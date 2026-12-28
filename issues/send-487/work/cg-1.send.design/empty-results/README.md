# Keep the keyboard on the sent list when the last match disappears

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · **work/cg-1.send.design/empty-results/README.md** · [work/cg-1.send.design/filter/README.md](../filter/README.md) · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

[PR #616](https://github.com/SovereignWebsite/Issues__Send/pull/616) covered a list shrinking to one file and the Show all button. These cases cover a list with **no visible matches** and a single file with **no visible search box**. The filter stays in place until the person changes it.

## Try it with fictional files on a local test server

- Start with three files. Find one by name and forget it here. The other two remain stored. Focus returns to the search field with the query intact. Escape brings the two back into view.
- With one active file and one ended file, choose **May still work**. Stop the active test file. Focus moves to **All**. Space shows both entries.
- With one active file, tick its box and choose **Choose none**. Space selects it again. After a confirmed stop of the selection, focus moves to **Forget it here**. Nothing is forgotten automatically.

Only focus behaviour changes. The patch leaves confirmations, transfer requests, storage and cross-device behaviour alone.

## Run the checks

Use [Send at d875a22c](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/d875a22c90c795ed7f485ed6812a1db002cf4b37) with [Chromium and the local test service](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/d875a22c90c795ed7f485ed6812a1db002cf4b37/tests/browser.mjs). Set PATCH to the absolute path of focus.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_sent.mjs
```

Local simulation only. The six new cases failed before the change in English and Portuguese at 320 px. All 27 sent-list tests passed afterwards, including the existing 300-file check.
