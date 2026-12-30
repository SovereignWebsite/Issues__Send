# Quote layout on a phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/choose-files/README.md](../choose-files/README.md) · **work/cg-1.send.design/quote-layout/README.md** · [work/cg-1.send.design/reading-formats/README.md](../reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · and 7 more
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #303 and #888

The [earlier check](https://github.com/SovereignWebsite/Issues__Send/pull/920) covers the English warning and allows 44 pixels for the button. This extension uses the existing two-language visit before any files are chosen. It measures the whole button and checks the first line against the quote data and Portuguese dictionary. No translated sentences live in the test.

From the [website candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bd3fb0b4852794da2c9877b21ea0de895edf9864) with the pages built, run these commands with PATCH pointing at quote.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
PART=jobs node --test --test-name-pattern='several files: choose two' tests/test_cases.mjs
```

Check both languages at a width of 390. The existing viewport is 844 pixels tall. The test reserves the first 780 for the whole chooser and checks that the notice ends before the drop area. This measures the page before selection. It cannot detect an unrelated overlay.

I applied and reverse-checked the patch, checked Node syntax and compared the first list item and control order in both built pages. Simulated geometry only. Each language accepted an exact fit and rejected overlap, a missing notice, bottom clipping, right clipping, incorrect wording and a hidden button. Chromium was unavailable locally. Run the browser command above for actual dimensions.
