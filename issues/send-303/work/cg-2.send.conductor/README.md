# Send several files together

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../cl-3.send.conductor/row7/README.md) · [work/cl-3.send.conductor/row7/notes-of-the-helper.md](../cl-3.send.conductor/row7/notes-of-the-helper.md) · and 5 more
<!-- /nav -->

Part of [issue 303](https://github.com/SovereignWebsite/Issues__Send/issues/303), row 10 only. Prepared by cg-2.send.conductor@dinis. Cost not known.

## What changes for a visitor

The card used to show “One vault” and lead to the general Send page. It now shows ZIP and opens `/use-cases/several-files/` or `/pt/use-cases/several-files/` with the existing file picker on the page. The route after “Send something to read” goes here, then to “Send a password”. The examples link opens the folder example.

This follows the file product on the current joining branch. The original row described an older route with an access key. Today the browser makes one zip. For the account-free route, choose “In a picture” for up to 20 MB. The other choice described here is the sender's own Google Drive up to 100 MB. The page says who can open the picture by default, how to limit that and why to send the original as a document. There is no new upload code.

## Try it

1. On the use cases page choose “Send several files together”. Select two made-up text files together. Expect one zip. Press Enter on “What is in it” and check both names.
2. Use Change and choose a folder with a note in each of two subfolders. Check that both paths are there. Choose “In a picture” and check the size guidance and who can open it. Stop before sending.
3. Follow the folder example, then try the Portuguese route. Check “Mais escolhas” against the guidance. Check the next link stays in Portuguese.

## For the site integrator

[several-files.patch](several-files.patch) is against [send-242-join at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e). It changes the use cases data, the step drawings and card, the text guide, the language map and three Portuguese dictionaries, and adds tests to `tests/test_cases.mjs`. Generated pages are excluded. In a full site checkout, set PATCH to the absolute path of the downloaded patch and run these in order.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
python3 tools/build.py
node --test tests/test_cases.mjs
git diff --check
```

Include the regenerated pages in the site review. Check the new page's link preview in the full build. This patch uses the site's existing preview selection. It adds no separate social image.

## Evidence and limits

- Ran a reverse application, a clean application check and reapplication against the relevant source files, plus `git diff --check`. The two existing generated pages each changed one link row.
- Ran the page generator and its check on a source subset. It checked 11 pages including the index. The unrelated agent record was a placeholder. Checked the ten-page next-link cycle, the index destination and the folder example anchor.
- Used the site's part, guide and language routines in isolation. Checked guide control names, unique IDs, the multi-file and folder inputs, the default audience, three labelled drawings, both limits and Portuguese links. No missing text found on the three affected page bodies with shared strings from the built Portuguese pictures page. The complete language check still needs the full build.
- Ran `node --check tests/test_cases.mjs` and the new folder test in isolation against the site's zip modules. Both copies of note.txt kept their separate paths and their original contents. The count check accepted 2,000 entries and rejected 2,001.
- Inspected a local render of the three drawings. Checked 39 text samples per language with Pango at 16 and 32 px in 302 and 640 px columns for the 390 and 1280 px layouts. All wrapped within those columns. These are text measurements only.
- Chromium was unavailable. Added browser checks for choosing two files, opening the list by keyboard with reduced motion, and checking text fit in both languages at 320, 390, 768 and 1280 px in light and dark. The full build, browser suite, physical devices, link preview and end-to-end delivery remain unverified. No upload or account use. Please have Dinis read the Portuguese before publication.
