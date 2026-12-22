# 165: Choose the smallest version of secret sharing that we can put in front of people

Part of [send-164](../send-164/), which explains the idea.

## What to decide

What does the first version do, and what does it leave out? One flow, from the moment someone needs to share a password to the moment the other person has it, with nothing kept anywhere.

## Where to start

- Everything it needs runs in the browser: no server, no account, nothing stored. So it costs us almost nothing, whether ten people use it or a million.
- The parts exist as tasks: nothing kept, [send-67](../send-67/); the secret in a link or a QR code, [send-68](../send-68/); the product page, [send-66](../send-66/).
- A likely first cut: text and QR code first, and pictures as soon as [send-168](../send-168/) is ready. Say whether that is right.
- Look at the [comparison of secret tools](https://newsroom.sgit.ai/articles/where-send-fits.html). Most of them keep the secret on their server.

## Done when

- [ ] The flow is drawn on one page, screen by screen, for the sender and for the recipient
- [ ] It lists what is in the first version, what is not, and why
- [ ] Dinis has agreed it, with a date

## Not part of this

Building it.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
