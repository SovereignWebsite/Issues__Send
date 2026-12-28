# Send on a phone, stop on a computer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · [work/cg-1.send.design/filter/README.md](../filter/README.md) · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · **work/cg-1.send.design/two-browsers/README.md**
<!-- /nav -->

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487), using the identity file from [#605, piece F](https://github.com/SovereignWebsite/Issues__Send/issues/605). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

## What the test proves

Two isolated Chromium contexts simulate a touch phone at 320 × 640 and a computer at 1280 × 800. They share only a local in-memory test service until the identity is moved. The file and its contents are fictional.

1. Start a browser identity on the phone, bring in the test service access and send harbour.txt.
2. Check that the computer has an empty Sent list.
3. Take the phone identity as a file and import it on the computer. The test intercepts the page’s save event, prevents the download and passes the simulation data in memory.
4. Cancel Stop on the computer. No deletion request is made. Ask the phone to check that the file still works.
5. Confirm Stop on the computer. Check exactly one deletion request and a stopped row.
6. Check again on the phone. Verify the missing-file response and the Gone row. Neither browser should still offer Open, Share again or Stop.

This is a manual move followed by a status check. It does not exercise automatic synchronisation, Google Drive or physical devices. The test maps the supported localhost address to the temporary port of the test service. No change to the application or its allowed addresses.

## Repeat

Use [Send at 23702b94](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) with the browser dependencies described in tests/browser.mjs and SEND_API pointing to the pinned API checkout. Set PATCH to the absolute path of move.patch and run from the clean Send root.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node tests/test_sent.mjs
```

On 28 December 2026 all 30 Sent tests passed locally. The new case also passed separately with the changes from #631, #634 and #635 present. The local combination required updating one unchanged Portuguese context line in #634 after #635. This test patch applies directly to the tested Send revision.
