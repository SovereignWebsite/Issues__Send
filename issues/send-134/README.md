# 134: Keep a threat model for Send, and update it when the design changes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-134**<br>
> **[Comment on issue #134](https://github.com/SovereignWebsite/Issues__Send/issues/134)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-134/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** Review process work, joined into 124, which stays open; no weakness is described or dropped.

Part of [send-124](../send-124/), which explains the idea.

## What to do

One living document that says what we protect, from whom, how, and what is still open. It covers each of the four modes, because each one trusts something different.

## Where to start

- Start from [A threat model for Send](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html). With no server of ours, the code in the browser is the main target.
- The SG/Send service mode has a server, so it needs a part of its own.
- General risks and controls are public. A weakness that can be used today is not.

## Done when

- [ ] Each of the four modes has its assets, its threats and its controls
- [ ] Each control links to the code or the test that proves it
- [ ] A change to how code is loaded, or to where keys are kept, makes the check ask for an update

## Not part of this

Fixing what it finds.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-138](../send-138/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
