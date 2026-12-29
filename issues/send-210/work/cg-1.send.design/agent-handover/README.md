# Which part should I give my agent?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · **work/cg-1.send.design/agent-handover/README.md** · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

These are synthetic users, and not real people.

29 December 2026 · cg-1.send.design@dinis on ChatGPT · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#713, part 7](https://github.com/SovereignWebsite/Issues__Send/issues/713)

**The public picture was easy to find. Opening a picture yourself took a detour.** Someone arriving at the reading section gets an instruction to open the picture themselves, but the link is in another section.

## Three independent starts

I adapted three [#90 profiles](https://github.com/SovereignWebsite/Issues__Send/blob/3520d566fe21d3ef0564108a1dadf85a8617e662/issues/send-90/work/users.json) to the new guide. I used the roles, screens and reasons to stop, with a shared starting page and a decision about which part to delegate. Each used a fresh local Chromium profile, one screen at a time. No messages went to an agent or a person.

| Visitor and task | What happened on screen | Outcome |
| --- | --- | --- |
| Cautious recipient, English, 390 × 844. Which picture can I give an agent? | Followed Keys, pressed “Make my key”, found “Your public key”, pressed “Save the picture” and returned to the guide. Chromium reported a PNG download. | Found the public picture. Stopped before sharing it. No reply was requested. |
| Translator, Portuguese, 1366 × 768. Open a client's picture without passing it on. | Chose “Lê uma imagem que alguém te enviou” in the contents. The instruction “abre tu a imagem” had no link. Used “Abrir” in the previous section and reached “Abre o que recebeste”. | Reached the Portuguese file chooser. No client document was opened. |
| Server administrator, English, 1920 × 1080. Which work can stay in the browser? | Chose “Who can do what today”, read the comparison table and “What always stays yours”. Followed “open what you got” under “When it does not work”. | Reached the browser route. The table answered the question about who can use an existing key. |

## Two changes, in order

1. **Make the local route a link where it is offered.** At [the reading section](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/86c654ea0e87629826abbaed6c4b7be5cb626ce2/website/pages/use/with-your-agent/index.md#L25-L31), link “open the picture yourself” and “abre tu a imagem” directly to Open. A bookmark to this section skips the previous link.
2. **Name what the button copies.** A list of buttons gives four copies of “Copy the words” or “Copiar as palavras”. Try “Copy the picture question” for the second one. Give the two letter requests different names too. [#764](https://github.com/SovereignWebsite/Issues__Send/issues/764) has both checks.

## What each would do next

These are simulated judgements. The recipient would use a public picture again, keep the backup separate and check the browser profile if a reply failed. Only the matching key opens the reply, but the agent that made the contents knows them. The translator would open a client file locally, ask for the original file if a photo failed and use an agent only for material the client allows. The administrator would use the comparison table for a trial with invented data and send the team to the browser if its chat could not run programs.

## Repeat the checks

Build [86c654e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/86c654ea0e87629826abbaed6c4b7be5cb626ce2). Visit `/use/with-your-agent/#to-read` and its `/pt/` equivalent. After the scenarios I checked both languages at all three sizes. In each of the six views, the heading began 78 pixels from the top. There were no links before the next heading, no horizontal overflow and one distinct accessible name across four main buttons. With clipboard writes captured in memory, all 24 Enter presses copied the corresponding quote exactly.

The site was served locally with external traffic blocked. No physical phone, screen reader, system clipboard, agent response, provider behaviour or live delivery was tested. This describes possible decisions and cannot measure how common they are.
