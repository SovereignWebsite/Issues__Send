# 82: Pay after the value: every action costs a little, from £5 of free credit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-82**<br>
> **[Comment on issue #82](https://github.com/SovereignWebsite/Issues__Send/issues/82)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/)<br>
> Pages: [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md) · [work/cl-2.send.billing/README.md](work/cl-2.send.billing/README.md) · [work/cl-2.send.billing/price-words-v0.2.85/README.md](work/cl-2.send.billing/price-words-v0.2.85/README.md) · [work/cl-2.send.billing/real-number-v0.2.87/README.md](work/cl-2.send.billing/real-number-v0.2.87/README.md)
<!-- /nav -->

## The idea

**People start with £5 of free credit. Everything they do on Send costs a few pence. When the balance goes below zero, nothing stops, and they choose to pay.**

From Dinis, by voice, 22 Dec 2026: "We want people to join in and say, hey, this is really cool, I can start using for free." Once they are happy with it, they should be happy to pay, "because they got value from it". That is the hypothesis, and it needs many users to test.

```
 +£5.00  start with free credit
    |    each action takes a few pence off
    |
  £0.00 ------------------------------------------------
    |    nothing is blocked; the page shows what you got
    v
 -£0.27  "top up when it feels fair"  --> pay £5 by card --> +£4.73
```

The newsroom already works this way, and -£0.27 to +£4.73 is [what happened when Dinis paid](https://newsroom.sgit.ai/articles/the-top-up-came-after-the-value.html).

## Two ways to pay

| | What it buys | How it works | When |
|---|---|---|---|
| **Top up** | Credit for using the site, in every mode | £5 by card, on Stripe's page. The newsroom has this live | **First** |
| **Starter Pack** | An access key for the SG/Send service, to store files and vaults with us | £5, sold on sgraph.ai today. A person still has to make the key | **Later**, once there are more users: [send-20](../send-20/) |

"Let's not start there. Let's evolve into that part" (Dinis, about the second one).

## Who this is for

Normal users, who use it normally. People who clear their browser to get the £5 again are not a concern.

## Small tasks, one pull request each

- [send-83](../send-83/) Decide what each action on Send costs
- [send-84](../send-84/) Put the newsroom's meter on Send, and charge by action (after [send-83](../send-83/))
- [send-85](../send-85/) Below zero: nothing is blocked, and the page asks (after [send-84](../send-84/))
- [send-86](../send-86/) Top up £5 by card, the way the newsroom does (after [send-84](../send-84/))
- [send-87](../send-87/) Keep the balance where the mode keeps everything else (after [send-84](../send-84/), [send-64](../send-64/))
- [send-88](../send-88/) Decide how we will know whether people pay after the value

## Not decided yet

- The price of each action: [send-83](../send-83/)
- The full pricing model. Dinis: "we also need to map out the pricing model later on"

## Done when

- [ ] A new visitor to send.sgit.ai starts with £5.00, and each action takes its price off
- [ ] Below zero, everything still works
- [ ] A person has topped up £5 by card
- [ ] We have looked at whether people pay, on the date set in [send-88](../send-88/)

## Fields

- Owner: not set
- Account: any, once a task is marked ready
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026; [Paying after the value](https://newsroom.sgit.ai/articles/paying-after-the-value.html)
- Related: [send-14](../send-14/), [send-20](../send-20/), [send-43](../send-43/), [send-62](../send-62/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
