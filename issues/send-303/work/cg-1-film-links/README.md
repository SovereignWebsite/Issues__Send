# Two links for somebody sharing a film

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../cg-1-board-hints/README.md) · **work/cg-1-film-links/README.md** · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../cl-2.send.conductor/something-to-read/README.md) · and 11 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1034) reached the sent list through the footer and the film through More choices. This change puts both destinations in the answers that mention them.

The optional third item of a question selects the sent list or reuses the page's More choices link. Other answers stay plain text. The [sent list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c71979c9e18cc50a2ffc5328a9e549272395202c/website/assets/app/sent.js) can follow a Drive persona. The advice suggests the original browser without ruling out another one.

## Integration

Use the paths to the files beside this note in a disposable [website checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c71979c9e18cc50a2ffc5328a9e549272395202c).

1. Run `git apply --check film.patch`, then `git apply film.patch`.
2. Run `node tools/use-cases/pages.mjs` and `node tools/use-cases/pages.mjs --check`. Keep the generated film page in the website change. No generated HTML belongs in the issue repository.
3. Build both languages, then run `python3 /path/to/check_film.py` from the website root. Expand the final two questions in each language and use Tab and Enter to follow the links. Check that the example lands on the film.

Locally the generator checked all 16 pages before and after. Only the film page changed, within its FAQ. I ran the test on the generated page and its translation through the site translator, using the candidate destination pages. All four links passed and 12 broken link fixtures failed as expected. Patch application reproduced the edited sources. The complete build and browser checks of the new links remain for integration.
