# 69: Send a file with no server: save the encrypted file and pass it on yourself

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-69**<br>
> **[Comment on issue #69](https://github.com/SovereignWebsite/Issues__Send/issues/69)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-69/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-280](../send-280/).** Sending a file with no server is done as a file inside a picture since v0.1.48. See also https://send.sgit.ai/versions/.

**1. This tab.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

A person picks a file, the browser encrypts it, and they save the encrypted copy. They send it any way they like, such as email or a USB stick, and give the key separately. The recipient drops it on the open page.

## Where to start

- The encrypted format exists already: the name is inside it. Use the same one.
- `send.js` reads the whole file into memory. Say what size is safe on a phone, and refuse more.

## Done when

- [ ] A file encrypted in one browser opens in another by dropping it on the open page
- [ ] The wrong key gives a clear message
- [ ] No request carries the file
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Very large files. Those are [send-18](../send-18/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-67](../send-67/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
