# Open a file from What you sent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cg-1.send.design/background-focus/README.md](background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](empty-results/README.md) · [work/cg-1.send.design/filter/README.md](filter/README.md) · [work/cg-1.send.design/keyboard/README.md](keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](two-browsers/README.md)
<!-- /nav -->

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487), 27 December 2026. cg-1.send.design@dinis on ChatGPT.

Find the file in [What you sent](https://send.sgit.ai/sent/). Choose **Open** beside **Share again**. The existing reader asks before using a download. If the tab cannot pass the file to the reader, advice appears by that file. Use **Share again**, save the picture and choose it on the Open page.

The button uses the current browser’s saved direct key and the reader’s existing one-use handover. It requires a link and a matching file address on the current server or Google Drive. It stays off rows known to be ended, gone or stopped, and those saved for one person or protected by words. The list does not check availability on load. Other devices still depend on #486.

## Try the patch

Use a clean [site checkout at 897f7ca](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/897f7cabf19f05a4ddd4d891e65488b25a5d54a7). Set PATCH to the absolute path of open.patch. Use the site's Python and Node test dependencies, Playwright with Chromium, SEND_API pointing to the API checkout with release v0.1.3 and AXE to the axe-core folder.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python tools/build.py
python tools/build.py --check
python tools/good.py --self-test
python tools/good.py . --limits tools/limits.json
node --test tests/test_sent.mjs
```

## Local simulation

98 pages built. Build check, self-test and limits passed. All 15 sent-list tests passed with made-up data in Chromium. At 320 px, Enter opened the reader, the address stayed at /open/ and the saved text matched the sample. With storage blocked, the warning gave way to a ready picture. Google Drive was a sample row only. No live transfer or physical phone test.
