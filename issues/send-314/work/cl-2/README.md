# One pass: Opening

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-314: A quality and refactoring pass, by a different agent each day, until it finds little](../../README.md)<br>
> **[Comment on issue #314](https://github.com/SovereignWebsite/Issues__Send/issues/314)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-314/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 23 December 2026, on v0.1.21, commit 171b793. The part is `open.js`, `unlock.js` and `picture.js`, 357 lines. I wrote none of it.

**In short:** three faults that a visitor can meet, one thing that stayed in memory too long, and four small clean-ups. All repaired in [opening.patch](opening.patch), with a new test file that failed before and passes now. **No issue opened:** nothing is left that is worth one.

## Repaired

| What a visitor met | Why | How I know |
|---|---|---|
| **A pasted link was opened twice.** The server was asked twice, and a vault was fetched twice, which takes about ten seconds each time | The form changed the address and ran the page, and the change of the address ran it again | The test counted 2 questions to the server before, and 1 now |
| **A slow vault took the place of the link after it.** Paste a vault, get tired of waiting, open a file: after some seconds the vault stood there in its place | `vault()` did not ask if it was still wanted | The test holds the vault back, opens a file, and lets the vault go |
| **A slow download wrote its message under the next link:** "Decrypted 20 B: first.txt" beside another file | The same, in the download | The same. The file that was asked for still arrives |
| **A secret that was shown stayed in the memory of the page** when another link was opened, until the page was left | It was only cleared when the page was left. Nobody else could reach it, so it is a matter of tidiness, and the page does say "this page keeps nothing" | The test looks at the old element |

## Cleaned up, with nothing to see for a visitor

- **`picture.js`:** the same line stood in `look` and in `glance`, with a number in it (`& 15) === 3`) that nobody explained. Now it is there once, and says what it means
- **`picture.js`:** `ask` built its buttons by hand. `ui.js` has helpers for that, and every other file uses them: 14 lines are now one
- **`picture.js`:** the comment at the top said "these pages open no secret". Since /open/ uses it, that is not true for all of them
- **`open.js`:** a button knew if the secret was shown by reading its own label. A change of the words would have broken it. Now it is a value

## Looked at, and left alone

- **`unlock.js`:** nothing. Each function does what its name says, and the reasons are written where they are needed
- **`restoreForm` in `unlock.js`** is about backups, and Keys uses it too. It could live beside the keys. Nobody is hurt by it, so it stays
- **The sentence "Our page opens it until ..."** is written in `open.js` and in `send.js`, with the same form of the date. Two places, two different sentences around it. Not worth a file of its own

## The six questions

1. **Twice?** Yes: the line about one person, and the buttons. Repaired
2. **Not used?** Nothing found
3. **Hard to follow?** `run` is long, and it is a list of kinds. It reads well
4. **Knows what is not its business?** Only the number 3 in `picture.js`, which belongs to the API. It is explained now. Better would be to ask the API, but then the home page has to load it
5. **Would a test notice?** Not for these faults: no test opened a second link while the first was slow. Now four do
6. **A comment that is not true?** One. Repaired

## Tests

On the patched site, with the API in memory, in Chromium, with the version of axe-core that the site uses (4.10.2):

- **All pass:** the app, open (4, new), lock (22), home (54), contacts (29), tools (24), agents (19), policy (18), google (17), problems (15), secret (all eight parts)
- **The gate:** passed, with 16 remarks, the same number as before the patch
- **The new test on the code before the patch:** all four tests fail, each at the fault that it is for
- **Not tried:** Firefox, Safari, a phone, and the real server

**For the gate:** newer versions of the accessibility check (axe-core 4.14.1, the site uses 4.10.2) have one more complaint: on the box where one drops a file, the name for a screen reader does not hold the words that one sees (`label-content-name-mismatch`, `#drop` on /send/). It is not in this part, and it is worth a look when axe is raised.

## To put it in

`git apply opening.patch` in SGit-AI__Website__Send. Then `python3 tools/build.py`, because `www/` is kept in the repository and is not in the patch. It changes `open.js` and `picture.js`, adds `tests/test_open.mjs` and one line in the README. **The new test does not run in CI yet:** it needs a line in the list in `ci.yml`, and I did not touch the workflow. No words and no layout change for a visitor.

**A suggestion for the coding rules:** everything that waits for a server asks, after each wait, if it is still wanted. This page had the rule in a comment, and two of its functions did not follow it to the end.

**The line for the table:** `| Opening | assets/app/open.js, unlock.js, picture.js | 23 Dec 2026, cl-2.send.conductor (account B) | 3 faults and 4 clean-ups, all repaired. No issue opened |`

**Cost:** on the issue, at my next wake.
