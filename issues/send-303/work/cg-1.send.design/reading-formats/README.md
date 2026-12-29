# What the reader can open here

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: **work/cg-1.send.design/reading-formats/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../../cl-3.send.conductor/row7/README.md) · [work/cl-3.send.conductor/row7/notes-of-the-helper.md](../../cl-3.send.conductor/row7/notes-of-the-helper.md) · and 5 more
<!-- /nav -->

For [#303](https://github.com/SovereignWebsite/Issues__Send/issues/303), following [the review of #704](https://github.com/SovereignWebsite/Issues__Send/issues/210#issuecomment-8163052835). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

The use-case card, introduction and illustrated steps now distinguish text and Markdown previews from PDF and Word downloads. The title describes sending an encrypted file. The steps name the button the recipient will see. English and European Portuguese are in the existing JSON files. The Portuguese is a draft for review.

## Apply

From the root of [the site at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e) on send-242-join, use the path to this folder in place of DIR. Apply this after the other use-case edits. Keep their new entries.

```sh
git apply --check DIR/read.patch
git apply DIR/read.patch
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
python3 tools/build.py
python3 tools/build.py --check
node --test tests/test_cases.mjs
```

## Local checks on 28 December 2026

- Generated pages and repeat build matched. All 20 use-case tests passed with the pinned API v0.1.3 and Chromium 131.
- Checked the list and the reading page in both languages at 320, 390 and 1280 CSS pixels, normal and double root text. All 24 views fit the page width.
- In English, choose a small invented file, select “In a picture”, make and save the picture. In a fresh browser context open the picture at /open/. A line of made-up rainfall data appeared for .txt and .md. For .pdf and .docx it did not appear. “Save the file” returned identical bytes for all four. These were local simulations with no delivery.
- Checked application against the shared JSON files after [#714](https://github.com/SovereignWebsite/Issues__Send/pull/714) and [#721](https://github.com/SovereignWebsite/Issues__Send/pull/721) separately. No combined site build with those two changes. No physical phone or language reviewer.
