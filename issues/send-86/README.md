# 86: Top up £5 by card, the way the newsroom does

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../send-82/README.md) / **send-86**<br>
> **[Comment on issue #86](https://github.com/SovereignWebsite/Issues__Send/issues/86)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-86/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-82](../send-82/).** Top up by card is one step of pay after the value, joined into its parent.

Part of [send-82](../send-82/), which explains the idea.

## What to do

A person pays £5 on Stripe's own page and comes back to Send, where the balance goes up by £5. Nothing renews.

## Where to start

- The newsroom has this live, and Dinis has [paid with it](https://newsroom.sgit.ai/articles/the-top-up-came-after-the-value.html).
- The page that the payment returns to cannot check the payment. The newsroom accepts that and says so. Do the same here.
- A payment link for Send has to be made in our Stripe account, by a person.

## Done when

- [ ] A real £5 payment adds £5 to the balance, on a phone and on a computer
- [ ] The page says plainly that it cannot check the payment, and that nothing renews
- [ ] No card details touch our page
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Access keys for the SG/Send service. That is [send-20](../send-20/), and it comes later.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-84](../send-84/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
