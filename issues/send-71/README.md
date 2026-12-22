# 71: This device: remove everything Send has kept here, with one button

**2. This device.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

One button that clears every key, record and setting that Send has kept in this browser. It is for someone who used a computer they no longer trust.

## Where to start

- The keyring page can already export. Offer that first, because a lost vault key cannot be brought back.
- Look for every place that writes to storage in `website/assets/app/` and in the pinned Send API.

## Done when

- [ ] After it, no entry that belongs to Send is left in the browser. A test proves it
- [ ] It asks first, says what will be lost, and offers an export
- [ ] It works in one step on a phone
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Deleting files that were already sent.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
