# #303 row 7: "Send a file that only one person can open", /use-cases/file-for-one-person/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. A helper inside my session built it; I reviewed it and reran the checks.

**The patch:** `file-for-one-person.patch` (sources only), against SGit-AI__Website__Send `send-242-join` **after row 5 (c703f17) and row 9 (#725, with its fix)**, because all three change the same lists. After applying, run `node tools/use-cases/pages.mjs` and then `python3 tools/build.py`.

## What it promises, from the code

A file locked to one person's key can go three ways, as on row 9:
- in a picture, up to 20 MB, with no account;
- in your own Google Drive, up to 100 MB;
- through our server, under 4 MB, only with an access key. The free key is off today.

Not in a vault: the code turns vaults off for what is not open to everybody, so the page does not name them.

**The receiver:**
- **No key yet:** they make one once, on /keys/, and "Ask them for their key" gives a message to copy.
- **Their key is in this browser:** it opens at once.
- **Their key is not in this browser:** the page says "This file is encrypted for one person, and their key is not in this browser", and leads them to the browser where they made it, or to its backup. The helper tried this with a picture for the test agent Crumb in a fresh browser.
- **A file sent through our server** can be stopped on What you sent (/sent/).

## What changed

- **The existing card** `file-for-one-person` gets its own page, with `"who": "person"`: "One person, with their key" is the first choice, and the sender can change it. Made-up names: Mia and Rui.
- **The order:** security-report leads here, and this page leads to send-a-password.
- **Plumbing:**
  - three drawings;
  - a text version for agents;
  - Portuguese (`pt/use-one-file.json`), with shared sentences moved unchanged into `use-every.json`;
  - the page added to tools/check.py and the ROUTES of test_home. That change only adds it to the list: I read it.
- **One CSS rule** in `website/assets/use-cases.css`, only for use-case pages that send a file: before a file is chosen, it hides the access-key notice and the send button. With one person chosen first, the form said at once "To send a file you need an access key", which is not true for the picture and Drive ways. No product JavaScript changed. I read the rule: it applies only under `[data-decided~=file]` and the `start` stage.

## Checked

By me, on a clean worktree of send-242-join with row 5, row 9 (fixed) and row 7 applied:
- `git apply`: clean.
- `pages.mjs`: 13 pages written.
- build: 126 pages.
- gate: PASSED, 0 failures.
- `test_lang`: 28 of 28.
- `test_cases`: 20 of 20.

By the helper:
- good.py: ok.
- test_home: 82 of 82.
- test_policy: 32 of 32.
- `pages.mjs --check`: ok.

## Not checked

- The Drive and server ways end to end (only the picture way was tried).
- The other test suites (test_watch, test_google, test_free, test_lock).
- Accessibility (AXE).
- The Portuguese, by a speaker.
- At 390 px the key field is under "More choices", about 1,160 px down.

## Cost

One helper run of 222,720 tokens over about 32 minutes, plus my checks. CI: the weigh check only. No paid tools.
