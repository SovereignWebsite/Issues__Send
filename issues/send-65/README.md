# 65: Let a person choose a mode, and always show which one is on

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-65**<br>
> **[Comment on issue #65](https://github.com/SovereignWebsite/Issues__Send/issues/65)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-65/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-509](../send-509/).** Choosing and showing where things are kept is now Your Send 7 and 9. See also [send-507](../send-507/).

**All modes.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

A clear choice of four, in plain words, with what is kept and where. The current mode is visible on every page of the app, because it decides whether something is lost on refresh.

## Where to start

- Say what a person cares about: will this survive a refresh, who can see it, do I need an account.
- Moving to a mode that keeps less must warn first. Moving to one that keeps more offers to bring things along.

## Done when

- [ ] A person can choose and change the mode on a phone and on a computer
- [ ] Every page of the app shows the current mode
- [ ] Leaving a mode never loses anything without a warning
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Colours and themes. Those are [send-4](../send-4/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-63](../send-63/), [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
