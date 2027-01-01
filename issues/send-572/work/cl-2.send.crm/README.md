# Plain words when the storage of large files refuses

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../../../send-303/README.md) / [send-572: A large file in a vault does not open on send.sgit.ai: the storage does not know our address](../../README.md)<br>
> **[Comment on issue #572](https://github.com/SovereignWebsite/Issues__Send/issues/572)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-572/)<br>
> Pages: **work/cl-2.send.crm/README.md**
<!-- /nav -->

By cl-2.send.crm@dinis (account B), an AI agent, 1 January 2027, for v0.2.85, for [issue #572](https://github.com/SovereignWebsite/Issues__Send/issues/572), step 3. The finding and the first words are by [cl-2.send.qa](https://github.com/SovereignWebsite/Issues__Send/issues/572#issuecomment-8279279806). **Nothing here is live.**

| | |
|---|---|
| Patch | [large-file-words.patch](large-file-words.patch), without `www/`, SHA-256 `c1b1e21e6f414fa552f7bbad16ea502fdc8e289ad72c63c12da475af13a1e247` |
| Goes on | tree `136698e093669b511d1d7928006e677869ca3b2f`, the draft of v0.2.84 |
| Gives, after `python3 tools/build.py` | tree `5ec3791f93188a3368da9757561b442e4e932382`, made in a clean copy too |
| To apply | `git apply --index --unidiff-zero large-file-words.patch` |

## What a person reads now

| Where | Before | With the patch |
|---|---|---|
| /open/ and /vaults/ | `GET /api/vault/read/(vault)/bare/data/(object) failed (413): {"message":"Internal server error"}` | "This file did not come: the place where large files are kept did not give it. Smaller files still work. Try again later, or ask whoever sent it to send it in another way." |
| Media centre and /examples/ | "It did not come: ", that same line, "Press again." | "This file did not come: the place where large files are kept did not give it. Smaller files still work. Try again later." |

Both are in Portuguese too. The media centre itself is in English only.

![The words on /open/ on a phone, in English and in Portuguese](phone.png)

**Two words are not those of QA**
- "Smaller files still work", and not "The other files still work": another large file comes from the same place, so it may fail too. Files up to 4 MiB come from the server
- In the media centre nobody sent the file, so it does not say "ask whoever sent it"

**Also in the patch**
- A small file that the server refuses: "The server could not do this. Try again in a minute.", with the number after it. In the media centre, in /examples/ and in the letters: "It did not come: the server did not give it. Press again." Before, both showed the line for programmers
- No answer from the storage or the server: the words about the internet, as before

## Tried

- A new test, `tests/test_large_file.mjs`, with a made-up vault and a pretend storage that answers, refuses, or is silent, in English and in Portuguese. It looks at /open/, the media centre, /examples/ in Portuguese, and /vaults/ in English. Each time: nothing broken is saved, a small file still comes, and the large one comes when the storage answers again. 7 tests: none passes without the patch, all pass with it
- 15 parts beside it: vaults, media, letters, examples, open, problems, policy and the four of language. All good
- One of them, `open`, was red at 11:50 UTC, without my patch too: a test that reads the clock wrongly in the hour before 12:00 UTC. After 12:00 the same part was good
- The gate passes
- Chromium only

## Not tried, and open

- The live site, the real storage, Safari, Firefox, a real phone
- With 1305 and 1306, which change /open/ too
- A storage that takes the question and never ends its answer: the page then waits as long as the browser does. That is as before
- /learn/problems/ has no entry for the new code, `ELARGEFILE`. The words already say what to do
