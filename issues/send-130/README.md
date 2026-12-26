# 130: A review before anything goes live, by a different kind of agent than wrote it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-130**<br>
> **[Comment on issue #130](https://github.com/SovereignWebsite/Issues__Send/issues/130)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-130/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** A review before going live by another kind of agent is part of 124.

Part of [send-124](../send-124/), which explains the idea.

## What to do

Every change gets a review before customers see it. The reviewer is another kind of agent than the author, because each one misses different things.

## Where to start

- Today a push to `dev` is public at once ([send-11](../send-11/)). So this fits best between dev and QA ([send-58](../send-58/)). Until then it can run on the pull request into `main` ([send-59](../send-59/)).
- Small changes that a program can check should not wait for an agent.
- Sort before you judge: [most of a large change is safe, and a few lines are not](https://newsroom.sgit.ai/articles/if-somebody-built-a-company-on-code-review.html).

## Done when

- [ ] A change that touches encryption, keys or how the code is loaded cannot go live without a review by another kind of agent
- [ ] The review is written down with the version it looked at
- [ ] It does not slow down a change of words

## Not part of this

The daily look. That is [send-131](../send-131/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-128](../send-128/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
