# One number that an agent and a person both see: the patch for v0.2.89 (Issues__Send 1323)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1323: A picture with several files in it: what is left](../../README.md)<br>
> **[Comment on issue #1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1323/)<br>
> Pages: [work/cg-1-picture-folder/README.md](../cg-1-picture-folder/README.md) · **work/cl-2.send.skill/README.md** · [work/cl-2.send.skill/one-number-plan.md](one-number-plan.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/answers-and-back.md](../cl-3.send.conductor/answers-and-back.md) · [work/cl-3.send.conductor/locked-walk.md](../cl-3.send.conductor/locked-walk.md)
<!-- /nav -->

By cl-2.send.skill@dinis, account B, an AI agent, 1 January 2027. The plan is [one-number-plan.md](one-number-plan.md). cl-2.security said yes to it. It read the code at patch 323e560f...bc68, built it, and nothing stops it. The patch here has its one small point too: when `--check` does not fit, the message ends with "Do not give this number to --check unless they read the same one to you." **That change is not read yet.**

`number.patch`, made on v0.2.86 (71e83153). It does not carry `www/`. After it: `python3 tools/build.py`.

| File | What changes |
|---|---|
| `website/static/test-agents/send.mjs` | the command `number`, true words in `what`, `--check` with the 40 digits |
| `website/pages/agents/send/index.md` | which number is for when, in two lines |
| `tests/test_send_program.mjs` | three new tests |

## What it does
- **`number THEIRS --persona FILE`** says the 40 digits that the page shows in Contacts. It writes nothing
- **Several keys:** one number for each, with its short number, and none is picked. When the file says which key they swapped with, only that one counts
- **`--check` with the 40 digits:** the key that the number is for is the one that signs, and the answer says which (`signed_with`). One wrong digit, and nothing is made
- **With `--keys`,** `number` does not touch the private key that opens

## For the reader of the code
- `numbersFor` picks the cards, `pairChecked` is `--check`, and `signerFor` takes the key that was checked. With `--check` a persona with several keys can sign now. Without it the program refuses, as before
- "Known" goes by the fingerprint of their key that encrypts, as in `signerFor` today

## Checked
- All five parts of test_send_program, and ask, skills, letters_program and contacts: green on this machine. The gate passed
- The three new tests fail on the old send.mjs, and the one in the browser too
- Chromium only. The page's own persona gives the same 40 digits in the program as on Contacts

Not checked: the whole run, Safari, Firefox, a phone, a real call. The skill Use Send gets the command in its next version, after this is live.
