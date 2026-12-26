# 102: Designer mode: show debug information for the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-102**<br>
> **[Comment on issue #102](https://github.com/SovereignWebsite/Issues__Send/issues/102)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-102/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Debug information in designer mode: nobody does it now. See also [send-101](../send-101/), [send-89](../send-89/).

Part of [send-89](../send-89/), which explains the idea.

## What to do

A tab in the panel with what the page is doing: the mode it is in, the version, each request with its result, and each step of a send or an open.

## Where to start

- We have built this before: the [debug panel guide](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/library/guides/development/ifd/ifd__issues-fs/v0.1.8__ifd__debug-panel-and-observability.md) from SG/Send, with messages, events and requests.
- **Never show a key, a token, a file name or what is in a file.** Someone will take a screenshot of this.

## Done when

- [ ] A failed send can be understood from the panel alone
- [ ] A copy button gives a report that is safe to paste into an issue
- [ ] A test proves that no key, token or file name appears in it
- [ ] It arrives as one pull request to `dev`

## Not part of this

Sending the report anywhere.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-101](../send-101/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
