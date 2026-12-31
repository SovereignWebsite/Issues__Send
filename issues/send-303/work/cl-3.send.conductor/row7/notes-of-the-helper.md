# Row 7: /use-cases/file-for-one-person/ ("Send a file that only one person can open")

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

Built on wt-r9c (send-242-join + "base: row 5 applied" + "base: row 9 applied"). The patch is sources only and applies after both.

## What the code says (what the page promises, and nothing more)

- A file for one person goes all three ways; send.js passes who.read() to each of them (picture-file.js, send-google.js, the transfer):
  - in a picture: up to 20 MB (file-picture.mjs LIMITS.file), no account;
  - in their own Google Drive: up to 100 MB (google.js MAX_BYTES);
  - through our server: under 4 MB, and only with an access key of their own. website/data/free.json has "key": null, so the free key is off and "Through Send" is hidden without a key.
- A vault does not go with one person (send.js: vault.disabled when who is not 'open'). The page does not offer it.
- The receiver makes a key once, on /keys/ (who.js ASK message). "Ask them for their key" is in the form.
- Opening: unlock.js withKey opens at once with the key of this browser, nothing typed. Without it the page says "This file is encrypted for one person, and their key is not in this browser", and offers: open it where they made it, or bring the key back from a backup. Tried in a browser: a picture for Crumb opened in a fresh browser shows exactly that.
- What is shown: file-look.js shows pictures, films and sounds, zips and text; a PDF and the rest only by name, so they save it.
- Stopping a file sent through our server is on /sent/ ("What you sent", sent.js "Stop it for everybody"), so the page says that.

## What changed

- website/data/use-cases.json: the existing card file-for-one-person gets a page (no more href to /send/), with "who": "person" (the first choice is "One person, with their key"; the person can still change it, as on row 9). Entry ["file-in-picture", "who-person"]. New card text without sizes. Next: security-report -> file-for-one-person -> send-a-password. Made-up names: Mia and Rui.
- tools/use-cases/draw.mjs: STEPS['file-for-one-person'] (step 1 is the same drawing as for a secret; 2 a file with a lock and a key; 3 one person opens it, another cannot). SMALL already existed.
- website/data/guides/file-for-one-person.md: the text twin.
- website/assets/use-cases.css: one rule. With who=person the form is not "empty" before a file (send.js), so "To send a file you need an access key" showed before any file was chosen, which is wrong for the picture and Drive ways. On use-case pages with data-decided=file, #token-notice and #go-row are hidden while the form is at stage "start" (#385: the way and its key come with the file). No product JS changed.
- website/lang: new pt/use-one-file.json; pages.json lists the page (and in "whole"); sentences now shared by two pages moved, unchanged, to use-every.json from use-report.json, use-person.json and use-list.json (as row 9 did); the old card text removed from use-list.json.
- Lists: tools/check.py (policy pages) and tests/test_home.mjs (size ROUTES), added the way row 9 added its page. No expectation changed.

## Checks (SEND_API=/home/user/SGit-AI__Website__Send__API), all run after the last edit

- node tools/use-cases/pages.mjs: 13 pages written, exit 0
- python3 tools/build.py: built 126 pages into www/, exit 0
- python3 tools/good.py --self-test: all ok, exit 0
- python3 tools/good.py . --limits tools/limits.json: all ok (same_words_same_place 1 of 2, named_colours 76 of 77), exit 0
- python3 tools/check.py: gate: PASSED (0 failure(s), 36 advisory), exit 0
- node tests/test_lang.mjs: tests 28, pass 28, fail 0, exit 0
- node --test tests/test_cases.mjs: tests 20, pass 20, fail 0, exit 0
- node --test tests/test_home.mjs: tests 82, pass 82, fail 0, exit 0
- node --test tests/test_policy.mjs: tests 32, pass 32, fail 0, exit 0
- python3 tools/lang.py missing pt: 0 without pt; lang.py unused pt: {}
- Patch: applied with git apply in a fresh worktree at HEAD (ec51816b7), then node tools/use-cases/pages.mjs: website/pages/use-cases is identical to mine (diff -r), and pages.mjs --check passes.

## Not checked

- tools/check.sh / the deploy itself, and the other test files (test_watch, test_google, test_free, test_lock and so on).
- The Google Drive and server ways for one person end to end (only the picture way was tried, with the test agent Crumb).
- The Portuguese is mine: a native reader has not read it.
- The first screen at 390 px shows the file box, not the key field (that is under More choices, about 1160 px down). test_cases' "first screen" test does not list this page, and I did not add it.
- Row 9 (security-report) says a file through our server can be stopped "on Keys". In the code, Stop is on /sent/ ("What you sent"). I did not change row 9.
