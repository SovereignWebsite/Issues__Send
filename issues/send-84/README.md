# 84: Put the newsroom's meter on Send, and charge by action

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../send-82/README.md) / **send-84**<br>
> **[Comment on issue #84](https://github.com/SovereignWebsite/Issues__Send/issues/84)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-84/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-82](../send-82/).** The meter is one step of pay after the value, joined into its parent.

Part of [send-82](../send-82/), which explains the idea.

## What to do

Everyone starts with £5 of credit. Each action that costs something takes a few pence off, and the balance shows on every page. No account is needed.

## Where to start

- Reuse [SG Meter](https://newsroom.sgit.ai/meter/index.html), the component the newsroom runs. The newsroom uses version 1.5.0. Its settings are plain data: the starting credit, the prices and the top-up link.
- It charges for reading a page. Send needs it to charge for an action, so check first whether it can, or needs a new version.
- Building can start with made-up prices in a test, before [send-83](../send-83/) is decided. It goes live after.

## Done when

- [ ] A new visitor sees £5.00, and sending takes the right amount off
- [ ] Opening something never costs anything
- [ ] An action that fails is not charged
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Paying. That is [send-86](../send-86/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-83](../send-83/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
