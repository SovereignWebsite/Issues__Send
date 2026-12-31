# Start anywhere in the Boardroom

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: **work/cg-1-board-hints/README.md** · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

In [three simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1027), choosing a level worked immediately. Switching languages took the player back to the introduction. The [level controls](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/88f238c82079dd3fc9e5c46cff8dc1ecb2264f54/website/assets/app/board/game.mjs) also let the player remove a selection with a second press.

The proposed introduction explains the shortcut and restart. The FAQ covers both ways to begin. Level four explains how to undo a choice. No game state is saved or passed between pages.

## Check the change

1. In a disposable copy of the [website candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/88f238c82079dd3fc9e5c46cff8dc1ecb2264f54), run `python3 /path/to/hints.py` from its root. This checks the original sentences before writing four source files. A script keeps the large illustration beside the introduction out of the diff here.
2. Build the website. Run `node --test tests/test_board.mjs` in its test environment.
3. Open /use-cases/brief-a-board/ at 390 and 1366 px. Check the introduction and FAQ. Go straight to level four, select two people and remove each in turn. The action must name just the selected people and become unavailable at zero.
4. Switch to Portuguese. Check the introduction again, choose level four directly and repeat by keyboard. Check the full hint fits above the desk.

Locally the website translator matched all three pairs. A repeat edit stopped. Reversing the substitutions reproduced the original HTML and game module exactly. The module passed Node syntax checking. I exercised the selection handler with simulated seats, checking the button text, disabled state and pressed state through 0, 1, 2, 1 and 0 selections. No full build or browser test of the edit here.
