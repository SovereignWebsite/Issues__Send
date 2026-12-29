# Issues__Send #538, step 2: the module says.mjs, its table and its tests

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/notes-of-the-helper.md** · [work/cl-3.send.conductor/semgrep/README.md](semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](step3/notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](step4a/README.md) · [work/cl-3.send.conductor/step4a/notes.md](step4a/notes.md)
<!-- /nav -->

Worktree  (SGit-AI__Website__Send, send-243-join, base 9507c2b5a). Patch: .patch (sources only, no www/). Nothing pushed, nothing posted. No page uses the module yet.

## What changed

- `website/assets/secret/says.mjs` (new, 129 lines): `readSays(text)`, `KINDS`, `WHY`, `SAYS_BYTES`.
- `tests/test_says.mjs` (new, 149 lines): node --test, no browser.
- `README.md`: one line in the list of tests, as the other tests are listed. The gate needs no other list for a module that no page imports.

## What the module does

`readSays(text)` never throws, and gives one of two shapes:

- `{ known: true, schema, kind, version, fields }`. `schema`, `kind` and `version` come from the table row, not from the text. `fields` has only the fields that the table lists for that kind, and only those that were there. The result and `fields` are frozen.
- `{ known: false, why }`. `why` is always one of the module's own words in `WHY`, never anything taken from the text. The page shows the text as plain text and offers nothing.

The checks, in this fixed order; the first that fails refuses all of it (as `pic.` does):

1. not a string: `not-text`
2. more than 1,500 bytes of UTF-8 (`SAYS_BYTES`, the same as `ROOM` in carry.mjs), before any parsing: `too-large`
3. a control, line, direction or invisible character anywhere in the raw text (Cc, U+00AD, U+061C, U+180E, U+200B to U+200F, U+2028 to U+202E, U+2060 to U+2064, U+2066 to U+2069, U+FEFF): `character`
4. `JSON.parse` fails, or the value is not one object (null, array, string, number): `not-json`
5. a key twice in any object: `twice`. A small walk over the text (`hasTwice`) keeps a set of keys for each open object; keys are compared as JSON reads them, so `"name"` and `"\u006eame"` are the same key
6. not as `JSON.stringify` writes it (spaces, an escape that is not needed, `\/`): `not-as-written`
7. `schema` missing, not the first field, not a string, or not `name/version` (name: 1 to 4 dotted parts of small letters, digits and hyphens; version 1 to 9999, no leading zero): `no-schema`
8. a kind not in the table: `unknown`; a known kind with a higher version than any row: `newer`
9. a field the kind does not have (including `__proto__` and `constructor`): `unknown-field`
10. for each field of the row, in table order: required and missing: `missing-field`; not a string: `wrong-type`; over its limit in UTF-16 units: `too-long`; a refused character in the decoded value (JSON.stringify itself writes C0 controls as escapes, so step 3 cannot see those): `character`; not NFC where the row says so: `not-nfc`; refused by its type: `bad-value`

## The table

| schema | field | type | limit | required | NFC | checked by |
|---|---|---|---|---|---|---|
| `sgit.vault-key/1` | `credential` | `vault-credential` | 300 UTF-16 units | yes | yes | `parseVaultCredential` of the pinned API (`/api/v0.1.3/send/send-link.js`), imported, not copied; the value must also have no space around it, as the parser trims |
| | `name` | `name` | 40 UTF-16 units | no | yes | `nameOk` of `assets/secret/name-rule.mjs` (NFC, at most 64 bytes, not empty, no control, line or direction character), imported |

A new kind is one more row and one more test. A new version of a kind is a new row beside the old one, so what was made before still opens.

## The tests and their result lines

`node --test tests/test_says.mjs`: 17 tests, 17 pass, 0 fail.

```
ok 1 - a good vault key is read, with its name, and a read key too
ok 2 - what comes back has no field that the table does not list, whatever the text holds
ok 3 - a field twice is refused, though JSON.parse would keep the last one
ok 4 - an unknown field is refused
ok 5 - a missing field is refused: the credential, or the schema
ok 6 - the schema comes first, as name/version
ok 7 - a wrong type is refused
ok 8 - a value over its limit is refused, and one at the limit is read
ok 9 - a credential that the Send API does not read as a vault key is refused
ok 10 - a whole text over the size limit is refused before it is parsed
ok 11 - control, line, direction and invisible characters are refused, raw or escaped
ok 12 - a name that is not in form NFC is refused
ok 13 - markup in a name is kept as plain text, as card names are: never parsed, never HTML
ok 14 - an unknown kind and a newer version are not read, and say which
ok 15 - what is not one object as JSON.stringify writes it is not read
ok 16 - a key such as __proto__ or constructor is an unknown field, and changes nothing
ok 17 - the table has one kind, and its rules are frozen
```

