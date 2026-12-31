# A browser that lives on: one test over 402 days, and what a full browser lost

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../../send-654/README.md) / [send-848: Messages: it stays open from page to page, can be made wider, and takes a picture of the page](../../../README.md)<br>
> **[Comment on issue #848](https://github.com/SovereignWebsite/Issues__Send/issues/848)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/)<br>
> Pages: [work/cl-2.send.conductor/google-persona/README.md](../google-persona/README.md) · **work/cl-2.send.conductor/lives-on/README.md** · [work/cl-2.send.conductor/two-with-one-name/README.md](../two-with-one-name/README.md) · [work/cl-2.send.feedback/forgotten/README.md](../../cl-2.send.feedback/forgotten/README.md) · [work/cl-2.send.feedback/full-browser/README.md](../../cl-2.send.feedback/full-browser/README.md)
<!-- /nav -->

For #848, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026, the first round. For `send-275-join` at bfc5b0d1, after [first-key.patch of #1071](https://github.com/SovereignWebsite/Issues__Send/pull/1071) and along.patch of #844: the three add a line at the same place of `tests/parts.json`. The patch is [lives.patch](lives.patch).

## The test

Every other test begins with a new browser, one key and one day. `test_lives_on.mjs` keeps one browser and comes back to it. Each time it looks in Messages, What you sent, Contacts and Keys for everything of the days before.

| Day | What happens | Everything still there |
|---|---|---|
| 0 | A message, a file, a contact, a key | Yes |
| 1 | Another key comes in from its backup and may stand before the first. A message and a file more | Yes |
| 2 | Two tabs write at the same time | Yes |
| 9 | Both files have ended, and the list says so | Yes |
| 40 and 400 | Nothing | Yes |
| 401 | The storage of the browser is full | **No. See below** |
| 402 | There is room again | Yes |

**It would have found what Dinis met.** On `send-274-join` as it was this morning (83606e75) it stops on day 1: "Messages has lost 'The first made-up words'".

## What it found: a full browser

![A red box at the top: "This browser has no room left for what Send keeps." Below it the picture that opens the file, ready to save](full.webp)

**Before.** Somebody sends a file, and the file goes to the server. Then the browser refuses the line for "What you sent". The page showed "Failed to execute 'setItem' on 'Storage' ..." in place of the picture. **The file was sent, and nobody could open it or take it back.** Messages did not keep what was written either, and said nothing.

**Now.** The picture is there. A red box says that this browser has no room left, that what is made now is in no list once the page is closed, and where to make room. What was kept before is not touched. It holds for a file through Send or Google Drive, for a vault, and for Messages.

## How

- `api.js`: the list of this page goes on in its memory when the browser refuses it. Once another tab has written that list, the one in the browser is the true one again
- `no-room.js`, new, loaded only then
- `hand-over.js` and `send.js` no longer say "It is in the list of what you sent" when it is not

## Checked

- The seven parts of the new test, and the picture made in a full browser opened in another one
- 13 parts of the tests around it on v0.2.74: 11 passed in one run, and the other two, Messages and Google, ran out of time on a busy machine and passed alone. On `send-275-join`, together with the two other patches: eight parts, all passed
- The gate passes

## Not checked

- A full browser with a vault or with Google Drive: the same code, and not tried
- Safari and Firefox
- The Portuguese sentences wait for a reader, five of them

## The other half

A persona in Google Drive over ten days has its own test, in [#1071](https://github.com/SovereignWebsite/Issues__Send/pull/1071). It found that a new persona with Google had no key.
