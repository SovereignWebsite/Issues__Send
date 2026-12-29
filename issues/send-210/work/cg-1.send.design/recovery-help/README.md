# Can I get back to my picture?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · **work/cg-1.send.design/recovery-help/README.md** · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) with [#749 part 6](https://github.com/SovereignWebsite/Issues__Send/issues/749)

These are synthetic users, and not real people.

**All three found a next step. One lost it on returning from help.** A tablet visitor followed the name in the instructions, chose the button with that name and was asked for text instead of a picture.

I adapted the three recipients from [#90](https://github.com/SovereignWebsite/Issues__Send/blob/ed1a6d5fd1eac8bee35172fbd5b3b0c7f3ef7024/issues/send-90/work/users.json) to failed handovers. I used a [local v0.2.46 build](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c2407c18724296f1f37e617c14c88e22fe172de2), separate Chromium profiles and one screen at a time. The task was to find what to do next. No real messages or secrets were involved.

| Visitor | What happened and why they stopped | Recovery |
| --- | --- | --- |
| House sitter, phone, 390 × 844 | Pasted the bare /open/ address into Open. Scrolled and saw “This is only the address of a page.” There was no picture in the invented chat. Stopped to ask for the full link. | Yes, knew what to request. |
| Club treasurer, laptop, 1366 × 768 | Started on /learn/problems/ with a simulated report of misheard words. Chose “The passphrase does not open it”. Found the order check, the difference between generated and chosen words and the advice to call. Stopped to check the original handover. | Yes, found the advice in one click. |
| Cautious recipient, Portuguese tablet, 820 × 1180 | Gave Open a plain invented JPEG. Followed “O que podes fazer” to “A imagem não abre”. Followed “Abrir” back and pressed “Abrir”. Stopped at “Primeiro cola um link ou um texto encriptado.” I thought I had the wrong thing again. | Partial. Found the explanation but missed the file chooser on return. |

## Changes in order

1. **Picture help, step 2.** “Escolhe a imagem guardada em Abrir” and “Choose the saved picture on Open” point to a page using a button name. Try “Volta à página. Carrega em «Escolher imagem ou ficheiro» e escolhe a imagem guardada.” In English, “Go back to the page. Select ‘Choose a picture or a file’ and pick the saved picture.” Link the first sentence. Check whether the next click opens the file chooser.
2. **Open, empty input after the wrong click.** “Primeiro cola um link ou um texto encriptado.” Try “Cola aqui o link ou o texto encriptado. Tens uma imagem? Usa «Escolher imagem ou ficheiro».” Test this separately if visitors still take the wrong turn after step 2 changes.

## What each visitor took away

- **House sitter:** A page for opening deliveries. The address alone gives me no code. I would ask the sender and use it if I got the missing item.
- **Treasurer:** A way to open something with the matching words. Someone with both parts could read it. I would check by phone before using it for club business.
- **Tablet:** A reader for special pictures. I still cannot say who can open this one. I would ask for the original as a file and wait for help.

No successful decryption was attempted. The JPEG contained no message. This did not test chat compression, actual passphrase rejection, assistive technology or physical devices. These observations cannot estimate how often people get stuck.
