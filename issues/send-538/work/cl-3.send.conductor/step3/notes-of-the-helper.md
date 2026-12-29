# Issues__Send #538, step 3: carry it, nothing shown to visitors yet

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](../semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](README.md) · **work/cl-3.send.conductor/step3/notes-of-the-helper.md** · [work/cl-3.send.conductor/step4a/README.md](../step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](../step4a/notes.md)
<!-- /nav -->

Base: send-243-join plus the local commit "base: #538 step 2 applied" (9cdcddda0). `step3.patch` is `git diff HEAD -- ':!www'` on top of it: sources only, no new files.

## What changed

- **website/assets/secret/says.mjs**: `writeSays(schema, fields)` and `SaysError`.
  - It writes `schema` first, then the fields in the order of KINDS, as JSON.stringify writes them, then reads the text back with `readSays`. What the reader refuses, the writer refuses, with a `SaysError` whose `why` is the same word of WHY. So the writer can never accept more than the reader.
  - It changes nothing that it is given: a value not in form NFC is refused, not mended. The page that takes a name from a person makes it NFC first (step 4).
  - Its own refusals, before the text is made: fields that are not one object (`not-json`); a field called `schema` (`unknown-field`, as it would otherwise be written once and look right); a value that JSON.stringify would leave out or cannot write, such as undefined, a function, a symbol or a BigInt (`wrong-type`).
  - The object is built with no prototype, so a key such as `__proto__` is a plain key, and the reader refuses it as an unknown field.
  - Only the fields' own keys are taken, once. The error message holds nothing that it was given.
- **website/assets/secret/templates.mjs**:
  - `SAYS = { id: 'says', title: 'A secret for you' }`, frozen, with the same title as a plain secret, so the picture says nothing of the kind. It is not in TEMPLATES, so no form offers it.
  - `shownAs(id)` is the lookup that /secret/ used inline, moved here unchanged, so that a test can call the same code. TEMPLATES stays last in the file, because a test in test_secret.mjs adds a template at its end.
- **website/assets/secret/secret.mjs**: `drawSecret` calls `shownAs(id)` in place of the same expression inline. No change in behaviour.
- **tests/test_says.mjs**: 9 new tests (26 in all):
  - every good example, written and read back, gives the same fields, and written again gives the same text;
  - the order of the table, whatever order the fields come in;
  - one list of bad inputs, each refused by the reader (as text) and by the writer with the same word: unknown field, `__proto__`, constructor, missing, wrong type, too long, bad value, too large, control/direction/invisible characters, not NFC, unknown kind, newer version, a bad schema;
  - what JSON would drop, a field called schema, fields that are not one object;
  - no mending, and nothing of the value in the message;
  - the template SAYS is a valid name, not a choice on the form, has a plain title, and is not read as a pair mark (also with a mark: 9 letters);
  - sealed with the pinned Send API (open, and passphrase) and opened again: the template and the text come back as they went in, and `shownAs` gives the plain template (its label, no steps), also from a pair;
  - a scan of /secret/ (secret.mjs) and /open/ (open.js) for every template name that they treat in a way of their own (it finds signed, file and access-key, and not says): `says` is not one of them. No file under website/assets or website/pages imports SAYS yet.
- **README.md**: one line for `node --test tests/test_says.mjs`.

On /open/ there is no template table: open.js treats only `signed`, `file` and `access-key` in a way of their own, and shows the text of any other template as it came. On /secret/ an unknown name gives the plain template. So a page of today shows a SAYS secret as a plain secret. The proof is at module level, through the same `shownAs` that /secret/ calls, plus the scan of open.js. A browser test of /secret/ with a SAYS picture would be the next level up. It was not needed for this step, and it would go in test_secret.mjs, part pages.

## Checks, each with its result line

- `node --test tests/test_says.mjs`: `# tests 26 # pass 26 # fail 0`
- `python3 tools/build.py`: `built 126 pages into www/`
- `python3 tools/good.py --self-test && python3 tools/good.py . --limits tools/limits.json`: passed; last line `ok   passkey_calls: 0, limit 0` (`no_mocks: 0`, `no_pretend: 0`)
- `python3 tools/check.py`: `gate: PASSED (0 failure(s), 36 advisory)`. The advisories are wording advisories in www/ pages and "README.md does not mention v0.2.43", none in the files changed here.
- The existing test of templates, `tests/test_secret.mjs` (it holds "a third template needs only new data", which rewrites templates.mjs in the browser), with SEND_API=/home/user/SGit-AI__Website__Send__API:
  - `PART=pages`: `# tests 29 # pass 29 # fail 0 # skipped 0`
  - `PART=pictures` (making, sending and opening, through drawSecret): `# tests 20 # pass 20 # fail 0 # skipped 0`

## Left for step 4

- A page that knows SAYS: on /open/ (and /secret/ if wanted) it opens a secret with template `says`, reads it with `readSays`, and draws the vault key from Send's own table: the key hidden, "open the vault here / in a new window". The buttons and their words come from the page; the name is shown with textContent only.
- When `readSays` gives `known: false` for a SAYS secret, the page says that it does not know this kind (or that it is newer), shows the text as plain text, and offers nothing else.
- Where a sender makes one: a form, or a button beside a vault, that calls `writeSays` and seals with `template: SAYS.id`. A name typed by a person is made NFC first, as the writer does not mend.
- Its own title and `opened` words for SAYS when a page knows it, and a browser test for both: a page that knows it, and that today's /secret/ still shows it as a plain secret.
- The /learn/ page with the structure and a made-up example for each kind (step 5), and the read by cl-1.security.semgrep before anything is live.
