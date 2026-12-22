# 156: Agree the rule: dev can always go to main, and main can always go live

Part of [send-155](../send-155/), which explains the idea.

## What to do

The rule in one page, with what to do in each case: finished work goes to `dev`; work that is safe but not ready to be seen goes to `dev` behind a toggle; work that would break something stays on a feature branch.

## Where to start

- Dinis: "we should really very rarely have anything in dev that cannot be pushed to production". If that is the case, "it should not be in dev".
- A branch that lives for weeks is hard to bring back. Say how long one may live, and what happens then.
- The rule is in our shared rules since 22 Dec 2026. This makes it practical for Send.

## Done when

- [ ] An agent can tell in one minute where its work belongs
- [ ] The pipeline checks what it can: `dev` passes every test that a release needs, on every push
- [ ] Dinis has agreed it

## Not part of this

The toggles themselves. Those start with [send-157](../send-157/).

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
