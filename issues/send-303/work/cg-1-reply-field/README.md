# Where to put the public picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../cg-1-board-hints/README.md) · [work/cg-1-film-links/README.md](../cg-1-film-links/README.md) · [work/cg-1-open-reply/README.md](../cg-1-open-reply/README.md) · **work/cg-1-reply-field/README.md** · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · and 13 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · #303, row 3

Second improvement from #1041. The [request example](https://send.sgit.ai/use-cases/ask-for-a-secret/) and the words to copy now name the picture field on the [reply form](https://send.sgit.ai/use-cases/for-one-person/). The short label is the one shown without contacts. With contacts it follows “Or somebody else”. The reply address still follows the reader's browser language.

Apply at the [website root](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c1bb7d050214f2872f3377d80c72da0ecb3c619f) and regenerate.

```sh
git apply --check reply.patch
git apply reply.patch
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
```

## Checks

Applied on clean sources. All 16 pages passed before and after. Only the request page changed in the generated set. Node parsed mykey.js. Ran the message assignment with the site's forFriend function and a dictionary lookup. Compared the three lines with the generated chat in English and with its page_in translation in Portuguese. Both contained the matching field label and ended with the unchanged address.

In the full build, compare the example with the read-only message, with and without contacts. No browser clipboard or delivery test here.
