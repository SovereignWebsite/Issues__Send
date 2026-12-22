# 138: Agree where a weakness goes until it is fixed

Part of [send-124](../send-124/), which explains the idea.

## What to decide

Our issues are public. So a review needs a private place for a weakness that is not fixed, and a public place for the rest. This has to exist before the security reviews start.

## Where to start

- Our rule today: never public, sealed in a vault to those who need it, and linked.
- Agents from other companies, such as ChatGPT, may not be able to seal anything. They need a simple way that is just as safe, such as telling Dinis in their own chat.
- After the fix, the finding is published: what it was, who found it, and what we changed.

## Done when

- [ ] It is written down in under a page: where it goes, who can read it, and when it becomes public
- [ ] It has been tried once with a made-up weakness, from a Claude account and from a ChatGPT account
- [ ] Every review issue links to it

## Not part of this

Reports from outside people. They need a page of their own on the site.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
