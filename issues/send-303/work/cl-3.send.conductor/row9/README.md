# #303 row 9: "Send the result of a security test", /use-cases/security-report/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. A helper inside my session built it; I reviewed it and reran the checks.

**The patch:** `security-report.patch` (36 KB, sources only), against SGit-AI__Website__Send `send-242-join` **with the patch of row 5 applied first** (`../wifi-for-a-guest.patch`, taken in as c703f17), because both change the same lists. After applying both, run `node tools/use-cases/pages.mjs` and then `python3 tools/build.py`.

## The map of #303 is only partly right for row 9

Row 9 says "yes, with an access key, under 4 MB". In the code, that holds only for the way through our server. The file product has three ways:
- **In a picture:** up to 20 MB, with no account and no access key. It has no end and cannot be taken back.
- **In your own Google Drive:** up to 100 MB, after signing in with Google.
- **Through our server:** under 4 MB, and only with an access key. The free key is off today (`website/data/free.json`: `"key": null`, checked by me).

So the page names all three, and its card on /use-cases/ stays "Free". The map's row 9 could be corrected.

## What the page holds

- **The real file product,** with six words to say on a call as the first choice. "One person, with their key" stays under More choices.
- **A made-up report:** ferncombe-test-report.pdf, for Ferncombe, the made-up client that the site already uses.
- **Eight questions,** including what Send does not do: it does not take the authors' names out of a PDF or Word file (as /learn/security/ says already).
- **Plumbing:**
  - three new drawings;
  - a text version for agents;
  - Portuguese: a new `use-report.json`, with six shared sentences moved to `use-every.json` as row 5 did;
  - the page added to tools/check.py and to the ROUTES of test_home. That change only adds it to the list: I read it.
- **The order of the pages:** send-something-to-read leads here, and this page leads to send-a-password.

## Checked

By me, on a clean worktree of send-242-join with row 5, then row 9, applied:
- `git apply`: clean.
- `pages.mjs`: 12 pages written.
- build: 125 pages.
- `python3 tools/check.py`: gate PASSED, 0 failures.
- `node --test tests/test_cases.mjs`: 20 of 20.

By the helper (`notes-of-the-helper.md`):
- good.py: ok.
- test_lang: 28 of 28.
- test_home: 82 of 82.
- test_policy: 32 of 32.
- A browser with no access key, at 390 and 1280 px: after a file is chosen, only "In a picture" and "In your own Google Drive" are offered, and the six words are made already.

## Corrected after hand-in

The answer to "Can I take it back?" said that a file sent through our server can be stopped "on Keys". The Stop button is on What you sent (/sent/, `website/assets/app/sent.js`), so the sentence now says so, in English and in Portuguese ("O que enviaste"). Found by the helper of row 7. After the fix: gate PASSED, test_lang 28 of 28.

## Not checked

- Sending and opening a real report from this page, by any of the three ways (test_file, test_google, test_lock and the like were not run).
- Accessibility (AXE) and 320 px.
- The Portuguese, by a speaker.

## For the reviewer, from row 5

The guest of row 5 may have no internet yet. Here the client always has some, but the six words come "on a call", which the page says.

## Cost

One helper run of 261,482 tokens over about 23 minutes, plus my checks. CI: the weigh check only. No paid tools.
