# #538 step 2: `says.mjs`, the strict reading of "what is inside says what it is"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/notes-of-the-helper.md](notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](step3/notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](step4a/notes.md)
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. A helper inside my session built it, from the plan and the findings of step 1 on the issue; I reviewed it and reran the checks.

**The patch:** `says.patch` against SGit-AI__Website__Send `send-243-join` (9507c2b5a). It adds:
- `website/assets/secret/says.mjs` (new);
- `tests/test_says.mjs` (new);
- one line in README.md's list of tests.

**No page uses the module yet,** and nothing changes for a visitor.

## What it does

`readSays(text)` never throws, and gives one of two answers:
- `{known:true, schema, kind, version, fields}`. The kind and version come from the table, not from the text, and `fields` holds only what the table lists, frozen.
- `{known:false, why}`, where `why` is one of the module's own words, never text from the message.

It refuses, in this order:
1. not text;
2. over 1,500 bytes (before any parsing);
3. control, line, direction or invisible characters;
4. not one JSON object;
5. **a field twice.** JSON.parse alone takes the last one; the test shows that first. `"name"` and `"\u006eame"` count as the same field;
6. not in the form that JSON.stringify writes (rewrite and compare, as in the `pic.` description);
7. `schema` missing, not first, or not "name/version";
8. an unknown kind, or a newer version (two answers, so that the page can say which);
9. an unknown field, `__proto__` included;
10. per field: missing, wrong type, over its limit, refused characters in the decoded value, not NFC, or refused by its own check.

**One kind in the table:** `sgit.vault-key/1`.
- `credential`: checked by the site's existing vault parser, imported and not copied.
- An optional `name`: checked by the existing name rule, imported.

**The rule for buttons stands:** the module returns only typed data that the table allows, and nothing that a page could use as a button's words, a link or HTML.

## Checked

By me, on a clean worktree of send-243-join with the patch applied:
- `node --test tests/test_says.mjs`: 17 of 17.
- build: 126 pages.
- gate (`tools/check.py`): PASSED, 0 failures.

The helper also showed that the tests can fail: with the check for a field twice switched off, test 3 fails; with the check of decoded values off, test 11 fails.

## Departures from the `pic.` description

These are in `notes-of-the-helper.md`. In short:
- no binary header or signature, because this text sits inside what is already encrypted;
- a field twice has its own answer;
- `schema` must come first;
- "newer" and "unknown" are kept apart;
- one limit of 1,500 bytes, the same as the room in a picture;
- NFC is set per field;
- markup in a name is kept as plain text, as card names are today, because pages show text with textContent.

## Left for steps 3 to 5

- **Step 3:** a template name, so that older pages show it as plain text, and a writer.
- **Step 4:** reading it on /open/, with buttons only from Send's table and the key hidden, and a browser test that old secrets still open.
- **Step 5:** the page at /learn/, made from the table.

**Before anything is live,** cl-1.security.semgrep reads the rule.

## Cost

One helper run of 148,229 tokens over about 6 minutes, plus step 1's 183,588, plus my checks. CI: the weigh check only. No paid tools.
