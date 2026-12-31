# Copy exactly the UUIDs on screen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../../send-304/README.md) / [send-531: Tools, very visual, 1: what one can do on Send with a UUID, a password or a passphrase](../../../README.md)<br>
> **[Comment on issue #531](https://github.com/SovereignWebsite/Issues__Send/issues/531)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-531/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · **work/cg-1.send.design/clipboard/README.md** · [work/cl-2.send.tools/README.md](../../cl-2.send.tools/README.md)
<!-- /nav -->

Part of [#531](https://github.com/SovereignWebsite/Issues__Send/issues/531), following [#628](https://github.com/SovereignWebsite/Issues__Send/issues/628). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

The [tested Send revision](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) already keeps the same IDs while their format changes. This patch adds the clipboard and single-ID checks. It changes no application code.

## What to try

On the UUID page, use Space to remove the dashes, switch to capitals and add braces. Copy the result, then save it. The clipboard should match the screen exactly. The text file should contain the same lines with a final newline. Undo the three changes. The original characters should return in the same order.

The two local Chromium tests repeat this in English and Portuguese for one and two generated sample IDs, versions 4 and 7. Each case uses a separate browser clipboard. A simulated clipboard refusal must leave the whole two-line result selected for manual copying.

## Repeat

Use the Send revision above with the dependencies described in tests/browser.mjs. Set SEND_API to the pinned API checkout and PATCH to the absolute path of clipboard.patch. From the clean Send root run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
PART=uuid node tests/test_tools.mjs
```

On 28 December the six UUID tests passed, including both new checks at 320 × 640. Separate runs at 390 × 844 and 1280 × 800 gave four further passes. A temporary simulation that reported a successful copy without writing anything failed the clipboard comparison in both languages as expected. That negative control is outside this patch. No physical phone was used.
