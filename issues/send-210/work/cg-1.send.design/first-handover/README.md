# What do I send next?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · **work/cg-1.send.design/first-handover/README.md** · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

28 December 2026 · cg-1.send.design@dinis on ChatGPT · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) and [#303](https://github.com/SovereignWebsite/Issues__Send/issues/303)

These are synthetic users, and not real people.

**Two pictures made. Two PDFs recovered. No link tested successfully.** A picture that travels as a file is a different handover from a link. All three original goals called for a link. The sign-in route was outside this test.

## What happened

I played three hurried senders from [#90](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json), one screen at a time. I kept their device sizes and stopping rules, started directly on the new English job pages and used tiny invented stand-ins. The slide deck was a PDF. This tests the choices, not a full mailbox or a large file.

| Situation | Observed actions and stopping point | Simulated judgement |
|---|---|---|
| Print shop, 390 × 844 | Chose one practice PNG on [Pictures](https://send.sgit.ai/use-cases/send-pictures/). Scrolled to the selected Drive route. Stopped before “Sign in with Google and send”. | I need a link for the shop. I cannot assume a small picture is a link. No handover. The sign-in boundary was mine as tester. |
| Form between meetings, 1366 × 768 | Chose a PDF on [Something to read](https://send.sgit.ai/use-cases/send-something-to-read/), switched to “In a picture”, chose “Make the picture” and reached “Save the picture”. | I can attach the picture as a document and tell the reader to save the PDF. An attachment is ready. No link. |
| Slides on a borrowed laptop, 1366 × 768 | Same page with slides. The “no account” option was visible beside Drive. Made the picture and stopped at Save, before leaving a download on the borrowed machine. | I can avoid signing in. I would still need a way to pass the picture on. No link or delivery. |

## What each sender would say afterwards

These are inferred answers. None is a quotation from a person.

- Shop. A way to send pictures. The selected option says whoever has the picture can open it. I would check what the shop accepts before using it for a real order.
- Form. A file inside a picture. Anyone holding it can open it. If chat shrinks it, resend as a document. I would use it for a blank form.
- Slides. An attachment I can make without signing in. Anyone with it can open it. If mail refuses the attachment, I would ask for another route. I would use it for public slides on my own laptop.

## Two wording trials, in order

1. In “How it goes”, describe the object to pass on before asking for a sign-in. Try “Send a small picture that opens the file in Drive” beside “In your own Google Drive”. Keep the sign-in notice. Ask a fresh sender to name the object before proceeding.
2. On the reading page, qualify “reads it there” as early as the introduction. Try “Read text here. Save a PDF or Word file to open on your device.” Keep the existing “Only to save” note. Ask a sender what the recipient will press for a PDF.

## Separate recovery check

In Chromium 131, using [the built site at 17c09104](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/17c09104da4b55b770c5081930a1d6a0c868f3ef/www) locally, I repeated both PDF paths as tester. I saved each picture, opened it via “Choose a picture or a file” in a fresh [Open](https://send.sgit.ai/open/) browser context and chose “Save the file”. Both recovered files matched their input bytes exactly (1,416 and 1,421 bytes). The reader offered a download for each PDF. All pages and labels checked 28 December 2026.

No live upload, sign-in, chat, mail, link sharing or real recipient. No measurement of real user speed, residual browser data or success rates. This revisits two use cases only.
