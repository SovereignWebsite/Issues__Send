# 77: Google: share a sent file with one named person

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-77**<br>
> **[Comment on issue #77](https://github.com/SovereignWebsite/Issues__Send/issues/77)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-77/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Sharing a Drive file with one named Google account is not planned now. See also [send-75](../send-75/), [send-182](../send-182/).

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

Drive shares the encrypted file with one Google account. A link that leaks is then not enough: the reader also has to be that person.

## Where to start

- Drive allows an end date here, of up to one year ([source](https://newsroom.sgit.ai/articles/storage-you-sign-in-with.html)).
- The recipient has to sign in to Google. Say so to the sender before they choose it.
- Drive may send that person an email of its own. Decide whether we want it.

## Done when

- [ ] The named person can open it, and another signed-in person cannot
- [ ] The end date works, or is left out with a reason
- [ ] The person's address is kept only in the sender's own history
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Sealing to a public key. That is [send-27](../send-27/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-75](../send-75/), [send-78](../send-78/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
