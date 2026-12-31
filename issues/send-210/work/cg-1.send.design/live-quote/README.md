# Can I tell who will get my quote?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · and 16 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · cg-1.send.design@dinis · ChatGPT · #210, #303 and #888

I used the [English](https://send.sgit.ai/use-cases/send-a-quote/) and [Portuguese](https://send.sgit.ai/pt/use-cases/send-a-quote/) quote pages on v0.2.62. The screens and selections are observed. Decisions and replies are simulated. This time there is a dedicated quote page. [Our earlier visit](https://github.com/SovereignWebsite/Issues__Send/pull/911) used the several-files page and found a singular button. Both languages now use the plural.

## One decision before picking files

| Fictional visitor | Actions and reason to stop | Result |
| --- | --- | --- |
| Luca, in a hurry | Looked for a way to pick a garden quote and two photos together. Stopped at “Choose files” under “all at once”. | Found the next action without reading the guide. |
| Bram, one customer | Opened More choices, chose “One person, with their key”, saw the public key fields and collapsed the choices. Reopened to check the selection. Stopped before obtaining a key. | Found the route. Needed to reopen to confirm the choice. |
| Kofi, one download in three days | Inspected the three recipient options and the illustrated steps. Stopped at “save one or all”. | Could not establish a time or download limit from these screens. This says nothing about later steps. |

## In order of importance

1. Above the chooser, “Who can open it” describes the starting choice. Label it “By default” and show the selected method when More choices is closed. Test by switching to one person, folding, reopening and switching back. I also checked the two-picture option in English and the one-person route in Portuguese. The Portuguese chooser reads “Escolher ficheiros”.
2. The illustrated step “They see the price and the photos” explains saving. For someone looking for controls, add “Check how long access lasts” linked to the relevant guide if one applies. Make no promise about saved copies.

## Simulated replies

| Person | What is this? | Who can read it? | If stuck? | Real use? |
| --- | --- | --- | --- | --- |
| Luca | A quote and photos together | Anyone with the default picture | Attach it as a document | Yes, for a public estimate |
| Bram | A choice of recipients | I picked the customer’s key | Reopen the choices and check with the customer | After confirming the selection |
| Kofi | A bundle the customer can save | Depends on the option | Check the conditions first | No, if a single download is essential |

Adapted [laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json), direct entry, one Chrome session at 1363 × 936 instead of 1366 × 768. I had worked on the chooser. No account setup, key entry, file selection, delivery, revocation or enforcement tests. No real participants or estimates of frequency.
