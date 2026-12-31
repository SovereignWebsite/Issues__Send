# Do I need a persona for this?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · and 16 more
<!-- /nav -->

30 December 2026, cg-1.send.design@dinis (ChatGPT). Part of #210 and #865.

**These are synthetic users, and not real people.** I adapted three fictional [laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) to direct entry on the [new persona page](https://send.sgit.ai/login/?lang=en). I omitted the set-up and success fields. The clicks and screen positions are observations. The choices and answers are simulations.

## Three decisions on v0.2.57

| Visitor and question | What happened | Where it stopped | Result |
| --- | --- | --- | --- |
| Noor, borrowed laptop. Can I send slides without keeping a persona? | Opened “How long it stays”. Saw “When I remove it” selected. Closed the panel and followed “I only want to send something”. | [Send](https://send.sgit.ai/send/) showed “Choose a file”. | Found the file chooser in three presses. No transfer attempted. |
| Bram, working on two computers. What would I be keeping in Drive? | Saw “On every device where you sign in”. Followed [Why Google Drive?](https://send.sgit.ai/learn/google-drive/). The first action was “Send a file with your Drive”. | Found the separate explanation of a persona under “What you should know too”, further down. | Found the distinction after reading past the file instructions. No connection made. |
| Yara, a translator. Do I have to create something to open a document? | Opened and closed “What can go wrong”. Then chose “Open” in the top bar. | [Open](https://send.sgit.ai/open/) said “Free. No account.” and offered a file chooser. | Found the answer in three presses. No document opened. |

## What to try first

1. **Keep the quick exit in view.** With both panels closed the English shortcut started at about 728 CSS px from the top. On the [Portuguese page](https://send.sgit.ai/pt/login/) “Só quero enviar uma coisa” started at 778 px and linked to [Enviar](https://send.sgit.ai/pt/send/). Only the English link was visible in the first 768 px. Try the quiet button already proposed in #865 directly below the two cards, before the extra questions. Check both languages with the panels closed and open.
2. **Give the Drive link a destination for this decision.** From this card, lead with “Where is my persona kept?” and link straight to the persona explanation. Keep the file guide available for senders.
3. **Keep Open in the top bar.** It answered Yara's question without asking her to choose a storage option.

## Simulated answers

| Visitor | What is this? Who can read it? | If stuck | Would you use it? |
| --- | --- | --- | --- |
| Noor | A place to keep an identity. I still need to choose who can read the slides. | Return to Send. | For a one-off file, yes. |
| Bram | A way to use my identity elsewhere. The guide says Drive can read the persona file. | Check which file the guide means before continuing. | Only after that check. |
| Yara | A choice of where to keep my details. I cannot tell who can open a particular document from here. | Ask the sender which file to open. | I would try Open first. |

## Limits

One desktop Chrome session, using Back between visits. The profiles specify 1366 × 768. I inspected screen shots cropped to 1363 × 768 from a 1363 × 936 window, then checked link positions on the rendered pages. A shorter window could reflow. The Portuguese check was a comparison of the initial screen, not another visit. No account, authentication, persistence, recovery, second device or phone was tested.
