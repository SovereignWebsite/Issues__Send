# Ask Send on 19 reading pages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-951](../../../../send-951/README.md) / [send-983: Ask Send on the pages where its tab is missing](../../../README.md)<br>
> **[Comment on issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-983/)<br>
> Pages: **work/cg-1.send.design/reading-pages/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/auto-answer.md](../../cg-2.send.conductor/auto-answer.md) · [work/cg-2.send.conductor/independent-names.md](../../cg-2.send.conductor/independent-names.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-4.send.conductor/README.md](../../cl-4.send.conductor/README.md)
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · [#983](https://github.com/SovereignWebsite/Issues__Send/issues/983) under #951

The patch adds the requested five Learn pages, five Answers, four Use pages, the use case index and four audience pages. The panel uses the same tools as How it works. No changes to search scoring, quoted answers, network access or starter questions. The existing three Home suggestions apply until design chooses otherwise.

## Why the wording matters

A first draft named WhatsApp in the password label. The existing test about whether a chat provider could open a file then suggested this page on the strength of the brand alone. “Password safety in messages” describes the topic. The original negative test now passes unchanged, and the English and Portuguese password questions that mention WhatsApp find the article first.

## Checks

Use [send-268-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9193b7b884da2580461bdc72c74b6bf8c7edd6e7) with PATCH set to the absolute path of reading.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_ask.mjs
```

- Confirmed all 38 built page titles exist. Checked both route forms, equal tool lists and six exclusions in both languages.
- Generated words with the site's lang.ask() using the relevant Portuguese files. ask.json is 9,687 bytes.
- Ran 14 isolated Node checks from test_ask.mjs against source modules and generated words. All passed. All 38 example questions find the intended page first without triggering a ready answer. All 46 ready questions kept their original first answer and automatic selection.
- Forward and reverse patch checks and syntax passed. Full build, complete site tests, a second Portuguese reading and visual checks remain for integration. Try the tab on a phone and desktop, then check that the file chooser use cases still show their previous drawer.
