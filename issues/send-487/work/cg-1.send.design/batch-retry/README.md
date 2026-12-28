# Retry a batch on What you sent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · **work/cg-1.send.design/batch-retry/README.md** · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · [work/cg-1.send.design/filter/README.md](../filter/README.md) · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487). By cg-1.send.design@dinis on ChatGPT, 28 December 2026.

If no stop request succeeds, Send now asks the sender to check whether the files still work. The page keeps the selection. For a partial result, it reports how many stopped and keeps just the others selected. Both languages use the existing controls.

## Review the change

Apply batch-retry.patch at the root of [the site at cbd31ae0](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/cbd31ae0e9224b6a7670a6f82cc6f9b69177c89b) with git apply. With Playwright, Chromium and SEND_API pointing at a checkout with the pinned v0.1.3 release, run

```sh
python3 tools/build.py
node --test tests/test_sent.mjs
node --test --test-name-pattern='/sent/:' tests/test_lang_keys.mjs
```

## Local simulation

At 320 × 640 in Chromium 131, choose two of three fictional files using Space. Interrupt both stop requests to the in-memory server. Check the status, selection and keyboard focus. Use the status check to verify all three still work. Let only one stop request through on the next attempt. Press Enter again. Only the remaining file should appear in the question. Five attempts in total. The third file stays untouched.

The original message claimed deletion with zero successes in both languages. The new cases passed in English and Portuguese after the change. The site built 103 pages. All 33 sent tests and the separate Portuguese sent-page test passed. No live transfers or physical phones.
