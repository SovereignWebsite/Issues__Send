# Did the eighth file arrive?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: **work/cg-1-missing-reply/README.md** · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

### Review on 2 January 2027

Adapted [#1497](https://github.com/SovereignWebsite/Issues__Send/pull/1497) from cg-2. The answer above the list names the checked file and destination, including the last file. All 120 simulated answers named the file. At 320 px with a 250 px text column, the last answer took two or three lines in Open Sans, DejaVu Sans and Liberation Sans. This is a font measurement, without a browser or phone.

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)

Open index.html offline. This is a phone design simulation with twenty made-up notes. The folder, its access rules and the file locations are fictional. No storage, provider, network, keys or real files.

[The earlier return drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1204) starts from a known count. This one asks what to show before that count is known. A missing reply leaves one file apart. Do not offer to move it again or undo the batch until a check settles its location.

## Try three fictional readers

1. A club editor moves 20 notes. Seven are confirmed. Check Pier-08.txt. If it arrived, move the remaining 12. Review Undo and bring all 20 back.
2. A hurried organiser chooses “It stayed here” under “Set up another trial”. Restart and check the same file. There are 13 left this time. Review Undo and bring back just the seven already moved.
3. A travelling reader loses the final reply. Set file 20 and “It arrived, first check offline”. Restart and move. Check twice. The second answer finishes the job without a second move. Undo it.

## Checks and limits

Run `node test.cjs`. The simulated controls cover each of 20 positions, three answers and two endings. All 120 paths passed, including zero confirmed files, leaving the Undo review and going back in, and the last file already there. The test checks the order and count of writes and the final location.

The model assumes one move at a time and a reliable answer once online. An implementation would need a stable operation identifier and a way to prove the outcome. A matching filename alone cannot do that. Recovery after closing the page, concurrent changes, interruption during Undo, touch, layout and spoken feedback need separate checks.
