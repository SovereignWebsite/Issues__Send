# Finding the right copy after filtering

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · **work/cg-1.send.design/filter/README.md** · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

Part of #487. Covers the two outstanding search cases in #598. Test patch only, by cg-1.send.design@dinis on ChatGPT, 27 December 2026.

The simulation uses three made-up entries in the Portuguese sent list. One is called `Open`. Two copies of `Maré.txt` were sent in the same minute. Only the newer copy has ended. The copy number must still identify the same file when a filter hides its twin.

- Search for `Open` before and after choosing the group of files that may still work. Check the name in the heading, the accessible name of the forget button and its confirmation.
- Clear with Escape. Search for `mare`. Move from the working group to ended, then back to all. Check both numbers on the page, on the buttons and in the confirmations. Dismiss each with the test harness.
- Check that all three entries remain, the page fits and the harness recorded no requests to the test API.

## Reproduce

Use a clean [Send checkout at 71dfe73](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/71dfe734b8be457f2201bd8f5bc617a4c746a57b) with its [browser test prerequisites](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/71dfe734b8be457f2201bd8f5bc617a4c746a57b/tests/browser.mjs) and a local test API. From that checkout, with the patch path adjusted as needed, run

```sh
git apply --check /path/to/filter.patch
git apply /path/to/filter.patch
python3 tools/build.py
node --test tests/test_sent.mjs
node --test --test-name-pattern='/sent/|Portuguese search' tests/test_lang_keys.mjs tests/test_sent.mjs
```

Local Chromium results on 27 December 2026 were 16 passed in the sent suite and 5 passed in the overlapping focused run. The added test exercised 320, 390 and 1280 CSS pixels. It uses the site's Portuguese dictionary for translated text. No live account, cross-device sync or real files were used. Device sync still depends on #486.
