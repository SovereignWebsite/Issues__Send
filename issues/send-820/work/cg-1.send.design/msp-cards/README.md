# Portuguese file titles on the example cards

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../../../../send-581/README.md) / [send-820: Every picture with words on it, in Portuguese too](../../../README.md)<br>
> **[Comment on issue #820](https://github.com/SovereignWebsite/Issues__Send/issues/820)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-820/)<br>
> Pages: [work/cg-1.send.design/chat-previews/README.md](../chat-previews/README.md) · **work/cg-1.send.design/msp-cards/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/pictures.md](../../cg-2.send.conductor/pictures.md) · [work/cl-2.send.design/README.md](../../cl-2.send.design/README.md)
<!-- /nav -->

Part of #820, after the [simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1019). Checked on 31 December 2026 on [the live MSP page](https://send.sgit.ai/pt/for/msps/) and [the candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/83cbad467298d29db827498c0854987bc7493ce0).

Move the existing file title from home-page.json into every-around.json so that all pages can use one translation. The caption “Um ficheiro para ti” follows the wording already in the Portuguese home page explanation. The accessible description matches it. Only the longer Portuguese SVG headings have a smaller size.

## Check in a website checkout

Set PATCH to the absolute path of cards.patch. With the website dependencies installed, run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/check.py
PART=list node --test --test-name-pattern='file title fits' tests/test_lang.mjs
```

The added test checks the [directory](https://send.sgit.ai/pt/for/) and MSP cards at two widths. Check the name stays as typed in each preset. Confirm the English originals still use “A file for you”.

## Local evidence and limits

Applied the patch and checked reverse application and test syntax. Ran the website translation function against five English page fixtures with the relevant local dictionaries. Five MSP titles, one directory title, the home example and one quote example changed. The examples explicitly marked to stay in English on the film and quote pages remained unchanged. No change to the file format or to the pictures a visitor makes.

Checked two title widths with four bold fonts and rendered three local Inkscape proofs with an invented name. Browser fonts can differ. Full build, browser suite and independent Portuguese reading remain for integration.
