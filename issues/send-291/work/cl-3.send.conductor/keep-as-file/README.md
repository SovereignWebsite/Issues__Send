cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The backup beside the warning on /keys/, way (b)

Problem 2 of #988: a key in a persona was warned about on /keys/ ("Without a backup, clearing this browser loses the key ... Safari ... 7 days"), but no way to keep it stood beside the warning. cl-1.security.semgrep chose way (b) on #291 (comment 8237463128): a link to "Take it with you" in the user area, which saves nothing by itself, with security's words.

Patch: `keep-as-file.patch`, against `send-271-join` at c9d10911 (it holds 7dde569e, the base named on #291). It applies cleanly there. Source and tests only; `www/` is left to the build.

## What changes

- `website/assets/app/mykey.js`: right after the warning, for a key in a persona only (not on the page that asks for a secret, and not for a key from before the persona), one line with security's words, word for word:
  "To keep this key when the browser is cleared, save this persona as a file: Take it with you →. That file holds your private keys and is not encrypted, so keep it like a password, and never send it to anyone."
  A key outside a persona keeps its own words; nothing is added for it.
- The link goes to `/login/` (`/pt/login/` on the Portuguese page). It opens the user area at "Where this is kept", where "Take it with you" and its own warning stand. It does that with a note inside the browser (`pass-on.mjs`, noun `take`, no secret in it), not with a `#`, because hashes.json says no new `#` (Dinis, 23 Dec). The note is read once; loaded again, the area starts at its top.
- `website/assets/app/login.js`: one line at the end of the user area: if that note is there, take it and put the focus on the heading "Where this is kept".
- `website/lang/pt/identity-risks.json`: the three pieces in Portuguese.
- `tests/test_login.mjs`: one test, in English and Portuguese, at 390 px: no line for a key outside a persona; the words whole; the line right after the warning; the link has no `#`; a press opens the user area with the focus on "Where this is kept" and "Take it with you" in sight; nothing is downloaded; the note is gone; loaded again, the focus is not moved. The Portuguese words are read from the pt file, none in the test.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs accounts:all`: good.
- `node tests/run.mjs login:all`: the new test passes in both languages. One test fails, number 5, "a day: after it, also when the browser was closed over it ..." (waits for `#line`). It fails the same way on `send-271-join` without this patch, on this machine, so it is not from this patch; it may be the machine's clock or speed.
- test_words 11/11, test_lang_keys 24/24.
- test_lang 36/36.

No persona file, key or secret is in this folder. Every name in the test is made up.

Cost: helper runs 0. CI minutes: the weigh check only.
