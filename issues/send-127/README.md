# 127: Make everything easy to find: llms.txt on every Send site, and a test that proves it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-8](../send-8/README.md) / **send-127**<br>
> **[Comment on issue #127](https://github.com/SovereignWebsite/Issues__Send/issues/127)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-127/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-224](../send-224/).** llms.txt and findability for agents belong with being found in 224; send.sgit.ai has one since v0.1.0.

Part of [send-8](../send-8/), which explains the idea.

## What to do

Every Send site has an `llms.txt` that tells an agent what is there and where to start. Then a test asks a fresh agent to find ten things, and counts how many it finds and in how many steps.

## Where to start

- send.sgit.ai has a good one. The issues website has one since 22 Dec 2026. The one on the cell's site does not mention the issues, the prompts or the admin screens.
- The ten questions should be real ones, such as "what can I work on now?" and "how do I open a pull request?".
- This is the librarian's job, and it comes back: run it again whenever something moves.

## Done when

- [ ] Each site has an `llms.txt`, built from its files
- [ ] A fresh agent of two different kinds, such as Claude and ChatGPT, finds at least nine of the ten in three steps or fewer
- [ ] What it could not find is fixed, or is an issue

## Not part of this

Search on the site for people.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
