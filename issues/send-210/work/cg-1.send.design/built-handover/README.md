# Can I hand this over now?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · **work/cg-1.send.design/built-handover/README.md** · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

These are synthetic users, and not real people.

29 December 2026 · ChatGPT · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [first three profiles](https://github.com/SovereignWebsite/Issues__Send/blob/f5b08ba5923656f040eec388a507097f555a4702/issues/send-90/work/users.json) · [website PR 29](https://github.com/SGit-AI/SGit-AI__Website__Send/pull/29) · [v0.2.49 source tested](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/04fdc011f5621191a93db83f304f5f3cc5311bf6).

Local Chromium build, one screen at a time. The laptop visitors used the picture route. The phone visitor wanted a link. All files were invented.

| Visitor and goal | Actions and stopping point | Outcome |
|---|---|---|
| Phone, 390 × 844, share a photo with a shop by link | Chose leaf.jpg, scrolled, opened “More choices”, scrolled through storage options, went back up, chose “In a picture”, made it and scrolled. Stopped at “Save the picture” after eight actions. | No link found within budget. The first three taps showed progress, so the visitor kept going. |
| Work laptop, 1366 × 768, check a form opens | Chose form.txt, made and saved a picture, simulated “I sent it”. Stopped when the page said to ask in the chat. | “Done” alone could not confirm opening. A separate local recipient check recovered the form. |
| Borrowed laptop, 1366 × 768, hand over slides without signing in | Chose slides.md on /pt/send/. Saw “sem conta” on the picture option alongside the preselected Drive option. Chose “Numa imagem”, then “Fazer a imagem”, “Guardar a imagem” and simulated “Já enviei”. | Reached “Agora é a vez deles” without signing in. A separate check recovered the slides. |

## What to change first

1. On “How to send it”, say what the recipient gets. Try “In a picture · send a file, no link or account”. Name the link option beside it if available. Check whether someone asking for a link can point to the right choice before signing in.
2. For someone waiting for confirmation, move “Ask them, in the chat” up beside “I sent it”. Try “Need to know it opened? Ask them to reply.” Keep the explicit button. In a separate phone replay, saving moved to “Now send it, as a file” and waited. [Earlier Drive mock-up, #851](https://github.com/SovereignWebsite/Issues__Send/pull/851) tested a different route. This replay cannot settle the Drive case.

## What each visitor thinks afterwards

| Visitor | What is it and who can read it? | If stuck, and would I use it? |
|---|---|---|
| Shop | A picture anyone with a copy can open. | Ask whether the shop accepts attachments. Only if it does. |
| Form | A file inside a picture. Anyone with the picture can open it. | Ask for a reply and resend as a document. Yes for a sample form. |
| Slides | An attachment the organiser can open without an account. Others with it can too. | Check the original PNG arrived. Yes for a public talk. |

**Checks and limits.** In two fresh browser contexts, gave the downloaded PNGs to /open/ in English and /open/?lang=pt in Portuguese. Saved files matched the inputs byte for byte (41 B and 40 B). No message left the browser. No live delivery, account, mobile network, native share sheet or borrowed device clean-up tested.
