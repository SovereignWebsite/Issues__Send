# Prices, phone, your own site and who it is for, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. [The patch](use-and-for.patch), for `send-237-dev` 23702b94 **with `login.patch` of #635 on it**. [The 244 sentences, to read](sentences.md).

![Prices, and People who hand over logins, in Portuguese](pages.jpg)

**Whole in Portuguese:** /pt/use/, /pt/use/pricing/, /pt/use/phone/, /pt/use/embed/, /pt/for/, /pt/for/handing-over-logins/, /pt/for/ai-agents/. The English pages do not change.

- **Prices say the same in both languages:** £5 once, what is free, what is never charged for, and that the plans are ideas and no promise
- **On a phone,** the three things that the icon offers are in English, because a phone reads them from one file for all languages. The page says so
- **In the build:** the label of a box of code is translated in the page as it is served too. Before, only the code of the page did it, so a reader without JavaScript heard it in English

## Checked

- Each page read as text in a browser in Portuguese
- Each page in both languages at 320 and 390 pixels, at normal and double text: none is wider than the screen
- test_lang (list 4, way 16), test_speed (11), the gate and good.py, and the patch on a clean copy

**Not checked:** test_lang, part looks; a real phone; the names of the menus of an iPhone and of Android in Portuguese ("Adicionar ao ecrã principal", "Instalar aplicação"), which I wrote from what I know and not from a phone. Nobody whose own language is Portuguese has read it.
