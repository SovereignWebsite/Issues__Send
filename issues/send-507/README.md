# 507: Your Send, 7: a login page with two ways in, this browser or your Google account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-507**<br>
> **[Comment on issue #507](https://github.com/SovereignWebsite/Issues__Send/issues/507)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-507/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** not a login page, but "choose an identity, then a place" (this browser or Google). Choosing an identity is a click, for this tab ([PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), principles 2 and 3; [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605)).

> Dinis, 26 Dec 2026: "we basically need a full-blown login page"

> Dinis, 26 Dec 2026: "We have almost a passwordless, ephemeral identity [...] you create an account that only exists in this browser, and then you can create an account that exists with Google Drive"

Part of [send-485](../send-485/). The first screen of the user area. [#407](https://github.com/SovereignWebsite/Issues__Send/issues/407) is the short way in from the home page, and leads here.

## The two accounts

| | **Just this browser** | **With Google** |
|---|---|---|
| What it asks for | nothing: one press | signing in with Google |
| What is made | a key, and a list, in this browser | the same, encrypted, in the hidden folder of Send in the person's Google Drive |
| On other devices | no | yes |
| How long it lives | until the browser forgets it, or a day that the person chooses | until the person removes it |
| Good for | a try, somebody else's computer, one task, an agent | everyday use |

## What to do

- **One page, /login/:** the two ways side by side, each with one line on what it means. Somebody who is in already sees their own area
- **From the first to the second** in one press: "Keep this account in my Google Drive". Nothing is lost, and the page says what moved
- **An end by itself** for the account of this browser: when the tab closes, after a day, or never
- **Say honestly** what goes when the browser is cleaned. Safari may remove what a site keeps after seven days without a visit: look it up, and say it where it matters
- **Send has no list of accounts.** Nobody at Send can see who has one, or bring one back
- Sending and opening still ask for nothing

## Done when

- [ ] In an empty browser, somebody has an account of this browser in one press, sends a file, and finds it in their area
- [ ] The same person moves it to Google, and finds the same file on a second device
- [ ] Five synthetic users say, without help, what the difference is

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev
- Waits for: [send-486](../send-486/) for the way with Google. The page and the account of this browser can start now
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 26 Dec 2026, 11:54 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
