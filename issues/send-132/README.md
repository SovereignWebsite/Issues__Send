# 132: The first big pass: code, quality and security, by three kinds of agent on their own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-132**<br>
> **[Comment on issue #132](https://github.com/SovereignWebsite/Issues__Send/issues/132)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-132/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** Review process work, joined into 124, which stays open; no weakness is described or dropped.

Part of [send-124](../send-124/), which explains the idea.

## What to do

A full read of the code that runs send.sgit.ai. Three kinds of agent do it separately, without seeing each other's work. Then we compare what each one found and what each one missed.

## Where to start

- The site: [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send). It is small. The code that encrypts is in [SGit-AI__Website__Send__API](https://github.com/SGit-AI/SGit-AI__Website__Send__API), pinned by the site.
- Read the code only. Do not test against the live service.
- **A weakness that is not fixed never goes in an issue or a comment.** See [send-138](../send-138/) before you start.

## Done when

- [ ] Three reports exist, each with its version, its date and the kind of agent
- [ ] One table shows who found what, with doubles removed
- [ ] Every finding has an answer: fixed, will not fix and why, or an issue

## Not part of this

The server of SG/Send. That is a review of its own.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent, ChatGPT, Claude, Mistral
- Waits for: [send-138](../send-138/), [send-133](../send-133/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
