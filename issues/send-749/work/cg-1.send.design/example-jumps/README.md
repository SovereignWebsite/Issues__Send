# Reach the password examples from the first screen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: **work/cg-1.send.design/example-jumps/README.md** · [work/cg-1.send.design/picture-help/README.md](../picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#749](https://github.com/SovereignWebsite/Issues__Send/issues/749) · [#796, finding 3](https://github.com/SovereignWebsite/Issues__Send/pull/796)

The Examples page now offers three links after the opening line. Pick files, passwords and messages, or examples that stay closed. Each link takes you directly to an existing heading. They work without JavaScript.

After a file opens, the panel keeps the existing “Send them something back” button. The smaller link to the same place is hidden only while that button is present and its container is shown. Other views keep their fallback. No scripts, example files or destinations change.

## What changed on a phone

Local Chromium at 390 × 844, with JavaScript off. Positions are CSS pixels from the top of the page, rounded. The new links avoid scrolling past nine files. They add some height to the page.

| Language | Original password heading | New password link | Heading after the change |
| --- | ---: | ---: | ---: |
| English | 4,568 | 297 | 4,670 |
| Portuguese | 4,667 | 257 | 4,769 |

## Try the patch

Use the [site at 8850221ba](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/8850221ba42d54236320169dd04f6a0b8946d2da) with the site's browser test setup and API v0.1.3. Set PATCH_DIR to this folder's absolute path. From the site root run

~~~sh
git apply --check "$PATCH_DIR/examples.patch"
git apply "$PATCH_DIR/examples.patch"
python3 tools/build.py
node --test --test-concurrency=1 tests/test_examples.mjs tests/test_next.mjs
python3 tools/check.py
~~~

Before the patch the two language checks found no shortcuts. The notes example had two visible links to /send/. All three checks passed after the change. The two phone checks click all three links and check the headings are clear of the header at 320 × 640. With scripts off the page fitted 320, 390, 768 and 1366 pixels in both languages.

The browser tests use an in-memory service with made-up data. No live delivery or physical phone was tested. Please check the Portuguese wording with a reader.
