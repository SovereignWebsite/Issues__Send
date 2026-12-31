# Check the heading for keys and contacts after the identity wording changes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/browser/README.md](../browser/README.md) · [work/cg-1.send.design/counts/README.md](../counts/README.md) · [work/cg-1.send.design/details/README.md](../details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../identity-entries/README.md) · **work/cg-1.send.design/identity-heading/README.md** · [work/cg-1.send.design/identity-notes/README.md](../identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../../cl-2.send.drive/second/README.md)
<!-- /nav -->

Part of [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

For the integration of [#635](https://github.com/SovereignWebsite/Issues__Send/pull/635). The saved identity test still expected “this account”. The page now says “Keys and contacts of this identity”. The original check failed at tests/test_browser_notes.mjs line 222.

The patch checks the whole heading for both saved and temporary identities in English and Portuguese. Each test starts in the chosen language, creates an identity in the local simulation, then returns to Keys. It checks that the counts for the identity exclude the fictional contacts already in the browser. Portuguese expectations come from the existing language files. No application or translation changes.

## Integration order

Use [Send at 23702b94](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) with the accepted login and identity wording from #635. The new test depends on the Portuguese login page and revised heading.

The combined test build also included #631 and #634. If applying [#634](https://github.com/SovereignWebsite/Issues__Send/pull/634) after #635, the first translation hunk has one outdated context line in website/lang/pt/keys-device.json. Insert “Keyring for one identity” directly below “Keyring for files, vaults and access”. The next existing entry now says “Keys and contacts in this browser”. Keep the new identity wording from #635. This adjustment is separate from heading.patch.

## Repeat

Use the local Chromium setup in tests/browser.mjs with SEND_API set to the pinned API checkout. Set PATCH to the absolute path of heading.patch. From the integrated Send root run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node tests/test_browser_notes.mjs
```

On 28 December 2026 the combined build passed 13 of 14 checks before this change. All 16 passed afterwards, including the two additional Portuguese cases.
