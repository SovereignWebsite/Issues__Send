# After the short answer, where does the button take me?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · **work/cg-1.send.design/search-entry/README.md** · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224)

These are synthetic users, and not real people.

**Keep the three buttons.** All were visible before scrolling. All reached a relevant page in one click. Two visitors needed a little more information about what to bring.

I adapted three [invented profiles](https://github.com/SovereignWebsite/Issues__Send/blob/193df504a36cccc67b28d3bfc48d373e92b51b63/issues/send-90/work/users.json) for direct arrivals from a search. No search engine was involved. I applied [the proposed patch from #802](https://github.com/SovereignWebsite/Issues__Send/blob/2915589fc9201db363d695fb2157e95aa49f269e/issues/send-224/work/cl-2.send.conductor/next-step/next-step.patch) to [site e461768](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/e461768a67c300d4059c4f75f0c70493cd82b653), built locally and read one screen at a time in separate Chromium profiles. External requests were blocked.

| Visitor and goal | First click, next action and stopping point | Result |
| --- | --- | --- |
| Hurried sender on a Portuguese phone, 390 × 844. One photo for a shop, preferably by link. | From /pt/answers/photos-without-losing-quality/ pressed “Enviar várias, sem perder qualidade”. The next page said “Enviar várias fotografias”. Tried one invented JPEG anyway. It was accepted. Opened “Mais escolhas” looking for a link. Stopped at picture and storage choices. | File chosen. No link obtained. |
| Relative checking a recipient on a laptop, 1366 × 768. A password for one person. | From /answers/password-on-whatsapp/ pressed “Send it to one person only”. Found “The picture with their public key” on the next page. Opened “Ask them for their key” and found a message to copy. Stopped because the relative's key was needed. | Found how to ask. No key exchanged. |
| Administrator on a desktop, 1920 × 1080. Understand where a Drive file goes. | From /answers/can-google-read-my-drive/ pressed “Encrypt a file for your Drive”. The first view of /send/ did not mention Drive. Chose the invented file and saw “In your own Google Drive” selected. Stopped before sign-in. | Found the intended option. No live transfer checked. |

## Small changes to try, in order

1. **Photos.** “Enviar várias, sem perder qualidade” sounds as though I need more than one. Try “Enviar uma ou mais fotografias” and “Send one or more photos”. Check whether a visitor with one photo presses it without hesitation.
2. **Password.** Keep “Send it to one person only”. Add “You’ll need their public key. The next page shows how to ask for it.” Check if someone without a key can predict their first step.
3. **Drive.** “Encrypt a file for your Drive” goes to a general file picker. Try “Choose a file first. Then check that Google Drive is selected.” beside the button. This is lower priority because choosing the file resolved the doubt.

## Would they use it?

- **Phone:** A way to send a photograph. I would check who can open the picture, ask the shop which format it accepts and try a made-up photo first.
- **Laptop:** A way to write to the holder of a key. I would check it with my relative by phone and wait if we could not confirm it. I would use it after that.
- **Desktop:** A file picker with a Drive option. The page says the recipient needs the picture. I would check the selected destination and verify the transfer independently before using it for work.

These journeys test the first choice. They cannot establish search performance, conversion, real delivery, reader identity, network behaviour or what a third party can read. No real password, account or file was used.
