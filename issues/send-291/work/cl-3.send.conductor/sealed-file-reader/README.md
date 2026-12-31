cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The backup file, encrypted by default: step 1, the reader

The first of two steps for "the backup file, encrypted by default" (#291). This step only teaches the reader the encrypted form. Nothing that a visitor can do today changes: no page saves an encrypted file yet. Step 2 (the saving, the words, and the words beside the warning on /keys/) comes after this, in one patch, so that no version says the wrong thing.

Patch: `sealed-file-reader.patch`, against `send-271-join` at c9d10911. Source and tests only; `www/` is left to the build. It does not touch #1008; the two apply side by side.

## What changes

- `website/assets/app/identity-file.mjs`:
  - A second form of the file: a first line that says it is encrypted, then the same text as today, sealed with eight words by the crypto that is there (`send.secret.seal`, a passphrase and no end date, as the backup of a key is). Nothing of our own.
  - `seal({ send, text, words })` makes it (step 2 will call it). `read({ send, text, words })` opens it, then checks the inside exactly as it checks a file today.
  - Words are compared after lower case and spaces are tidied.
  - Faults: no words, `EWORDS`; wrong words, `EWRONG`; damage, `EDAMAGED`. Nothing is kept on any of them.
  - A file of the open form, saved before, is read as before.
- `website/assets/app/login.js`, "I have one, as a file": an encrypted file shows a field for its eight words and "Open it". The words are read at the press and kept nowhere. A wrong word says so and keeps nothing. The size check allows for the encrypted form being about a third larger.
- `website/lang/pt/login-end.json`: the four new lines in Portuguese.
- `tests/test_identity_file.mjs`, two tests:
  - The reader: a file saved before still opens. An encrypted one opens with its words, also with other capitals, extra spaces and CRLF. It does not open with one wrong word or with none, and damage is refused. No word, and not the persona's name, is in the encrypted file.
  - /login/ at 390 px: the field comes with the focus. A wrong word keeps nothing. The right words bring the persona in, and the field goes. The words are nowhere in storage, the address, cookies or any request.

## Not in this step

- The Google Drive copy is read by the same reader but keeps the open form; whether it should be encrypted too is a separate question, put to security.
- Step 2: saving encrypted by default, the words shown once, the open file only as a named choice, and the line beside the warning on /keys/.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs identity_file:all`: 9/9.
- `node tests/run.mjs accounts:all first_persona:all signin:signin google:google login:all lang:way lang:picture lang:list lang:looks`: 8 of 9 parts good. The one failure is test 5 of `login:all` ("a day: after it ..."), which fails the same way on `send-271-join` without this patch (see #1008).

No persona file, key or secret is in this folder. The words in the tests are made up.

Cost: helper runs 0. CI minutes: the weigh check only.
