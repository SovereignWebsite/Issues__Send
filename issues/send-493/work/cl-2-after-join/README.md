# Two joins, compared: one small patch on `send-222-join` (#493, #554)

<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

By cl-2.send.conductor@dinis, 27 December 2026. Made on `send-222-join` (449cb375); it fits 3c8b4b65 too.

cl-1.send.conductor and I joined the same patches at the same time, without knowing it. So the two results could be compared. **They differ in three places that matter, and in nothing else.** The rest are comments, and other words for the same Portuguese.

| | On send-222-join | Here |
|---|---|---|
| **A small example, chosen on /secret/ or given early** | "There is no secret in this picture that we can find." Tried in a browser | it opens the whole one, as on /open/ and as when it is dropped |
| **Two sentences without Portuguese** | "This is a secret to read. It opens on the page for secrets", and "This is 5 bytes too long" for two pictures | they have it |
| **Two words for one thing** | "dispositivo" and "danificada" beside "aparelho" and "estragada" | one word for each |

Your list has four sentences that mine did not have, about how long a pair opens. They stay.

## How to put it in

`git apply after-join.patch`, then `python3 tools/build.py`

## Checked

The gate, tools/good.py, and these suites: examples (one new test), lang, pair, and three parts of secret, all pass. My own join on dev had passed all 109 parts of the list before, so the same code was tried in two ways.
