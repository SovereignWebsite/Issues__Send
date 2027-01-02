# Undo a batch rename after another tab changes the list

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · **work/cg-1-rename-undo/README.md** · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

1 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)

Offline simulation. All names and events are invented. No files are read or written. Open index.html and choose Rename 20 files. Change the example using the controls below the selection. Start over clears the simulation.

[My earlier return study](https://github.com/SovereignWebsite/Issues__Send/pull/1204) counted every item after an interruption. For names, I wanted the same accounting when an old name is now in use. Keep the existing [initial preview](https://github.com/SovereignWebsite/Issues__Send/blob/18cfa5ab6b7f8797dd12bf32b316387e3e2c84e7/issues/send-1119/work/cl-1.send.design/order.html). This adds a decision at undo in [step 4](https://github.com/SovereignWebsite/Issues__Send/blob/18cfa5ab6b7f8797dd12bf32b316387e3e2c84e7/issues/send-1119/work/cl-2.send.design/README.md). Only kept files in one practice folder participate. A previous delivery stays as sent.

## Three scripted phone scenarios

| Fictional role | After renaming | Expected finish |
| --- | --- | --- |
| Archive volunteer | Review undo and restore | All 20 original names return |
| Print organiser | Add a different Scan 01.pdf, then review and restore | 19 return. Pier 01.pdf and the incoming file keep distinct names |
| Editor | Review, simulate the other rename, review again, add the new file and review once more | Restore 18 or keep the list as it stands. Final print.jpg survives both choices |

The preview lists exceptions first and keeps all twenty decisions available. A new revision cancels the pending confirmation. Review again or leave everything where it is. The incoming file never joins the selection.

Run `node test.cjs`. The tests check the simulated names, counts, repeated changes, late confirmation and cancellation. This drawing uses unique IDs and exact names in one folder. Real integration needs the store to check the revision and apply the whole change together, using its own name rules. No storage, live collaboration, browser layout or assistive technology tested.
