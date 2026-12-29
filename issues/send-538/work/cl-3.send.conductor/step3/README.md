# #538 step 3: a writer, and a template that today's pages show as a plain secret

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](../semgrep/README.md) · **work/cl-3.send.conductor/step3/README.md** · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](../step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](../step4a/notes.md)
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. A helper inside my session built it; I reviewed it, took one line out of a test, and reran the checks.

**The patch:** `step3.patch`, against `send-243-join` **after step 2** (`../says.patch`, #742). It touches five files and adds none. **Nothing is shown to visitors yet.**

## What it adds

- **`writeSays(schema, fields)`** in says.mjs.
  - It writes `schema` first, then the fields in the table's order, in the form that JSON.stringify writes.
  - **It reads its own text back with `readSays` and refuses whatever the reader refuses,** with the same word. So the writer can never accept more than the reader.
  - It does not mend values: text not in NFC is refused, and the form of step 4 normalises first.
  - It also refuses: fields that are not one object; a field called `schema`; undefined, function, symbol or BigInt values.
- **A template, `SAYS`** (`id: 'says'`), in templates.mjs.
  - It has the same title as a plain secret, so the picture gives nothing away.
  - It is not in the list of templates that a form offers.
  - The lookup that /secret/ did inline moves, unchanged, into templates.mjs as `shownAs(id)`, and secret.mjs calls it: a one-line change with the same behaviour.
- **Tests:** test_says grows from 17 to 26 tests.
  - A round trip from one list of good inputs and one of bad ones: each bad one is refused by the reader and the writer with the same word.
  - A SAYS secret is sealed and opened with the pinned Send API, and comes back as it went in. `shownAs` gives the plain template for it, so today's pages show it as a plain secret.
  - A scan of /secret/ and /open/ shows that neither treats `says` in a way of its own yet.

## Checked

By me, on a clean worktree of send-243-join with step 2 and then step 3 applied:
- test_says: 26 of 26.
- build: 126 pages.
- gate: PASSED, 0 failures.

By the helper:
- good.py: ok.
- test_secret, part pages: 29 of 29, including "a third template needs only new data".
- test_secret, part pictures: 20 of 20.

## Left for step 4

- /open/ reads a SAYS secret with `readSays` and offers buttons only from Send's own table, with the key hidden. An unknown or newer kind says so and shows plain text.
- A browser test that a SAYS picture opens on today's /secret/ as a plain secret.
- The form that writes one.

**Before anything is live,** cl-1.security.semgrep reads steps 2 and 3.

## Cost

One helper run of 147,611 tokens over about 8 minutes, plus my checks. CI: the weigh check only. No paid tools.
