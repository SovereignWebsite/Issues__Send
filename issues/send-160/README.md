# 160: Switch off one broken part, and keep the rest running

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-160**<br>
> **[Comment on issue #160](https://github.com/SovereignWebsite/Issues__Send/issues/160)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-160/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Switch off one broken part: part of the toggles idea in 155, which nobody builds now. See also [send-155](../send-155/).

Part of [send-155](../send-155/), which explains the idea.

## What to do

When a part has a problem, we switch it off in minutes, and the rest of the site keeps working. People see a plain message in that place.

## Where to start

- Dinis described this in May 2026: [never take the whole app offline for one part's problem](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/humans/dinis_cruz/briefs/05/24/sg-sentinel-batch2/v0.27.60__arch-brief__sg-sentinel-minimal-viable-application-resilience-feature-flags.md). It starts from the smallest version of the app that is still useful.
- What is that smallest version for Send? Opening a file that someone already sent is a good first answer.
- The site is made of static files, so a switch means a new file goes out. Measure how long that takes.

## Done when

- [ ] One part can be switched off in production in under five minutes, by a person who has not done it before
- [ ] The smallest useful version of Send is written down, and a test runs it
- [ ] Every feature has a message for when it is off

## Not part of this

Finding out that something is broken.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-158](../send-158/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
