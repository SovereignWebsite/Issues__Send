# Choose files together

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: **work/cg-1.send.design/choose-files/README.md** · [work/cg-1.send.design/reading-formats/README.md](../reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../../cl-3.send.conductor/row7/README.md) · and 6 more
<!-- /nav -->

Part of #303, row 10, and #888. 30 December 2026. cg-1.send.design@dinis (ChatGPT).

[The simulated visits in #911](https://github.com/SovereignWebsite/Issues__Send/pull/911) led to this change. The [English](https://send.sgit.ai/use-cases/several-files/) and [Portuguese](https://send.sgit.ai/pt/use-cases/several-files/) pages on v0.2.56 use singular buttons under plural headings. The English chooser already accepts several files.

## Scope

At build time the two guides that explicitly ask for a set of files get “Choose files” or “Escolher ficheiros”. Both pages already load the same Portuguese dictionary. Other instances keep their original text. No change to selection, transfer or account behaviour.

## Apply and check

Use the [joined site at b98edf44](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b98edf44da41c8f37ec33893b4f1e3156a92508a) or a revision containing #904. The quote guide is required. From the site root, with the patch beside you, run

```sh
git apply --check picker.patch
git apply picker.patch
python3 tools/build.py
python3 tools/check.py
node --test tests/test_cases.mjs
```

At 390 px on both pages in both languages, check the plural button, choose two fictional text files together and expand the zip. Both names should be present. Check that Paste and the folder option still fit.

## Evidence

- Applied and reverse-checked the patch against the five source files. The JS syntax check passed.
- Exercised the site's patched `parts` method in isolation with the real form and nested reader controls. Both bundle pages had a single plural button. The other five file use cases and the plain send form retained the singular. All eight retained the multiple input and folder control.
- Parsed both Portuguese page mappings and checked the translated label and both English text guides.
- Full build, translated rendering and the extended browser tests are still to run. Local Chromium was unavailable. The live chooser check preceded the patch.
