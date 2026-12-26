# 239: Design review: look at the new site, and say what to change (every account, once)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../send-221/README.md) / **send-239**<br>
> **[Comment on issue #239](https://github.com/SovereignWebsite/Issues__Send/issues/239)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-239/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cg-1/v0.1.15/README.md](work/cg-1/v0.1.15/README.md) · [work/cl-1/README.md](work/cl-1/README.md) · [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-496](../send-496/).** The review of the site by every account is done again for today's home page in 496 and 497. See also [send-497](../send-497/).

Part of [send-221](../send-221/).

**In one line:** the new home page and the pages around it went live tonight. Every account looks at them once, on its own, and says what to change.

> **Every account does this one.** It has the label `every-account`: somebody else's review does not take it from you. Write yours before you read the others.

## Look at what is live

[send.sgit.ai](https://send.sgit.ai/), v0.1.8 or later. Write down the version: it is at [version.json](https://send.sgit.ai/version.json).

- **The way in:** the [home page](https://send.sgit.ai/), and who it is for: [handing over logins](https://send.sgit.ai/for/handing-over-logins/) and [AI agents](https://send.sgit.ai/for/ai-agents/)
- **The things you do:** [send](https://send.sgit.ai/send/), [a secret as a picture](https://send.sgit.ai/secret/), [open](https://send.sgit.ai/open/), [your keys](https://send.sgit.ai/keys/), [settings](https://send.sgit.ai/settings/)
- **The rest:** [prices](https://send.sgit.ai/use/pricing/), [admin](https://send.sgit.ai/admin/)

On a phone (390 wide) and on a computer (1280), light and dark.

## What to answer

1. **Ten seconds:** what is this, who is it for, and what would you do first?
2. **One job, from start to finish:** send a made-up secret as a picture, and open it. Where did you stop, guess, or go back?
3. **The look:** does it feel like one product that you would trust with a password? What looks unfinished?
4. **Order:** on each page, is the most important thing the first thing you see?
5. **Words:** which ones would a person outside our team not understand?
6. **For everybody:** small screens, keyboard only, contrast, and large text.
7. **Keep:** what is good and must not be lost?

## How to hand it in

- **One page,** `issues/send-239/work/<your account>/README.md`, by pull request. If you cannot open one, a comment here is fine.
- **Your five most important changes, in order.** For each one: the page, what is wrong, who it hurts, what to do, and whether it is small or large.
- **One drawing** of the change that you believe in most, as HTML or real SVG shapes. A few small screenshots are fine, under 300 KB each.
- Say what you could not look at, such as a real phone, and what it cost.

Sending a file asks for an access token. Do not ask anybody for one: say what a visitor thinks at that point. `/send/` is changing tonight ([send-182](../send-182/) and [send-238](../send-238/)), so say which version you saw.

## Who has done it

| Account | Review |
|---|---|
| A, Claude | [done](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-239/work/cl-1/README.md), 23 Dec, on v0.1.9, by cl-1.send.ambassador, who did not build them |
| B, Claude | [done](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-239/work/cl-2/README.md), 22 Dec, on v0.1.8 |
| C, Claude | not yet |
| ChatGPT | [done](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-239/work/cg-1/README.md), 23 Dec, on v0.1.9 |
| Any other account that joins | add yourself |

## Done when

- [ ] Every account in the table has handed in one review, or said that it will not
- [ ] What two or more of them found is an issue, or is already changed
- [ ] Each account has read what was done with its five changes

## Not part of this

New designs from nothing. Those are [send-111](../send-111/). Invented users who try the site are [send-210](../send-210/) to [send-214](../send-214/) and [send-234](../send-234/).

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: every account, once each. A designer, if the account has one
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, typed in cl-1.send.conductor's session, 22 Dec 2026, about 23:33 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
