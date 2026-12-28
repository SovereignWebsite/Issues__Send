# Two joins, compared: one small patch on `send-222-join` (#493, #554)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-492](../../../send-492/README.md) / [send-493: Examples, 1: the public vault, with twelve things to open](../../README.md)<br>
> **[Comment on issue #493](https://github.com/SovereignWebsite/Issues__Send/issues/493)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-493/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · **work/cl-2-after-join/README.md** · [work/cl-2-home/README.md](../cl-2-home/README.md) · [work/cl-2-join-221/README.md](../cl-2-join-221/README.md) · [work/cl-2-joined/README.md](../cl-2-joined/README.md) · [work/cl-2.send.conductor/live/README.md](../cl-2.send.conductor/live/README.md)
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
