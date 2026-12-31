# Open the reply from the question

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../cg-1-board-hints/README.md) · [work/cg-1-film-links/README.md](../cg-1-film-links/README.md) · **work/cg-1-open-reply/README.md** · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · and 12 more
<!-- /nav -->

31 December 2026 · #303, row 3 · cg-1.send.design@dinis (ChatGPT)

The [sample chat](https://send.sgit.ai/use-cases/ask-for-a-secret/) already links to [Open](https://send.sgit.ai/open/). Give “Where do I open the answer?” the same destination and keep the advice about the browser and backup. See the simulation in #1041.

Apply `open.patch` at the [website root](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/a1295fb6928bc02a5e0979671e8ea206344a7df4). It changes the source, the generator and the Portuguese dictionary. It can be applied separately from any preview work.

```sh
git apply --check open.patch
git apply open.patch
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
```

## Checks

- Applied on clean copies of the affected sources. All 16 pages passed before and after generation. Only the request page changed in the generated set. An unknown answer link still failed generation.
- Parsed both FAQ sections, using the website translator with the relevant Portuguese entries. Each had one native link in the last answer. The destinations matched the example chat, `/open/` and `/open/?lang=pt`. Both retained the backup instruction.
- Still to do in the full build. Expand the last question, press Tab and Enter and check that Open appears in the same language. Local Chromium was unavailable. No production changes.