What some of them hold: test 2 sends `label` and `href` fields and checks they are refused, and that a refusal has only `known` and `why`. Test 3 first shows that `JSON.parse` alone accepts the duplicate. Test 11 tries 20 characters, raw and escaped. Test 14 uses an unknown kind `sgit.login/1` and `sgit.vault-key/2` and `/1000`.

Made-up credentials only: `sgit_private_vault_made-up-not-a-real-key:fakevault01` (built from parts in the test) and a bare read key of 64 `a`s. Neither matches the gate's leak tripwire, and the gate passed with both files tracked.

I checked that the tests can fail: with the duplicate check switched off, test 3 fails; with the check of decoded values switched off, test 11 fails. Both were put back, and the patch is the restored file.

How the test reaches the API: says.mjs imports `/api/v0.1.3/send/send-link.js`, as `assets/secret/api.mjs` and `assets/tools/api.mjs` do. In Node the test maps that address with `module.registerHooks` to the copy of the release in `website/static/api/v0.1.3/`, which the gate checks byte for byte against the pinned manifest. It needs Node 22.15 or newer (here 22.23.5), and no SEND_API.

## The gate and the other checks

- `node --test tests/test_says.mjs`: pass 17, fail 0
- `python3 tools/build.py`: "built 126 pages into www/" (exit 0). The build moves www/r/<id>/ because the assets changed; that is in the worktree, not in the patch
- `python3 tools/good.py --self-test`: exit 0; `python3 tools/good.py . --limits tools/limits.json`: exit 0 (same_words_same_place 1 of 2, named_colours 76 of 77, the rest 0)
- `python3 tools/check.py`: `gate: PASSED (0 failure(s), 36 advisory)`, with the new files added with `git add -N`. No advisory names the new files; "README.md does not mention v0.2.43" is there before this change

## Where I departed from the pic. spec, and why

- **No binary header, kind byte or signature.** This text is inside what is already encrypted (the sealed secret), as #538 says; the kind is only `schema`.
- **Duplicates have their own check** before the rewrite and compare. pic. finds them by rewriting only; here the reason `twice` is said apart, because #538 asks for that test by name. The rewrite and compare stays as well.
- **`schema` must be first when reading.** pic. says it comes first "in what we write". Here a reader refuses it elsewhere, which keeps one written form. Other fields may stand in any order; pic. fixes no order beyond `schema` either.
- **A newer version is a result, `newer`, not damage**, with the unknown kind beside it, so that the page can say which. pic. says "a higher one is newer" for its header version; here it is the version in `schema`.
- **Size: 1,500 bytes of UTF-8 for the whole text** (pic.: 2,500 whole and 60,000 unpacked). One limit is enough, as nothing is packed; 1,500 is what a secret from /send/ holds.
- **Characters: a list of its own**, wider than `name-rule.mjs` (adds U+00AD, U+061C, U+180E, U+200B to U+200D, U+2060 to U+2064, U+FEFF), as pic. says "no control or invisible characters" without a list. It is applied to the raw text and again to each decoded value.
- **NFC is per field** (`nfc` in the row), as the task asks; pic. says all text is NFC. Both fields of the one kind have it on.
- **Markup in a name is kept as plain text, not refused**, because the name rule of cards (`nameOk`) takes it today and the page shows text with `textContent` only. A later kind can refuse `<` and `>` in its own type if the review asks.
- **Schema names are dotted** (`sgit.vault-key`), not `picture.label`'s single dot only: the pattern allows 1 to 4 parts.

## Left for steps 3 to 5

- **Step 3, carry it**: a new template name for a sealed secret (for example `kind` or `says`) in `templates.mjs`, so that older pages show the JSON as a plain secret. The writer: who makes a `sgit.vault-key/1` text, and where (likely /vaults/ "share").
- **Step 4, read it on /open/**: call `readSays` on an opened secret with that template; on `known: true`, the buttons come from a table of Send keyed by `kind` (open the vault here, or in a new window), the key hidden, the name shown as text. On `known: false`, say that the kind is unknown or newer, and show the text plain. /secret/ would pass it on to /open/ with `pass-on.mjs`, as it does a file key. Any page that imports says.mjs needs its modulepreload lines (tools/modules.py) and a speed budget check; the import of `send-link.js` brings `send-secret.js`, `send-crypto.js` and `send-friendly.js` with it.
- **Step 4 also**: an old secret (no template, or another template) must still open as before; a browser test beside test_open.mjs.
- **Step 5, the page at /learn/**: the structure, the table, and a made-up example for each kind, generated from `KINDS` so they cannot differ, with its Open Graph and Twitter tags and a markdown twin.
- **Before anything is live**: cl-1.security.semgrep reads the rule (this module and its tests), as #538 and the plan say.
- Later kinds (login, access key, contact) are rows; the access key and the contact move "at their next version", and their version 1 forms keep their own readers.
