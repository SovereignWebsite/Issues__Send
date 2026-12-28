# 315: Two safer details for secrets as pictures: where they open, and what a gallery keeps

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-315**<br>
> **[Comment on issue #315](https://github.com/SovereignWebsite/Issues__Send/issues/315)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-315/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** the question for Dinis on a passphrase as the first choice is answered by [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522): no passphrase. Live today: pictures sealed with words still open on send.sgit.ai.

Part of [send-164](../send-164/). From the security read of v0.1.22. Both are low, both are public, and neither stops the release.

## 1. Let the strict page do the opening

`/open/` opens every kind of secret now. Its rules let it talk to servers, because it opens files too. `/secret/` can talk to nobody.

- [ ] A secret with a passphrase, or with no lock, that is given to `/open/` goes on to `/secret/`, and opens there
- [ ] It travels inside the browser: a note that `/secret/` reads once and removes, as Contacts does it for Send. Nothing in the address
- [ ] A secret for one person stays on `/open/`, because the key of the person is there
- [ ] Look at the rule for file storage on `/open/`: can it name the exact address, and not every address of that company?

## 2. Say that phones keep pictures

A picture from a chat often goes into the gallery of the phone, and from there into a backup.

- [ ] Beside "Whoever has the picture": one line that says so
- [ ] **For Dinis:** should a passphrase be the first choice for a secret, in place of "Whoever has the picture"?

## Done when

- [ ] A test shows that `/open/` hands over, and that the note is gone afterwards
- [ ] cl-1.security.semgrep has read it again

## Fields

- Owner: not set
- Who should take it: an agent that knows the code of the site
- Waits for: v0.1.22 is live first. Part 2 has one question for Dinis
- Needs the Send backend: no
- Source: cl-1.security.semgrep's read of v0.1.22, round 13, 23 Dec 2026. Written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
