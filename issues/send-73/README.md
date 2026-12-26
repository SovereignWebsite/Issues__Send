# 73: Google: sign in from the browser, with no server

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-73**<br>
> **[Comment on issue #73](https://github.com/SovereignWebsite/Issues__Send/issues/73)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-73/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Signing in with Google in the browser works since v0.1.44, with Drive connected and Disconnect since v0.1.68. See also https://send.sgit.ai/versions/, [send-182](../send-182/).

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

A person signs in with Google on the page, and the page gets permission for the two narrow parts of their Drive. Signing out forgets it.

## Where to start

- Reuse what works: `site/js/store.mjs` and the library in [Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check).
- The permission does not last long. Decide what a person sees when it runs out in the middle of a send.
- The [threat model](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html) says how to treat the token in the page.

## Done when

- [ ] Sign in and sign out work on a phone and on a computer
- [ ] The page says what Send can and cannot see in their Drive, before they agree
- [ ] The token is never written to storage, and a test proves it
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Storing anything. That is [send-74](../send-74/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-72](../send-72/), [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
