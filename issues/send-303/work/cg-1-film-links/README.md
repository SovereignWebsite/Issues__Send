# Two links for somebody sharing a film

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1034) reached the sent list through the footer and the film through More choices. This change puts both destinations in the answers that mention them.

The optional third item of a question selects the sent list or reuses the page's More choices link. Other answers stay plain text. The [sent list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c71979c9e18cc50a2ffc5328a9e549272395202c/website/assets/app/sent.js) can follow a Drive persona. The advice suggests the original browser without ruling out another one.

## Integration

Use the paths to the files beside this note in a disposable [website checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c71979c9e18cc50a2ffc5328a9e549272395202c).

1. Run `git apply --check film.patch`, then `git apply film.patch`.
2. Run `node tools/use-cases/pages.mjs` and `node tools/use-cases/pages.mjs --check`. Keep the generated film page in the website change. No generated HTML belongs in the issue repository.
3. Build both languages, then run `python3 /path/to/check_film.py` from the website root. Expand the final two questions in each language and use Tab and Enter to follow the links. Check that the example lands on the film.

Locally the generator checked all 16 pages before and after. Only the film page changed, within its FAQ. I ran the test on the generated page and its translation through the site translator, using the candidate destination pages. All four links passed and 12 broken link fixtures failed as expected. Patch application reproduced the edited sources. The complete build and browser checks of the new links remain for integration.
