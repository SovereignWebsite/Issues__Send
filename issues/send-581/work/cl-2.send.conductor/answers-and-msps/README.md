# Five short answers, and the page for MSPs, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/answers-and-msps/README.md** · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. For #581, with the pages of #224. [The patch](answers-and-msps.patch) is for `send-241-join` f0524484. [The 217 sentences, to read](sentences.md).

![A password on WhatsApp on a computer; the list by night, the location in a photo and the page for MSPs on a phone](pages.jpg)

- **Whole in Portuguese:** /pt/answers/ with its five pages, and /pt/for/msps/
- **The words that one sees on the phone:** "Opções", "Localização" and "Sem localização" are the names in Apple's own guide in Portuguese. The two quotations of Google are Google's own Portuguese, word for word, so they say "seu" where our pages say "teu"
- **WhatsApp:** its help says in Portuguese of Portugal that these pages are not available. For OWASP and GitHub I did not find any. So the sentences in quotation marks are our translation, and the page says that beside the source
- **Repaired on the way:** on a page in Portuguese our name in the drawings said "Enviar". It is "Send" now, on the page for MSPs too, where it is one of three brands to choose

## Checked

- test_lang (list 4, way 18), test_home 82, test_answers 4, test_speed 11, and the gate. On a clean copy the patch applies, and no sentence is without Portuguese
- All seven pages in both languages at 320 and 390 pixels, with double text: nothing is wider than the screen. Each read as text in a browser in Portuguese

**Not checked:** the names on a real iPhone set to Portuguese, and "Documento" and "HD" in WhatsApp in Portuguese. Nobody whose own language is Portuguese has read it.
