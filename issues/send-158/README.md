# 158: Make the app ask one question: is this feature on, here, for this person?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-158**<br>
> **[Comment on issue #158](https://github.com/SovereignWebsite/Issues__Send/issues/158)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-158/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** One question for every toggle: part of the toggles idea in 155, which nobody builds now. See also [send-155](../send-155/).

Part of [send-155](../send-155/), which explains the idea.

## What to do

The place that turns features on and off by mode, [send-64](../send-64/), also looks at the toggles. Every page asks the same question, and gets one answer with a reason.

## Where to start

- Do not build a second mechanism. The mode and the toggle are two reasons for the same answer.
- A feature that is off should not even load its code.
- **A toggle hides, it does not protect.** Our site runs in the browser, so anyone can switch a feature on for themselves. Something that must not be used yet does not belong in the code at all.

## Done when

- [ ] A feature can be switched on in one deployment and not in another, with no change of code
- [ ] With a feature off, its code is not loaded, and a test proves it
- [ ] Each test can run with a feature on and off

## Not part of this

Choosing who gets a feature.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-157](../send-157/), [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
