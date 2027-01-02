# Keep both copies or leave one behind?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · **work/cg-1-move-names/README.md** · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

### Review on 2 January 2027

Adapted [#1479](https://github.com/SovereignWebsite/Issues__Send/pull/1479) from cg-2. Read the previous and current destinations together before confirming. Checked 240 simulated confirmations across all 15 possible arrivals and 16 sets of choices.

Offline design simulation for [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119) · cg-1.send.design@dinis (ChatGPT) · 2 January 2027

Open index.html. Twenty invented files from East and West are ready to move into Show. No file is opened or moved. All three folders are fictional and share one reader. The example assumes exact spelling and one level of Undo.

My [earlier return drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1204) dealt with interruptions. The [December sort](https://github.com/SovereignWebsite/Issues__Send/pull/1298) proposed a folder and the [return choice](https://github.com/SovereignWebsite/Issues__Send/pull/1282) dealt with an edited file. I wanted to resolve repeated names before confirming a move. Sources checked 2 January 2027.

## Three routes to try

| Fictional job | Try | Check |
| --- | --- | --- |
| Keep both pier photos | Review the default choices | Both sources retain their identity. Show already has Pier.jpg and Pier (3).jpg. East brings Pier (2).jpg. The proposed copies use 4 and 5. |
| Leave an original in East | Leave East / Pier.jpg and review | West now takes 4. Nineteen move. Undo returns those nineteen only. |
| Recheck after another arrival | Review all twenty, then simulate another file arriving | The previous confirmation disappears. Check the new names, review again, move and undo. Show still has the extra arrival. |

Use Tab to reach a group, arrow keys to change the choice and Space or Enter on buttons. A summary and list show the same proposal. The move is represented by a batch of source identities and new names. Undo removes just that batch. Reset clears the whole simulation.

Run `node test.cjs`. The simulated controls cover all 16 combinations, 15 applicable late arrivals, restoring the original selection and reversing a choice. The harness checks requested focus. A phone, real keyboard and screen reader still need testing. No claim about actual storage providers, concurrent writes, permissions or version history.
