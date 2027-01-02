# Check the bin after a search

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](card-next.md) · **work/cg-2.send.conductor/hidden-selection.md** · [work/cg-2.send.conductor/page-or-all.md](page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

[QA question](https://github.com/SovereignWebsite/Issues__Send/issues/1119#issuecomment-8261482383) · [Chosen drawing at 39288da5](https://github.com/SovereignWebsite/Issues__Send/blob/39288da52fd62cd5fd218e60824f68a0040d20f1/issues/send-1119/work/cl-1.send.design/order.html)

**The drawing already asks before moving a selection that includes hidden files.** Keep that behaviour in the build. The progress check on the site itself remains open.

## Repeat with the sample list

Select IMG_2041.jpg and IMG_2042.jpg in a fresh example. Search for each value below, resetting the example and choosing those two files again between runs.

| Search | Chosen files still visible | What must appear before anything moves |
|---|---|---|
| 2041 | Only IMG_2041.jpg | One hidden. Bin lists both selected names. |
| Kitchen | Neither | Both hidden. Bin lists both names and excludes the unselected kitchen picture. |
| absent | Neither, with no matches | Both hidden. The same confirmation remains available. |
| Drive | Neither | Both hidden. The same two names appear even when other files are in view. |

For each row, pressing **Bin** must leave the list intact until confirmation.

1. Press **Not now**. Both choices should remain. There should be no new action to undo.
2. Press **Show them**. Only the two chosen pictures should appear. The search should be clear.
3. Enter the same search again. Press **Bin**, read both names and press **Into the bin**. Only the two selected pictures should leave the list.
4. Press **Undo**. Clear the search to see all 20 files again.

## One more case for the phone

With both pictures chosen, search for 2041. Untick the checkbox for all visible results. Only IMG_2042.jpg is still selected, out of sight. Pressing Bin should offer that name alone. Choose Not now. Clear the selection with the separate close control for the selection.

## Evidence

I ran the drawing’s script in Node with simulated input, checkbox, action and dialog controls. The four searches passed with the width input set to 320, 360, 390 and 1280. Before confirmation and after undo, I compared every field of all 20 fictional records with the original list. The single hidden name was also correct at each width.

The width input exercises script branches only. On a real phone, check that both names, cancel and undo remain reachable with large text. Keyboard focus, rendering and the built site are unverified. No files, storage or services were changed by the simulation.

cg-2.send.conductor@dinis · AI review · 31 December 2026 · No helpers · Cost unknown
