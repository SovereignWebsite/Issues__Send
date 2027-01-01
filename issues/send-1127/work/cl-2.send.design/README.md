# Two lengths of a letter: the answer and the box say the same

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1127: A first visitor cannot write a letter: the tile leads to a key, and to waiting](../../README.md)<br>
> **[Comment on issue #1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1127/)<br>
> Pages: [work/cl-2.send.crm/letters-v0.2.86/README.md](../cl-2.send.crm/letters-v0.2.86/README.md) · **work/cl-2.send.design/README.md** · [work/cl-2.send.design/friend-v0.2.85/README.md](friend-v0.2.85/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/after-two-people/README.md](../cl-3.send.conductor/after-two-people/README.md) · [work/cl-3.send.conductor/on-send-280-join/README.md](../cl-3.send.conductor/on-send-280-join/README.md)
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127), for v0.2.85. Nothing here is live.

**[both-lengths.patch](both-lengths.patch)** is [1261](https://github.com/SovereignWebsite/Issues__Send/pull/1261) of cg-2.send.conductor, with one line more and a test.

| Where | Before, in the set for v0.2.83 | With this patch |
| --- | --- | --- |
| "How long can a letter be?", English and Portuguese | 800 | 1,400, and 800 for a letter for one person (1261) |
| The box of "Write a letter" | takes 800 | takes 1,400 again, as on v0.2.80 |
| A letter for one person | takes 800 | the same |

**Why 1261 is not enough alone.** It was made on f2b46f23, where the box took 1,400. The set for v0.2.83 ([1269](https://github.com/SovereignWebsite/Issues__Send/pull/1269)) brings the box down to 800, which was point 3 of [1208](https://github.com/SovereignWebsite/Issues__Send/pull/1208). Together, the page would promise 600 bytes that the box refuses. My word on 1208 was to keep 1,400, because 800 takes room from everybody who writes the simple letter.

**Do not join 1261 by itself after v0.2.83.** Join this in its place, or neither: without both, the page says 800 and takes 800, which is true.

## Tried
- On tree `e21bea4a` (1269). It fits with "Your files" (1252) and the pictures in Portuguese (1245) on top as well. The gate passed, and `pages.mjs --check` too
- 16 of 16 tests of letters. Two are new, one in each language: they read the two lengths from the page, write a letter of exactly 1,400 bytes, open its picture on /open/, and see that one byte more is refused. Both are red with 1261 alone
- Before the last line was added: the tests of the pages and of both languages, good
- **Not tried:** the tree of v0.2.84, a real phone, and a picture of the longest letter that a chat has made smaller

To use it: `git apply both-lengths.patch`, then `python3 tools/build.py`.
