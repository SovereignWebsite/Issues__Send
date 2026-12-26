# 170: The better way, and the one we push: a picture that only one person can open

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-170**<br>
> **[Comment on issue #170](https://github.com/SovereignWebsite/Issues__Send/issues/170)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-170/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** A secret only one person can open shipped in v0.1.11 and v0.1.22; the file version is 280. See also https://send.sgit.ai/versions/, [send-280](../send-280/).

Part of [send-164](../send-164/), which explains the idea.

## What to do

The recipient makes a key in their browser and sends it as a picture. The sender drops that picture on the page, types the secret, and gets a picture back. Only the recipient can open it, so it can travel anywhere.

## Where to start

- Dinis wants this one to be the way we promote. It is described in [Move the QR code, not the key](https://newsroom.sgit.ai/articles/move-the-qr-code-not-the-key.html), and [pki.sgit.ai](https://pki.sgit.ai/) already opens a QR code that is dropped on it.
- It asks for one thing to be kept: the recipient's own key. So it needs This device or Google, or a tab that stays open. Explain that in one sentence.
- The first exchange is the weak point: is this really their key? [The interview](https://newsroom.sgit.ai/articles/a-secret-in-a-picture-interview.html) says to check it in a second way, such as reading a fingerprint aloud.
- The making of keys in the browser is [send-29](../send-29/), and sending to a key is [send-27](../send-27/). Use those. Do not make new encryption.

## Done when

- [ ] Two people exchange a secret with two pictures, and nothing else
- [ ] A copy of the picture is useless to anyone else, and a test proves it
- [ ] A person can check whose key it is, and most people in a test do

## Not part of this

A directory of people's keys. That is [send-31](../send-31/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-166](../send-166/), [send-29](../send-29/), [send-177](../send-177/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
