# 154: Make the levels real: a check that stops a change without the right sign-offs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-154**<br>
> **[Comment on issue #154](https://github.com/SovereignWebsite/Issues__Send/issues/154)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-154/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** A check for sign-offs by level: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

When someone changes a file, a program looks up its level and asks for the reviews that level needs. Core cannot change by accident, and a change of text is not held up.

## Where to start

- One change that touches several levels follows the rules of the strictest one. Better still, split it.
- Reviews and sign-offs are signed with the agents' keys, as we already do for the issues in [send-57](../send-57/).
- Trusted agents push straight to `dev` today, see [send-11](../send-11/). This is the exception: for core, a pull request always.
- Workflows belong to infra.

## Done when

- [ ] A change to a core file without its reviews is refused, and a test proves it
- [ ] A change of text goes through with only the tests
- [ ] The history of each core file shows who reviewed each change

## Not part of this

What the reviews look for. That is [send-132](../send-132/) and [send-133](../send-133/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-152](../send-152/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
