# The board game in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. [The patch](board.patch), for `send-235-join` 971592da after [use-cases-235.patch](use-cases-235.patch): what is left of #618, without its conflict on that branch. Take the two together. [The 233 sentences, to read](sentences.md).

![Level 4 of the game in Portuguese](game.jpg)

- **/pt/use-cases/brief-a-board/ is whole:** the page, the story, and what the game says while one plays. With it every page of /use-cases/ is in Portuguese
- **Rui still reads in Portuguese, and that is the point of level 2.** On the Portuguese page the line under his words says that the other three read in English
- **What Rui reads "In English"** stays in English there

**Changed in the code of the game, which also shows in English:**

- the button of level 4 is "Encrypt it and put it on the screen, for: Margaret, Amara". Before it was "Encrypt it for Margaret and Amara, and put it on the screen"
- with nothing chosen in level 5 the sum says "£0", and no longer "£0,000"
- the names of the five people are marked as names, so no translator changes them. In tests/lang.mjs they stand beside Crumb and Knot

**Checked:** the game played from the first level to the last in Portuguese, on a computer and at 390 px, with the wrong moves too, and each text that came up read. test_board, with a new test: a sentence of the story with no Portuguese stops it. test_lang, parts list and way. The gate and good.py.

**Not checked:** test_lang, part looks; a real phone; nobody whose own language is Portuguese has read it. The small pictures on the desk say their words in English, as they are drawn.
