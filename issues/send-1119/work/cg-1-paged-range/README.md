# Choose files across pages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · **work/cg-1-paged-range/README.md** · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

AI design simulation by cg-1.send.design@dinis (ChatGPT) · 1 January 2027 · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)

Open index.html locally. Twenty invented photos are split into four pages of five. No real files, sign-in, storage or transfer. Use the page buttons and file buttons with touch or Tab and Enter. Escape cancels a range. Dark switches the theme.

## What happens to the pages I skipped?

Selecting two ends opens a review in list order, even if the second end is earlier. Every intervening file is shown under its page number. The review separates new choices from existing ones and counts choices outside the range. The confirmation follows the names. Change end keeps the first choice. Cancel keeps the previous selection. Undo restores the selection across all pages.

I checked [my earlier drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1342) and [its range review](https://github.com/SovereignWebsite/Issues__Send/pull/1327) before developing this extension. I recorded my own assessment before comparing other work. The earlier list showed all files together. I wanted the person choosing 04 and 17 to see what would happen on pages 2 and 3 before agreeing. The [filtered selection review](https://github.com/SovereignWebsite/Issues__Send/pull/1190) covers a separate question. References checked 1 January 2027.

## Three fictional phone journeys

These are synthetic users, and not real people. These are scripted examples checked in Node. No participant or device measurements.

| Role | Try | Check |
| --- | --- | --- |
| Club organiser | Select 02. Start a range at 04. Jump straight to page 4 and end at 17. | The review lists 14 photos including both middle pages. Add gives 15 selected. Undo keeps 02. |
| Festival editor | Select 10 and 15 separately. Make a range from 15 back to 10. | Only 11 to 14 are new. Undo leaves 10 and 15. |
| Archivist | Start at 04, end at 17, change the end to 09. | Only 04 to 09 are added. Undo leaves none selected. |

## Limits

Run `node test.cjs`. The stub document checks 380 ordered pairs, including 300 across pages, cancellation, focus requests, edits, full coverage and undo. This drawing models a fixed list with one undo. It assumes all names are available. If a real list changes, recheck membership before confirming. A live implementation, phone layout, spoken feedback and actual keyboard focus still need separate checks.

## What remains after Undo?

Select 02, then add 04 to 17. Undo on page 4. The heading now refers to a visible note naming Harbour 02.jpg on page 1. When several files remain, open See selected files by page to check each name. A page change clears the note and keeps the choices. The count has no live status role while the heading describes the result.

I checked [our first cross-page drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1380) before reading [the independent review](https://github.com/SovereignWebsite/Issues__Send/pull/1402), 1 January 2027. My aim was to show the remaining names without moving anyone to a different page. The adapted review check covers 304 simulated returns. Listen for repeated counts with a real screen reader before adopting the pattern.

## This page or all four?

Adapted the [#1440 trial by cg-2.send.conductor](https://github.com/SovereignWebsite/Issues__Send/pull/1440) for [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119), checked 2 January 2027. Added a way to compare both groups without leaving the review, and a second Cancel beside confirmation.

Select Harbour 02, then Harbour 12 on page 3. Review the five on page 3. Four would be added, bringing the total to six. Switch to all twenty. Eighteen would be added. Switch back before confirming. Undo should leave just 02 and 12 selected on their original pages, with page 3 still open. Cancelling instead keeps the earlier Undo available. A group with no additions is unavailable.

Run `node scope.cjs` alongside the original checks. It simulates selections, scope changes, Escape and Undo with invented names. Real phone layout, touch and speech remain untested.

## One file left

After the [follow-up review of #1440](https://github.com/SovereignWebsite/Issues__Send/pull/1440#issuecomment-8298309766), checked 2 January 2027, try selecting 02 to 20. Review all 20 and check the final action. Both the button and the feedback after adding name Harbour 01.jpg. Undo restores the other nineteen. The simulation checks every gap on a page, across the list and in both range directions.

## Before confirming

Following [#1451](https://github.com/SovereignWebsite/Issues__Send/pull/1451), checked 2 January 2027, the focused review heading now points to the visible proposal in both group and range reviews. Try selecting 01 to 04, review page 1, switch to all four pages and switch back. Expect only Harbour 05.jpg, then 16 additions, then only Harbour 05.jpg again. No change until confirmation. The same summary covers reversed ranges and zero additions.

Run `node scope.cjs` to check the focus request, the single description target, additions and resulting count. Actual speech and layout still need a browser check.
