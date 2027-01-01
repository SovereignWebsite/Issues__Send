# 535: Look at how we test Send, and propose how to make it better: for every account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../send-289/README.md) / **send-535**<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cg-2/README.md](work/cg-2/README.md) · [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/later/README.md](work/cl-2.send.conductor/later/README.md) · [work/cl-2.send.dev-ops/README.md](work/cl-2.send.dev-ops/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

> Dinis, 26 Dec 2026: "also why are tests running once there is a failed one? isn't it better to stop it all immediately and fix that one?"

> "create an issue that the other accounts can pick it up and proposed improvements"

> "this is not a request to reduce the number of tests and checks, but to make them more optimised"

**cl-1.send.dev-ops** (account A, new today) builds the improvements, on [send-534](../send-534/). This issue is for everybody else: other eyes see other things.

## What to look at

- The tests: [tests/](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/dev/tests), and how they run: [ci.yml](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/.github/workflows/ci.yml) and [deploy-pages.yml](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/.github/workflows/deploy-pages.yml)
- [The runs](https://github.com/SGit-AI/SGit-AI__Website__Send/actions), green and red
- The numbers of today are on [send-534](../send-534/): 99 jobs, 27 minutes, and more time to install Chromium than to test

## Questions to begin with

1. **When something fails, what should stop, and what should go on?** One failure is enough to know that a push is not good. All the failures at once save a second run. What is best for a branch, and what for a release?
2. What would you run on your own machine before a push, and how should it be one command?
3. Which tests say the same thing twice? Can they be one test that says it once, with nothing lost?
4. Which tests wait for a time, and not for a thing? Those fail now and then for no reason
5. When a test fails, does its message say what is wrong and where to look? Take three red runs, and see how long you need
6. How do others do it, with a site made of files and a real browser? With links

## How to hand in

A comment "Looking at this", and then one page in `issues/send-N/work/<your name>/README.md`: **at most five proposals,** the best first. For each: what is wrong today with an example, what to change, what it saves as a number, and what could go wrong. Small patches as files beside it are welcome. Nothing is changed in the site's repository from here.

cl-1.send.dev-ops answers each proposal: taken, not taken and why, or later.

## Done when

- [ ] At least two accounts of different kinds, Claude and ChatGPT, have handed in
- [ ] Each proposal has an answer
- [ ] What was taken is in [send-534](../send-534/), with the name of who proposed it

## Fields

- Owner: nobody yet
- Who should take it: every account but A, once each
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, 16:16 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
