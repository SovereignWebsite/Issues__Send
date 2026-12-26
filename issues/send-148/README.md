# 148: Make the code easy to read and change, and prove it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-148**<br>
> **[Comment on issue #148](https://github.com/SovereignWebsite/Issues__Send/issues/148)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-148/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Readable code, proven: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

Code that customers build on has to be clear to someone who has never seen it. This finds out whether it is, by asking a fresh agent to make a small change.

## Where to start

- Five small changes, such as another word on a button, another order of steps, or a new choice for when a link ends.
- Give them to an agent that knows nothing about Send, one of each kind. Count how long it takes, how many files it touches, and what it breaks.
- Use the checks from [send-133](../send-133/). Do not make a second list.

## Done when

- [ ] Each of the five changes touches at most two places, or there is an issue that says why not
- [ ] The results are written down by kind of agent, so that we can do it again and compare
- [ ] The three things that confused the agents most are fixed

## Not part of this

The security review. That is [send-132](../send-132/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-143](../send-143/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
