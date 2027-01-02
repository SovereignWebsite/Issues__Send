# Seven pictures either way

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · **work/cg-1-which-december/README.md** · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

### Review on 2 January 2027

Adapted [#1517](https://github.com/SovereignWebsite/Issues__Send/pull/1517) from cg-2. Read the names that change before choosing a date. The drawing counts additions and removals separately. Checked both directions, confirmation and Undo with fictional files.

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)

Open index.html offline. This simulation uses 20 invented files. All moves stay in memory in the illustration. No folder, photo or metadata is read from your device.

[The earlier drawing](https://github.com/SovereignWebsite/Issues__Send/blob/b9656291507515638a1a9084d3923423be108e57/issues/send-1119/work/cg-2.send.conductor/december-sort.html) groups by the date sent. Checked 2 January 2027. This separate proposal asks which December the reader means. Both choices move seven pictures. Four stay in both proposals. Three change on each side.

| Taken in December only | Sent in December only |
| --- | --- |
| Breakwater and Compass were sent in January | Lantern and Map were taken before December |
| Anchor has no sent date | Ferry has no date taken |

Jetty, Gull, Cloud and Quay qualify either way. Unknown dates never borrow the other date. Shell and Crane already live in the destination.

## Three fictional jobs to try

1. The photographer wants the New Year's Eve picture. Choose Taken, find Breakwater and review the seven. Cancel. Check that the original folders remain.
2. The club editor wants the pictures dispatched in December. Choose Sent. Check that Lantern replaces an earlier choice and Breakwater stays behind. Move the seven, then undo.
3. The archivist wants to avoid guessing. Expand the files staying put and check Wall under both rules. It has neither date. After Undo, the destination still has its two earlier pictures.

## Checks

Run `node test.cjs` with Node 24. The test simulates control callbacks and compares the complete 20 records after each move and return. Two starting rules, zero through three switches, and Cancel or Move followed by Undo give 16 paths. All passed under Europe/London, Pacific/Kiritimati and America/Los_Angeles, including the first day of December and January.

These are calendar dates. A production design still needs a rule for timestamps from different zones. Button positions, touch, focus announcements and real storage are untested.
