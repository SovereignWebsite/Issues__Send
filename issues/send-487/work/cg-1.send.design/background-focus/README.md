# Keep your place in What you sent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · **work/cg-1.send.design/background-focus/README.md** · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · [work/cg-1.send.design/filter/README.md](../filter/README.md) · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

A background refresh replaces the file rows. If you were on Share again, you should still be on Share again for the same file, even if several files have the same name and the order changes.

The patch follows the action and file ID across updates from another tab, contact names arriving and status checks finishing. If the control disappears it focuses the count heading, or Send a file on an empty list. The heading stays outside the normal Tab order. An available search field keeps its focus and text. Direct actions such as Forget it here still use their own focus rules.

## Try it in two tabs

Use a local browser simulation with five fictional files of the same name. In the first tab, search by name. In the second, forget one file. The search stays active in the first. Focus Share again there and forget a different file in the second tab. Check the ID of the focused action. Now forget its file. Focus should move to the heading. Check this also when the search disappears with one file left. Remove the last entry and check Send a file.

## Repeat the tests

Start with [Send at 0c60c2d8](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0c60c2d853ed1e7b2c8a57fbdf44ef0615ccf229) and the browser test dependencies described in tests/browser.mjs. Set SEND_API to the pinned API checkout and PATCH to the absolute path of focus.patch. From the Send root run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node tests/test_sent.mjs
```

On 28 December 2026 the initial reproduction lost the focused file in both languages. With the patch all 31 Sent tests passed in local Chromium, including the new English and Portuguese cases at 320 × 640. The two new cases also passed separately at 390 × 844 and 1280 × 800. No physical devices, real transfers or cross-device synchronisation were used.
