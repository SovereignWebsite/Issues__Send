# 85: Below zero: nothing is blocked, and the page asks

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../send-82/README.md) / **send-85**<br>
> **[Comment on issue #85](https://github.com/SovereignWebsite/Issues__Send/issues/85)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-85/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-82](../send-82/).** Below zero is one step of pay after the value, joined into its parent.

Part of [send-82](../send-82/), which explains the idea.

## What to do

When the credit runs out the balance goes below zero and everything keeps working. The page shows what the person has done so far and invites them to top up.

## Where to start

- The reasoning is in [Paying after the value](https://newsroom.sgit.ai/articles/paying-after-the-value.html): the request comes when the person can already see what they got.
- On the newsroom the number turns from grey to orange, and the page says "Nothing is blocked, and nothing will be. Top up when it feels fair."
- People who clear their browser to start again are not a concern. This is for normal users.

## Done when

- [ ] With a balance below zero, every feature still works
- [ ] The page shows what was sent and what each action cost
- [ ] It asks once in a visible place, and never interrupts a send
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

The payment itself. That is [send-86](../send-86/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-84](../send-84/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
