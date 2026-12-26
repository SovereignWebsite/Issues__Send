# 157: Keep every toggle in one file, with its state in each place

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-157**<br>
> **[Comment on issue #157](https://github.com/SovereignWebsite/Issues__Send/issues/157)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-157/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** One file of toggles: part of the toggles idea in 155, which nobody builds now. See also [send-155](../send-155/).

Part of [send-155](../send-155/), which explains the idea.

## What to do

One data file with every toggle: what it does, where it is on, for whom, who looks after it, and when it should be gone.

## Where to start

- It answers three questions, and the strictest answer wins: is it on in this **deployment** (dev, QA, production, a customer's own)? Is it on in this **mode** ([send-63](../send-63/))? Is it on for this **person** ([send-159](../send-159/))?
- A toggle has three states: off, on for some, on for all.
- Start with things that exist, such as vaults or the friendly words, and one new thing.
- Nothing secret goes in the file. Everyone can read it.

## Done when

- [ ] The file has at least three toggles, and a check refuses one without an owner or an end date
- [ ] The same code behaves differently in two deployments because of this file alone
- [ ] A customer's version can have its own values, see [send-116](../send-116/)

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Yes").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Asking the file from the app. That is [send-158](../send-158/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
