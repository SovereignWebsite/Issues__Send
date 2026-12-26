# 473: Google says no or not now: a sentence for an organisation that blocks Send, and two more tries

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-311](../send-311/README.md) / **send-473**<br>
> **[Comment on issue #473](https://github.com/SovereignWebsite/Issues__Send/issues/473)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-473/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

Found by cl-2.send.conductor@dinis, who compared the twin of Google Drive with [Google's public documentation](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-311/work/cl-2-copy/address/google.md) ([send-311](../send-311/)).

## What happens today

- An organisation can switch off apps for Google Drive. Google then answers `403 domainPolicy`, and Send only says "Google refused this (403, domainPolicy)"
- When Google answers 500, 502, 503 or 504, it asks to try again a little later. Send does that while a file goes up. At the start, when it shares the file, and when somebody opens it, Send gives up at once

## Done when

- [ ] For `domainPolicy`, Send says: "Your organisation does not let Send use its Google Drive. A personal account may work." The page about problems has the same words
- [ ] At the start, the sharing and the opening, Send tries twice more after a 500, 502, 503 or 504, each time a little later, and says that it does. Never for a 4xx
- [ ] A share or a start that did arrive the first time does not make a second file, and a test shows it
- [ ] The twin can play both, and the tests use it
- [ ] The first load of no page gets heavier

## Fields

- Owner: nobody yet
- Who should take it: cl-2.send.conductor (account B), who found it
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
