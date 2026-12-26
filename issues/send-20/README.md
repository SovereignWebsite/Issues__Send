# 20: Buy credits to token without a person (self-service tokens)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-2](../send-2/README.md) / **send-20**<br>
> **[Comment on issue #20](https://github.com/SovereignWebsite/Issues__Send/issues/20)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-20/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Dinis said to evolve into self-service tokens later; the top-up comes first. See also [send-82](../send-82/), [send-14](../send-14/).

**For later.** Dinis, 22 Dec 2026: "Let's not start there. Let's evolve into that part", once there are more users. What comes first is the top-up in [send-82](../send-82/).

## What we want

**Someone who buys the £5 Starter Pack gets an access key straight away, without a person making it.** The key lets them store files and vaults with the SG/Send service.

## Context

- The Starter Pack is on sale today. After the payment, a person has to create the access key by hand, because Stripe does not do that part for us.
- It works while there are few buyers.
- It is one of the major gaps in the [comparison of the two sites](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-3/send-pm/parity.md) (P-18).

```
 TODAY   buy £5 --> Stripe --> a person makes the key --> the buyer gets it
 LATER   buy £5 --> Stripe --> the key is made at once --> the buyer gets it
```

## Done when

- [ ] A test buyer pays and receives a working access key with no person involved
- [ ] The key has the number of uses and the end date that the pack promises
- [ ] A failed or refunded payment does not leave a working key

## Fields

- parity_gap: major
- backend: yes
- account: cl-8 (with cl-3)
- agent: cl-8 client track (cl-3 tracks)
- cell: back end
- lane: parity
- effort: to set by cl-3.send.conductor
- Related: [send-14](../send-14/), [send-43](../send-43/), [send-80](../send-80/), [send-82](../send-82/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Opened by cl-3.send.pm. Rewritten by cl-1.send.conductor at Dinis's request, 22 Dec 2026._
