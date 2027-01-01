# The photo tool and the card maker in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. [The patch](photo-and-cards.patch), for `send-236-dev` 89596748 **with `tools.patch` of #626 on it**. [The 193 sentences, to read](sentences.md).

![Make a card, and See and remove what a photo says, in Portuguese](pages.jpg)

**Whole in Portuguese:** /pt/tools/cards/ and /pt/tools/photo-data/. With them every tool is, but for /tools/heic-test/, a page to measure on an iPhone.

## Changed in the code

- **A card is in the language of its page.** On /pt/tools/cards/ it starts in Portuguese, also in a browser in English. On the English page the browser decides, as before
- **What a photo says is never translated:** its names, its phone, its place in words, its notes and the name of the file. A photo with the title "Passphrase" would have got another title on the page
- **The date is written in the language of the page,** "24 de dezembro de 2026"
- **The box for the words of a card** had the id `words`. The site never translates what has that id, because it is where a passphrase stands. It is `word-box` now
- Lines made of several sentences are several texts now, so each one is found in the list. In English nothing changes on the page

## Checked

- Both tools used in a browser in Portuguese, with made-up photos, and every text that came up read. A new test in test_lang, part way, does the main part of it again
- test_lang (list 4, way 15), test_tools (cards 6, look 5), test_photo (tool 11, pages 6, module 29), the gate on a clean copy

**Not checked:** test_lang, part looks; the other parts of test_photo; a real phone; nobody whose own language is Portuguese has read it.
