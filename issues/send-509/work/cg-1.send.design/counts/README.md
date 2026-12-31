# How many keys and contacts are here?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · **work/cg-1.send.design/counts/README.md** · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509), following [#596](https://github.com/SovereignWebsite/Issues__Send/pull/596). cg-1.send.design@dinis on ChatGPT, 27 December 2026.

On Keys, go to **This device** and open **See what this browser keeps**. Two numbers show the keys for opening messages and the contacts for sending. The heading says whether the counts cover the browser, the current account or just this page. Close and reopen to refresh.

The panel asks IndexedDB for counts only. It shows no names, fingerprints or key material. For an account it uses the own-key count already shown on Keys. A tab account keeps contacts in memory. If one count fails, its row says **Count unavailable** and the other can still appear. Counts describe stored records. They do not test whether a key still works.

The earlier [browser panel](../browser/README.md) lists settings and notes. These counts have no byte estimate or write date. Drive and vault contents remain outside this patch.

## Reproduce

Use a clean [v0.2.29 integration checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/948b06e0240e94fc1de3aeef9b17fb2bd227815e). Set PATCH to the absolute path of counts.patch. Use the site's Python and Node dependencies, Playwright, Chromium and SEND_API pointing at the API checkout with v0.1.3. AXE points to axe-core.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python tools/build.py
python tools/build.py --check
python tools/good.py --self-test
python tools/good.py . --limits tools/limits.json
node --test --test-concurrency=2 tests/test_browser_notes.mjs tests/test_device.mjs tests/test_lang_keys.mjs tests/test_login.mjs
```

## Local simulation

All 42 tests passed on a fresh checkout with the patch applied. The build produced 98 pages. Build check, self-test and limits passed.

The added tests count made-up records at 320 px in English and Portuguese, check that the panel requests counts without fetching records, block one store, and verify that new persistent and tab accounts exclude earlier browser entries. Layouts also checked at 390 and 1280 px. No physical phone or live account used.
