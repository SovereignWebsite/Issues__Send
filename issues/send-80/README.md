# 80: SG/Send service: use an access key kept on the device or in Google

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-80**<br>
> **[Comment on issue #80](https://github.com/SovereignWebsite/Issues__Send/issues/80)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-80/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-490](../send-490/).** Access keys and what is left of them are now Your Send 5. See also [send-485](../send-485/).

**4. SG/Send service.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

This is how send.sgit.ai works today: the encrypted file goes to our storage, and sending needs an access key. This task makes it one of the four modes, with the access key kept wherever the person's other keys are.

## Where to start

- `settings.js` keeps one access key for each server today.
- Vaults belong to this mode, and work today.
- Keeping the key in Google needs [send-74](../send-74/). Start with the device.

## Done when

- [ ] Everything that works today still works, as this mode
- [ ] With no access key, the page says what is needed and how to get one
- [ ] The uses left on the key are shown, if the server gives them
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Buying an access key. That is [send-20](../send-20/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
