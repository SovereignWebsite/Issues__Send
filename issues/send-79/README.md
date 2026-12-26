# 79: Google: stop sharing a sent file, or delete it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-79**<br>
> **[Comment on issue #79](https://github.com/SovereignWebsite/Issues__Send/issues/79)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-79/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Take it back stops the sharing and puts the file in the bin since v0.1.44. See also https://send.sgit.ai/versions/.

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

From the list of what was sent, a person stops the sharing or deletes the file from their Drive. We have no server that could do it for them later.

## Where to start

- Stopping the sharing and deleting are two actions. A deleted file may stay in the Drive bin, so say what happens.
- If a person asked for an end date on a public link, Send can only remove it the next time they open it.

## Done when

- [ ] After stopping, the link no longer opens
- [ ] After deleting, the file is gone from Drive or in its bin, and the page says which
- [ ] The history shows it as stopped or deleted
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Files sent through the SG/Send service. Those can already be revoked.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-75](../send-75/), [send-70](../send-70/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
