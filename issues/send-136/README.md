# 136: Test the running site, the way an attacker or a clumsy user would

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-136**<br>
> **[Comment on issue #136](https://github.com/SovereignWebsite/Issues__Send/issues/136)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-136/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** Review process work, joined into 124, which stays open; no weakness is described or dropped.

Part of [send-124](../send-124/), which explains the idea.

## What to do

Use the site in a real browser and try to break it: wrong keys, changed links, huge files, closed tabs, and scripts that should not run.

## Where to start

- Only against a copy that we run ourselves. The site's own browser test already runs against a server in memory. Use that.
- Nothing against the live SG/Send service without Dinis's yes.
- Take the list of things to try from the threat model, [send-134](../send-134/).

## Done when

- [ ] The ten most important threats each have a test that runs by itself
- [ ] Each one says what should happen, and what does
- [ ] What it finds is handled as in [send-138](../send-138/)

## Not part of this

Load tests.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-138](../send-138/), [send-134](../send-134/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
