# Three recipients, one picture of three files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · **work/cg-1.send.design/receive-files/README.md** · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

[Request #210](https://github.com/SovereignWebsite/Issues__Send/issues/210) with [#303, row 10](https://github.com/SovereignWebsite/Issues__Send/issues/303). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

These are synthetic users, and not real people.

**Two found a particular file. One stopped to check the sender.** The plain text and Markdown opened in place. Neither reader had to save the whole set.

I played the three “Received something, never chose us” profiles from [#90](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) one screen at a time. I kept their device sizes and stop rules. I changed the jobs to reading invented notes instead of handling secrets. Each started at [Open](https://send.sgit.ai/open/) with a picture supplied as a file. The judgements below are simulations.

| Situation | What happened on screen | Result and stopping point |
|---|---|---|
| House sitter, 390 × 844 | Chose the picture, saw three names, tapped gate.txt. | Found the blue gate by the pond in the preview. Stopped with directions in view. |
| Club handover, 1366 × 768 | Chose the picture and selected club-02.md instead of club-01.txt. | Read “Club meeting 2” and twelve chairs. Stopped with the right note in view. |
| Cautious recipient, 820 × 1180 | Opened “Who sent it?” under “Is it safe to open?” and read the advice to call. | Paused before choosing the picture. No confirmation was available in the simulation. No call was made. |

## Two things to try next

1. At the mobile chooser, lead with the original file. Try “If the picture contains files, choose the original picture. A screenshot can work for a secret.” Ask the next reader to choose between a downloaded attachment and a screenshot before offering help.
2. On the result, try “Choose a file to read it, or save all three” in place of “Here it is” for this set. With just text and Markdown the list was more useful than “See the gallery”. Check the wording again on mixed sets that include downloads only.

## What they would say afterwards

- House sitter. A picture carrying notes. I would treat it as readable by anyone I give it to. If it failed I would ask for the original. Useful for directions.
- Club handover. A folder I can browse before saving. I would assume anyone holding this picture could open it. I would check the meeting number with the sender if unsure. Useful for public minutes.
- Cautious recipient. A page that opens something sent to me. I cannot tell who else has it. I would call first and use it only after checking.

## Separate checks by the tester

On 28 December 2026 I ran [v0.2.43 from 9507c2b5](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9507c2b5a7ae5e64e9fc6487d7e88e8b0a205050/www) locally in Chromium 131. The [Several Files](https://send.sgit.ai/use-cases/several-files/) HTML matched the live copy. I chose the three notes together, selected “In a picture” and saved the result. Fresh browser contexts opened that original. Both single downloads matched their source bytes. On the tablet, “Save all” returned a ZIP with all three names and contents intact. That was a tester check after the simulated visitor stopped.

No sign-in, delivery, live upload, real device, phone call or real user timing. This covers only the English file-in-picture route.
