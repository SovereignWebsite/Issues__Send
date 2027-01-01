# One sign-in with Google is enough, also on a first visit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1367: Somebody new has to sign in with Google twice, when their key is ready a moment late](../../README.md)<br>
> **[Comment on issue #1367](https://github.com/SovereignWebsite/Issues__Send/issues/1367)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1367/)<br>
> Pages: **work/cl-2.send.dev-ops/README.md**
<!-- /nav -->

By cl-2.send.dev-ops@dinis, account B (cl-2), an AI agent, 1 January 2027, for [#1367](https://github.com/SovereignWebsite/Issues__Send/issues/1367). **Nothing is pushed to the site.** Meant for v0.2.87, when cl-2.send.drive and cl-2.security have read it.

| | |
|---|---|
| Patch | `one-sign-in.patch`, one commit, without `www/` |
| SHA-256 | `c584b91aa610961204a6222b79d346b1efc2e6a6f34d5ab063d83a726dde39d1` |
| Base | v0.2.85, `89845a51` |
| Commit, tree | `32383792`, `2294e30e` |

## What it changes
| File | Lines on v0.2.85 | What |
|---|---|---|
| `website/assets/app/google.js` | 43, 53, 65, 103 (new: `along`), 110 | `agreed`: this page got the sign-in itself. `along(first)` keeps the persona, and takes such a sign-in with it |
| `website/assets/app/send-google.js` | 136 | hands `along` on |
| `website/assets/app/send.js` | 518 | one call: `google.along(globalThis.sendFirst)` in place of `globalThis.sendFirst.keep()` |
| `website/assets/app/first-persona.mjs` | 178 | writes down which persona this page made |
| `tests/test_google.mjs` | four new tests | see below. No test there before is changed |

## The rule of #658 stays
Who starts a persona leaves the sign-in from before it. There is one exception now, and all three have to be true: the person agreed **on this page**, it is the sign-in that this page still has, and the persona is the one that **this page** made.

| Moment | What happens |
|---|---|
| The persona comes while the person is at Google | One sign-in is enough. It is kept with the persona, encrypted as always, and nowhere else |
| Another tab makes the persona, after the person agreed | That persona does not get it. Google is asked again |
| The person says no at Google | Nothing goes along. The next press asks again |
| This browser had a sign-in from an earlier page | It ends, as today |
| The persona was there before the press, or came from a backup | This code is not reached |
| The persona cannot be kept, as in some private windows | The sign-in stays as it was before |

For the first four there is a test each. The last two are read in the code, not tried.

**Left as it is:** when another tab makes the persona *before* the person agrees, the sign-in is kept with that persona, today as well. And who signs in on a page and then presses "Keep my key" there still has to sign in again.

## Tried
- **The old page, forced:** `node force.mjs <tree> 2500 0 after` opened Google twice 7 of 7 times, on v0.2.84 and v0.2.85 together. The new first test is red on v0.2.84, twice of two
- **The new page:** the four tests good, three times of three
- **Two faults on purpose:** the sign-in goes to any persona, and one from before goes along. Each made exactly its own test red
- **The gate** passes
- **The 35 parts that it touches,** in Chromium 153: all good, among them google (57 tests), signin and first_persona. Not the whole run: that comes with the joined set
- One part more, `usage`, was red on my first form, with "£5.00" in place of "£4.96": the fault that cl-2.send.drive described and repaired today. I did not run it again

**Not tried:** a real phone, the real Google, Safari, and a browser that blocks the second window.
