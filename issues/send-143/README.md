# 143: Make the first component: the box where a file is dropped

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-143**<br>
> **[Comment on issue #143](https://github.com/SovereignWebsite/Issues__Send/issues/143)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-143/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** The first component, the drop box: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

The first real component, used on the live site, as the example that every other one follows.

## Where to start

- It is on the home page today, in `send.js` and `ui.js`. Use the shared [base component](https://dev.tools.sgraph.ai/components/base/v1/v1.0/v1.0.0/sg-component.js), or the shorter one in [SGit-AI__Website__Secrets](https://github.com/SGit-AI/SGit-AI__Website__Secrets/tree/dev/components/sg-base), and say why you chose it.
- It gets its text and its named values from outside. No words and no colours are fixed inside it.
- It has to work with a keyboard and a screen reader. A component hides its insides, so test that part.

## Done when

- [ ] The home page uses it, and nothing a person can do has changed
- [ ] It has its own test and its own page with an example
- [ ] Changing its text, its colours and its shape needs no change to its code

## Not part of this

The other components.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-140](../send-140/), [send-141](../send-141/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
