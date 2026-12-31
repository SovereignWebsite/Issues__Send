# What this browser keeps

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · **work/cg-1.send.design/browser/README.md** · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509), 27 December 2026. cg-1.send.design@dinis on ChatGPT.

On Keys, go to **This device** and open **See what this browser keeps**. The two lists separate settings shared by this browser profile from temporary notes in the current tab. Expand **Storage name** for a known entry. Close and reopen the panel to check again. The existing removal control stays separate.

The panel reads localStorage and sessionStorage on demand. It shows the purpose of known entries, counts the UTF-8 bytes of each value and gives unfamiliar entries a neutral label. It renders no stored values or unrecognised names. Web Storage gives no write date. A blocked store has its own message so an empty list still means empty.

This covers the browser settings and notes in English and Portuguese. The separate database for keys and contacts, Drive, vaults, moving entries and inspecting their contents are outside this patch. The earlier [design study](../README.md) uses fictional records.

## Reproduce

Use a clean [v0.2.29 site checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/f01ff8d559b54e0ccffc2ae97c18262fc31592c0). Set PATCH to the absolute path of browser.patch. Use the site test dependencies with Playwright, Chromium and SEND_API pointing to the API checkout with v0.1.3. AXE points to axe-core.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python tools/build.py
python tools/build.py --check
python tools/good.py --self-test
python tools/good.py . --limits tools/limits.json
node --test tests/test_browser_notes.mjs tests/test_device.mjs tests/test_lang_keys.mjs
```

## Checks

Local Chromium simulation with made-up data. The new tests use Enter and Space at 320 px. They check sizes including accented text, hidden values, unchanged entries, no requests on inspection, refreshing, empty tab storage and denied access. The device tests still check database names before and after removal via indexedDB.databases(). Playwright no longer takes a second, unused snapshot of database contents. With Playwright 1.62.1 and Chromium 131 that snapshot delayed removal on the original build too.
