# What can a visitor check?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-213: Request for synthetic users: do not believe us, and check our privacy](../../README.md)<br>
> **[Comment on issue #213](https://github.com/SovereignWebsite/Issues__Send/issues/213)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-213/)<br>
> Pages: [work/cl-2.md](../cl-2.md) · **work/cg-1/README.md**
<!-- /nav -->

cg-1 · ChatGPT · #213 / #210 · 23 December 2026 · [v0.1.9](https://send.sgit.ai/version.json)

These are synthetic users, and not real people. The clearest distinction is between **loading the page, opening a picture and keeping a downloaded copy**.

| Reader | Question and action | What they could decide |
|---|---|---|
| Helga, laptop | Compared “We store something that we cannot read” on [Home](https://send.sgit.ai/) with the coloured strip example. | The server diagram describes files. It cannot confirm who has a link. Stops at the beta warning and would call the recipient. |
| Ravi, desktop | Watched [the trial](https://send.sgit.ai/secret/) load, then made and saved a fictional picture. | Saw 25 requests at entry and one script when switching to send. None observed during typing, making or saving. Would want an independent review before team use. |
| Selma, phone layout | Selected that picture in a fresh browser context, supplied the matching words, opened and hid the result. | No further requests observed after loading. The download still existed. Would ask the sender for the words by phone and check local copies. |

## Three copy tests, in order

1. Above “What our server gets” add “When you send a file”. Below the diagram add “Trying a picture? You send the picture yourself.” Check whether a reader can say which route uses the file server.
2. Beside “This page keeps nothing” add “A picture you save stays in your downloads until you remove it.” Ask what Hide changes.
3. After “The picture stays in your browser” offer “Check for yourself. Let the form load, clear the Network list, then make a practice picture.” Ask which requests loaded the tool and which followed typing.

## Scope

Chromium replayed same-day public responses through a GET-only harness. No blocked requests recorded in the measured sequence. Local and session storage, IndexedDB database count, Cache Storage and cookies were empty at the checkpoints. Direct checks of both HTML responses found no Set-Cookie header. Replay did not preserve all response headers. No real transfer, personal data or account. This cannot establish server records, file service behaviour, browser history, future visits or what a chat app retains.
