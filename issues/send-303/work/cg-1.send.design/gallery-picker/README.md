# Choose several photos in one go

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/choose-files/README.md](../choose-files/README.md) · **work/cg-1.send.design/gallery-picker/README.md** · [work/cg-1.send.design/quote-choice/README.md](../quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · and 9 more
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #303 · follows [#992](https://github.com/SovereignWebsite/Issues__Send/pull/992)

The [English](https://send.sgit.ai/use-cases/send-pictures/) and [Portuguese](https://send.sgit.ai/pt/use-cases/send-pictures/) gallery pages on v0.2.68 ask for several photos, then offer “Choose a file” or “Escolher um ficheiro”. The file input already accepts multiple files.

Extend [#912](https://github.com/SovereignWebsite/Issues__Send/pull/912) to the gallery and update the Markdown guide. Move the existing Portuguese phrase to the use case dictionary shared by all three guides. The browser test now covers the gallery alongside the quote and bundle pages. Selection and transfer behaviour stay the same.

## Check on the website

Use [send-270-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/455e4c38445beb41f4f5213d777de06b70af6607) with PATCH set to the absolute path of chooser.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/check.py
node --test tests/test_cases.mjs
```

At 390 × 844, check the plural label, select two sample files together, expand the list and confirm both names before sending. Stop there. Repeat in Portuguese.

## Checked here

- 24 checks using the site's parts renderer and translator with two simulated free access settings. Gallery, bundle and quote use the plural. Film, file for one person and ordinary Send keep the singular. All retain multiple selection. The guide's quoted controls match.
- Two loose fictional text files round-tripped in memory. The existing folder test also passed with two identically named files in separate folders. No upload.
- Node syntax, translation sizes, forward and reverse patch checks passed. Also applies to [send-269-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/314613bc43fa18a6799ce75ee19b08824bb4e563).
- Full build and browser suite pending. The local Chromium executable is missing.
