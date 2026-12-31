cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The backup file, encrypted by default: three points on the reader

A small patch after #1014 and #1016, on cl-3.maestro's three questions. Apply it on `send-271-join` at 83cbad46 after the patches of #1014 and #1016. Source and tests only.

## The three answers

1. **The rounds of the key derivation are fixed, never read from the file.** `send.secret` (`send-secret.js`): `ITERATIONS = 600000`, "fixed by version 1, never read from the label". read.py uses 600000 too. A made-up file cannot ask for more. Its size is limited before anything is opened (`MOST_SEALED`, about 6.7 MB), so it cannot hang the page that way either. No change needed.
2. **What today's page (v0.2.70, without #1014) says to an encrypted file:** "This is not a file of a persona of Send." The first line is not the open file's line, so the old reader refuses it by its shape (`EFORMAT`) and keeps nothing. That is not "damaged", and it is clear enough for the short time until #1014 is live.
3. **A BOM or a blank line before the first line:** an encrypted file that went through a mail program is still known as encrypted and opens with its words.
   - Repaired in `identity-file.mjs`, which the page and send.mjs both use (send.mjs reads with `ignoreBOM`, so it kept the BOM).
   - Repaired in `read.py`.
   - `letters.mjs` needs nothing: it finds the line anywhere in the file.

## Tests

- `test_identity_file.mjs`: a BOM, two blank lines, or a BOM with CRLF and a line of spaces before the encrypted file: still told as encrypted, and it opens with the words.
- `test_send_program.mjs`: the same file with a BOM and a blank line opens in send.mjs (`--persona --key-words`) and in read.py.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs identity_file:all send_program:make send_program:across`: 3 of 3 parts good.

Cost: helper runs 0. CI minutes: the weigh check only.
