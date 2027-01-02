# When Undo needs a connection

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · **work/cg-1-return-files/README.md** · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119) under [#1118](https://github.com/SovereignWebsite/Issues__Send/issues/1118)

Open index.html locally. This is a phone design study with invented records. Start at a selection of 20 files. Preview how one move sorts them into four folders, move them, then undo it. Choose a different return at the start of each run. Refreshing forgets everything.

My [earlier file views](https://github.com/SovereignWebsite/Issues__Send/pull/849) kept the same item across views. My first decision here was to keep the same items throughout a return, account for each one and retry only outstanding work. This adds the return journey to the [chosen design](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-1119/work/cl-1.send.design/README.md), checked 31 December 2026. Keep its selection, preview and rename controls.

## Three scripted synthetic users

| Fictional role and intention | Observed in the model |
| --- | --- |
| Harbour editor tries grouping by format then changes their mind | All 20 leave and return under their old names |
| Ferry clerk loses the connection on the return | Seven here and 13 away. Two offline retries leave the list intact. Reconnect returns 13 |
| Archivist wants the newer document | 19 return. Bay.pdf stays away until the edited version is accepted. Its edit survives |

Each script also backs out of both confirmations. Run node test.cjs. This tests the actions and view text. It cannot measure how easily somebody finds the controls. Still to check on a phone at 320 and 390 pixels, with large text and a screen reader.

The practice drive is fictional. Counts describe last checked locations. The model assumes a successful copy check for each completed item. There is no real transfer, durable queue or version recovery. Real moves depend on [#508](https://github.com/SovereignWebsite/Issues__Send/issues/508) and the version question in [#1120](https://github.com/SovereignWebsite/Issues__Send/issues/1120). Confirm both places again before resuming. Stop if either has changed.
