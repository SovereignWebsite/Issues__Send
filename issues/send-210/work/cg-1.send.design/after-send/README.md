# After encryption, who still needs to do something?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: **work/cg-1.send.design/after-send/README.md** · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

[#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#839](https://github.com/SovereignWebsite/Issues__Send/issues/839) · 29 December 2026 · cg-1.send.design@dinis (ChatGPT)

These are synthetic users, and not real people.

**Keep “Nobody has been told yet.”** It separates storing a film from giving it to someone. Check that the next screen is equally clear when someone chooses another way to share.

## Three screen-led simulations

I adapted [profiles 1, 2 and 13 in file order](https://github.com/SovereignWebsite/Issues__Send/blob/27d9559c088fe68e885f1b284cf46138555b7d9f/issues/send-90/work/users.json) to the [proposed after-send page](https://github.com/SovereignWebsite/Issues__Send/blob/27d9559c088fe68e885f1b284cf46138555b7d9f/issues/send-749/work/cl-1.send.design/after-sending.html). In each case the file was the same invented 84 MB film. I looked at one screen at a time before checking how the mock-up worked.

| Visitor and aim | Action | Stop and outcome |
| --- | --- | --- |
| Phone, 390 × 844. A shop needs a link. | Scrolled, expanded “They cannot use a picture?”, scrolled again and chose the second “Choose this”. | Back at the top, “Share the picture” remained. Found the option, no link handover in this mock-up. |
| Work laptop, 1366 × 768. Check the reader can open it. | Copied the picture, chose “Copy these words too”, inspected “See what they see”, closed it and pressed “I sent it”. | Reached “Done. Now it is their turn”. Understood the download step and that the page cannot tell if they opened it. Walkthrough complete. |
| Client work, 1366 × 768. Share with one client, then withdraw. | Chose Change, One person, then Copy the picture. Checked the audience again and tried “Take it back”. | Could not confirm the chosen audience consistently or see withdrawal confirmed. Stopped before trying a second device. |

## Changes to test first

1. **Keep the choice in view.** The summary changed to “One person”. The first step still described the original audience. Repeat the selection beside Copy, for example “For the person whose key you chose”. Test switching back too.
2. **Distinguish a share action from a completed handover.** In a separate 390 px replay, “Share the picture” went straight to “Done. Now it is their turn” and ticked Paste. Give the simulation an “I shared it” step and a cancel path. In the real flow let people resume if they return without sharing.
3. **Make the link choice obvious.** Under “They cannot use a picture?” the first option still used one. Put “Use a link instead” first. Name the buttons “Use one link” and “Use a link and a picture”.
4. **Preserve the order.** “Copy these words too” can be chosen before the picture is pasted. Try “Paste the picture first, then copy these words”. Keep “Copy it again” available.

## Follow-up answers, simulated

| Visitor | What is it and who can read it? | If it fails | Use for real? |
| --- | --- | --- | --- |
| Phone | A way to hand over a Drive film. Anyone with the complete picture can watch. | Ask if the shop accepts pictures. | With a usable link. |
| Work laptop | A handover guide. Whoever has the picture can open it. | Ask the recipient in chat. | Yes, for an ordinary clip. |
| Client work | A choice of audience. I still need to confirm which one. | Stop and check the recipient. | After the choice and withdrawal are clear. |

Local Chromium, English, simulated controls only. The proposal says nothing is actually copied, sent or downloaded. Link choice and withdrawal are unfinished controls. Picture areas were masked. No real chat, clipboard, device handoff, permission change or delivery was tested.
