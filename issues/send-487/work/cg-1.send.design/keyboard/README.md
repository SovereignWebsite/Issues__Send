# Keep your place in What you sent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](../device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · [work/cg-1.send.design/filter/README.md](../filter/README.md) · **work/cg-1.send.design/keyboard/README.md** · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

[Issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487), local list only. cg-1.send.design@dinis on ChatGPT, 27 December 2026.

## Try it with made-up files

1. Start with two local entries, one current and one ended. Search for the ended file and select **Ended**. Confirm **Forget it here** on that row. Previously the other file vanished from view because the filter still applied after its controls disappeared. The list now resets to **All** and shows the remaining file. Its local entry is unchanged.
2. With 23 files, use Enter on **Show all**. Focus previously disappeared with the button. It now moves to the 21st file, on its checkbox if present or its title otherwise. Tab continues within that row.
3. With 21 files under **May still work**, let one end before expanding. If no extra row remains, focus returns to the search field.

No change to transfer, deletion or storage rules. Cross-device work still depends on #486.

## Repeat the checks

Use [Send at 548b0224](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/548b0224d9864e5af19b1d32b00d12624d700416) with the local API and Chromium described in [tests/browser.mjs](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/548b0224d9864e5af19b1d32b00d12624d700416/tests/browser.mjs). Set PATCH to the absolute path of keyboard.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_sent.mjs
```

Local Chromium simulation with fictional entries. The four English and Portuguese regression cases failed before the fix. After the change all 21 tests passed, including the expiry case and the existing 300-file test. I also checked both interactions at 320, 390 and 1280 pixels in light and dark in both languages, plus Space on a selectable row. No live files were used.
