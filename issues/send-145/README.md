# 145: Let a customer replace or add a component, without touching our code

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-145**<br>
> **[Comment on issue #145](https://github.com/SovereignWebsite/Issues__Send/issues/145)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-145/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Customer components without touching our code: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

A customer's version can swap a part of the page for its own, or add a new one, with a line in its settings. Our code stays exactly as we released it.

## Where to start

- Think of a header with the company's menu, an extra step with a case number, or a page after sending with the company's own next step.
- Decide which places can be replaced and which cannot. **The parts that encrypt and that show who can open a file are not replaceable.** Otherwise a brand could weaken the promise.
- **It would run beside keys and open files.** So it gets only what the contract gives it, and never a key. We found no guide of ours on this. Write the risks down first, with [send-134](../send-134/).

## Done when

- [ ] One of the made-up brands from [send-118](../send-118/) replaces one component and adds one, through settings alone
- [ ] Our release is the same, file for file, in both versions
- [ ] A component that asks for something it may not have is refused, and a test proves it

## Not part of this

Settings such as the name, the logo and the colours. Those are [send-118](../send-118/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-144](../send-144/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
