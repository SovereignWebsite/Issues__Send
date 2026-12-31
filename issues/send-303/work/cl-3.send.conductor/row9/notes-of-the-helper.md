# Issues__Send #303 row 9: /use-cases/security-report/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

Built on the worktree wt-r9: send-242-join plus the local commit "base: row 5 applied" (dbb63cdcb). The patch applies after that commit. Then `node tools/use-cases/pages.mjs` gives the pages. I checked this in a fresh worktree at dbb63cdcb: `git apply` was clean, and the pages were byte for byte the same as mine.

## What the code says (checked, and the only things the page promises)

- A file can go three ways from the file product (`website/assets/app/send.js` draw(), `website/parts/send.html` #via-box):
  - **In a picture:** up to 20 MB (`20971520`), with no account and no access key (`file-in-picture`, trial). Nothing leaves the browser. It has no end date and cannot be taken back (`picture-file.js`).
  - **In your own Google Drive:** up to 100 MB (`google.js` MAX_BYTES). You sign in with Google (`google-drive-send`, trial).
  - **Through Send (our server):** under 4 MB, and only with an access key (`noKey` in draw(); `send-file` shipped). You choose the end (1, 7 or 30 days, or none) and the downloads (unlimited, 1 or 5). You can stop it on Keys from the browser that sent it (`end-and-stop`, `take-back`). The free access key is off: `website/data/free.json` has `"key": null`.
- **The issue's map says "yes, with an access key, under 4 MB".** That is true only of the server way. The code also sends a file with no key: up to 20 MB in a picture, or up to 100 MB in the sender's own Google Drive. So the page says all three ways, and the card on /use-cases/ stays "Free", as it was. Somebody may want to update row 9 of the map. I did not touch the issue.
- I checked in a browser, without an access key, at 390 and 1280 px: after a made-up report is chosen, only "In a picture" and "In your own Google Drive" are offered. "Through Send" is hidden. The default way is Google Drive. Who can open it starts at the passphrase, with six words. With "In a picture" the button says "Make the picture" and is enabled.

## What I changed (sources only; the patch leaves out www/ and website/pages/use-cases/)

- `website/data/use-cases.json`: the case `security-report` now has a `page`, with the product `file`. `"who": "passphrase"` is new: it makes the client's six words the first choice. "One person, with their key" stays under More choices. `entry` is now `file-in-picture`, `who-passphrase`, `who-person`. Before, `href` pointed to /send/; that is removed. `next` goes to `send-a-password`, and `send-something-to-read` now leads here, so the chain still visits every page. The list text no longer says "up to 100 MB". It names no Google Drive, which the /use-cases/ test forbids.
- The words: the tester picks the report. The example is ferncombe-test-report.pdf, for a made-up client (Ferncombe, already the made-up client in tools/groups/draw.mjs). The client gets a picture and a line, and the six words come on a call. The client saves the picture, opens /open/ and types the words. A PDF is only saved there. A Markdown report is shown as a page. There are 8 questions: who can open it, only my client (one person with their key), how to know the key is theirs (compare the short text, because a key does not say who the person is: PRINCIPLES), what our server gets, taking it back, **what Send does not do** (it does not take the authors' names out of a PDF or Word file, as /learn/security/ says), lost words, and "Can we use it for a real report? You decide", with a pointer to what has been reviewed.
- `tools/use-cases/pages.mjs`: the file product reads `g.who` for `data-who`. The default is still `open`, so the three file pages that exist are unchanged.
- `tools/use-cases/draw.mjs`: `STEPS['security-report']`, three drawings made from the existing `report`, `cells`, `lock`, `key`, `person` and `screen`. `SMALL['security-report']` was already there, and I left it as it was.
- `website/data/guides/security-report.md`: the text version for agents. Each quoted button is on the page, and the build checks this.
- Portuguese: there is a new `website/lang/pt/use-report.json`, and the new list text is in `use-every.json`. Six sentences that this page now shares moved into `use-every.json`, which every use-case page loads: "Up to 20 MB:" and "Up to 100 MB:" (from use-film), "On a call" and "They save the picture" (from use-password), "Send the result of a security test" and "Report" (from use-list). The old list text is removed from use-list. `website/lang/pages.json`: the page is added with the same files as send-something-to-read, plus use-report, and it is in "whole".
- The lists: `tools/check.py` (pages that must have a policy) and `tests/test_home.mjs` (ROUTES of the double-text size test). I did **not** add it to sitekit QUIET, test_obs or test_policy ALL. The other file pages (send-a-film, send-pictures, send-something-to-read) are not in those lists either. A file page talks to the server, so it is not a closed page. test_policy's img-src rule would refuse its `pictures: blob`. I did not add it to the first-screen list of test_cases "looks" either, because the film pages are not there. At 390 x 844 the drop box starts at 714 px, which is inside the first screen.

## Checks (all with SEND_API=/home/user/SGit-AI__Website__Send__API)

| Command | Result line |
|---|---|
| `node tools/use-cases/pages.mjs` | `12 pages written` |
| `python3 tools/build.py` | `built 125 pages into www/` |
| `python3 tools/good.py --self-test && python3 tools/good.py . --limits tools/limits.json` | exit 0, every line `ok` (last: `ok   passkey_calls: 0, limit 0`) |
| `python3 tools/check.py` | `gate: PASSED (0 failure(s), 36 advisory)`. The 36 advisories are the same count as without my change. None names this page. |
| `node tests/test_lang.mjs` | `# tests 28 # pass 28 # fail 0` |
| `node --test tests/test_cases.mjs` | `# tests 20 # pass 20 # fail 0 # skipped 0` |
| `node --test tests/test_home.mjs` | `# tests 82 # pass 82 # fail 0 # skipped 0` |
| `node --test tests/test_policy.mjs` | `# tests 32 # pass 32 # fail 0 # skipped 0` |

No existing expectation was changed. The only test edit adds `/use-cases/security-report/` to the ROUTES list of test_home.

## Screenshots (deviceScaleFactor 1, JPEG, each under 250 KB)

- `security-report-390.jpg` (66 KB) and `security-report-1280.jpg` (117 KB): the first screen.
- The whole page did not fit in 250 KB as one JPEG, even at quality 45. So it is also in slices of 2000 px at quality 70: `security-report-390-part1..4.jpg` (105, 87, 80, 69 KB) and `security-report-1280-part1..3.jpg` (188, 130, 88 KB).
- Made by `/tmp/claude-0/s/520486712221/scratchpad/r9tools/shots.mjs`, which uses tests/browser.mjs. Its facts are in `shots.json`: no faults, no sideways scroll.

## What I did not check

- I did not send or open a real report from this page end to end. That means no picture made and opened on /open/, no Google Drive (real or pretend), and no access-key upload. The product is the same `send.js` part as /send/, and test_file/test_google/test_lock cover it there. I did not run them, nor test_watch, test_obs or test_free.
- I did not run the accessibility check (AXE) or SHOTS of the test suites. I did not look at the Portuguese page in a browser. A native speaker has not read the translations.
- I did not run the page at 320 px. I did not test a first-screen position at 320 x 640.
- I did not run `bash tools/check.sh`. That is the conductor repo's script, not this repository's.
- Nothing was pushed, posted or committed. The worktree has the changes uncommitted, plus `git add -N` for the two new files.
