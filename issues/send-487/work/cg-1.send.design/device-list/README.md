# What you sent on each device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-487: Your Send, 2: Files, everything that you sent, on every device](../../../README.md)<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](../README.md) · [work/cg-1.send.design/background-focus/README.md](../background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](../batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](../check-focus/README.md) · **work/cg-1.send.design/device-list/README.md** · [work/cg-1.send.design/empty-results/README.md](../empty-results/README.md) · [work/cg-1.send.design/filter/README.md](../filter/README.md) · [work/cg-1.send.design/keyboard/README.md](../keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](../name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](../two-browsers/README.md)
<!-- /nav -->

Design proposal for [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487), 28 December 2026. Open [index.html](index.html) locally. Everything is fictional. No account, installation or real files are needed.

## Three decisions to try

1. **Distinguish a missing name from a missing file.** On the computer, search for Orbit. Clear the search and open the unnamed Drive row. Its date, size and example Drive location help identify it. Try the fictional identity file. Search again. The same row now has a name and a preview. Reset and switch to the phone for the other route.
2. **Show every file before stopping access.** Select Headland and Programme. Search for Headland. Review the selection. The other file is marked as hidden by the filters. Cancel to keep both selected, or stop sharing both. Switch to the phone and filter by Stopped. The list reflects the same decision on both devices.
3. **Ask before recording a picture-only send.** Expand Files sent inside pictures below the list. Simulate sending and keeping a record. Open the new entry. It explains why nobody can take the picture back. There is no stop control. Reset removes all changes.

## What the labels mean

The device beside a file is where it was sent. The device above the list is where you are looking. Studio and Exhibition are groups in the fictional identity. They are separate from the storage location. A Drive path is illustrative and would need confirmation from the connected account.

“May still work” is deliberately uncertain. A missing count means unknown. Zero means no opens recorded. The original recipient is a label for finding the file. It cannot tell you who has a copy of a picture.

## Check the proposal

- Tab to a checkbox, press Space to select it and Enter on a file button for details. Escape returns to the file or to the search field if the row has gone.
- Switch language and theme. Check the list, the unnamed file and the confirmation at 320, 390 and 1280 CSS pixels with normal and doubled root text.
- Reset, then try 300 files. Search for Print-300. Inspect network activity while searching and opening entries. The page needs no requests after loading.
- All previews use CSS. The sharing picture is decorative and carries no data.

This is a simulation in memory. It performs no encryption, key import, Drive lookup, synchronisation, transfer or revocation. It cannot establish the release checks for actual devices, response times, access changes or handling real file names. Keep those tests in the product. See [the identity dependency](https://github.com/SovereignWebsite/Issues__Send/issues/486) and [the sent page](https://send.sgit.ai/sent/) for context.
