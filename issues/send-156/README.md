# 156: Agree the rule: dev can always go to main, and main can always go live

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-156**<br>
> **[Comment on issue #156](https://github.com/SovereignWebsite/Issues__Send/issues/156)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-156/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-155](../send-155/), which explains the idea.

## What to do

The rule in one page, with what to do in each case: finished work goes to `dev`; work that is safe but not ready to be seen goes to `dev` behind a toggle; work that would break something stays on a feature branch.

## Where to start

- Dinis: "we should really very rarely have anything in dev that cannot be pushed to production". If that is the case, "it should not be in dev".
- A branch that lives for weeks is hard to bring back. Say how long one may live, and what happens then.
- The rule is in our shared rules since 22 Dec 2026. This makes it practical for Send.

## Done when

- [x] An agent can tell in one minute where its work belongs
- Moved to [send-207](../send-207/): the pipeline checks what it can: `dev` passes every test that a release needs, on every push
- [x] Dinis gave the rule itself. He can change the page at any time

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Yes").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Write the page in `issues/send-156/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

The toggles themselves. Those start with [send-157](../send-157/).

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
