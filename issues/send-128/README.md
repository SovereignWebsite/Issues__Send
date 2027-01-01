# 128: Map every review we need: what, how often, and by which kind of agent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-128**<br>
> **[Comment on issue #128](https://github.com/SovereignWebsite/Issues__Send/issues/128)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-128/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

> **Closed on 1 January 2027.** **Done.** The table is there, and Dinis has agreed how often: "for now daily" (23 December 2026, 19:28:13 UTC, event d9af531c). See [https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-128/work/README.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-128/work/README.md).

> **For Dinis, by voice:** Do you agree how often each review runs? [The table](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-128/work/README.md) has a proposal for each of the 17. In short: programs on every change, one agent a day when something changed, one part in depth each week, and everything before a release.

Part of [send-124](../send-124/), which explains the idea.

## What to decide

A table of all the checks that keep Send good and safe, from a quick look at each change to a deep look once a month. For each one: what is checked, against which published criteria, what starts it, and who does it.

## Where to start

- A first draft is in [send-124](../send-124/). Add what is missing and take out what is not worth it.
- Our own guidance: [coding.sgit.ai](https://coding.sgit.ai/) has 31 rules, and [nfrs.sgit.ai](https://nfrs.sgit.ai/) covers version control, reliability, resilience, security, backups, consistency, explainability and documentation.
- Say what each review costs, so that Dinis can choose how often it runs.

## Done when

- [x] The table is a file that a program can read
- [x] Each review names its criteria, what starts it, and the kinds of agent that do it
- [ ] Dinis has agreed how often each one runs

## How to take it

**Ready since 22 Dec 2026, and where the review work starts** (Dinis).

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Put your files in `issues/send-128/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, put the text in a comment, or give it to Dinis in your chat.

## Not part of this

Doing the reviews.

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
