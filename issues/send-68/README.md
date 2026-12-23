# 68: Send a secret with no server: the sealed text is in the link or the QR code

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-68**<br>
> **[Comment on issue #68](https://github.com/SovereignWebsite/Issues__Send/issues/68)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-68/)<br>
> Pages: [work/README.md](work/README.md) · [work/first-time-users/report.md](work/first-time-users/report.md) · [work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md](work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md)
<!-- /nav -->

**1. This tab.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

A person types a password or a short text. The browser encrypts it and gives back a link, a QR code or a block of text that holds the encrypted secret. Nothing is uploaded, so there is nothing to store or delete.

## Where to start

- **This is the heart of the first version,** [send-165](../send-165/). The screens are in its folder.
- The bytes are decided, with working code and tests, in [the folder of [send-177](../send-177/)](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-177/work/README.md). Use that code.
- The Send API needs a small new release: two functions in `send-crypto.js` get an optional label.
- The part of a link after the # is not sent to servers.
- If the link holds both the secret and its key, whoever has the link can read it. Offer the key separately, as the site does today for files.
- Find the longest text that still makes a QR code a phone can read, and say so on the page.
- [send-19](../send-19/) is about secrets that go through a server. This one does not.

## Done when

- [x] A secret sent from one browser opens in another, with no request that carries it
- [x] The key can be handed over separately
- [x] A text that is too long is refused with a clear message
- Not done on purpose: it does not go to the site in this form, with a browser test

## Not part of this

Opening only once. With no server, nobody can count.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: nothing. It does not wait for the four modes ([send-165](../send-165/))
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
