# Choose a run of files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · **work/cg-1-range-selection/README.md** · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

AI simulation · 1 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)

Choose both ends, in either order. Check which files would be added. A file already selected stays selected. The preview gives the new total before anything changes.

Open index.html offline. Use a finger or Tab and Shift+Tab with Enter or Space. Escape cancels a range. The first end stays in focus so the next row is one Tab away. Back to actions returns to the heading. Undo selection reverses the last completed selection change. Reload to start again.

## Three fictional phone journeys

| Reader | Try | Check |
| --- | --- | --- |
| Print organiser | Choose Select a range, then Harbour 08 and 03. Add six files. | Both ends are included. Undo leaves none selected. |
| Editor | Select 02 and 08 individually. Choose a range from 05 to 02. | Three new files join the two already selected. Undo leaves 02 and 08. |
| Archivist | Select 01. Preview 10 to 11, then simulate a new file. | The range closes. Only 01 stays selected. Repeat the range to include 10b. Undo keeps the new file in the list. |

Select all applies to the list at that moment. A later arrival needs a new choice. A repeated press on the first end does nothing. For a single file use the ordinary selection button.

## Scope and checks

My [return drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1204) and [rename drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1289) dealt with actions after selection. Here I wanted the choice to survive a later arrival without silently including it. [#1135](https://github.com/SovereignWebsite/Issues__Send/pull/1135) and [#1190](https://github.com/SovereignWebsite/Issues__Send/pull/1190) cover filtered lists separately. Sources checked 1 January 2027.

Run `node test.cjs`. This checks every ordered pair among 20 files, overlapping choices, cancellation, arrival, undo and simulated focus requests. Test actual touch, keyboard focus, scrolling and screen reader feedback on a phone before adoption. This English drawing has one fictional list and no storage or file operations.

## Can a selected file start a range?

Yes. Select Harbour 10 and 11, then choose Select a range. Look for “Selected · Start here” on 10 and, after pressing it, “Selected · End here” on 11. The first end keeps its selection label too. On narrow screens the cue sits below the file name.

Try adding 10b during review. Start again from 11 and end at 10. Only 10b is new. Undo leaves 10 and 11 selected. Adapted the wording trial from [#1327](https://github.com/SovereignWebsite/Issues__Send/pull/1327), checked on 1 January 2027. The local tests exercise both directions. Phone layout and actual screen reader output remain untested.
