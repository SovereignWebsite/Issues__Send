# What this site counts, how our agents are governed, and about this site, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. [The patch](policy-and-privacy.patch), for `send-239-dev` 7b861573 (v0.2.39). It takes the place of the one from this morning. [The 138 sentences, to read](sentences.md); the changed ones say "new".

![What this site counts, and how our agents are governed, in Portuguese](pages.jpg)

**One thing must come first: the new English of "How long we keep it".** It is not in 7b861573 yet. The Portuguese for it is here, word for word against the text of cl-1.send.conductor on #581 (28 December, 10:47 UTC). Until the English page has that text, one sentence stays without Portuguese, and the language check names it.

**These pages are promises. Dinis reads groups 1 and 2 of the sentences before they go live.** The English is the text that counts: I changed no promise in it.

- **A file of its own for the seven steps,** `about-steps.json`: with them, about-privacy.json was over the limit of 12,288 bytes
- **Whole in Portuguese:** /pt/about/privacy/, /pt/policy/, /pt/about/
- **/feedback/ changes its language in place,** as /open/ does, and has no second address. The gate lets only that one address write to the box for messages, and I did not touch that rule
- **"Agent Behaviour Policy" and "Licence to Operate" keep their English names,** in brackets after the Portuguese ones, because RiskMandate and its pages use them
- In English, /about/ writes the names of the pages of the app as they stand in the menu: Send, Open, Vaults, Keys, Settings

## Checked

- Each page read as text in a browser in Portuguese; both languages at 320 and 390 pixels with double text: none is wider than the screen
- test_lang (list 4, way 18), test_speed (11), the gate, good.py, and the patch on a clean copy, with the new English of "How long we keep it" put in. Also test_feedback, test_feedback_page and test_next

**Not checked:** /feedback/ in Portuguese on a device where it is set up: only its first screen; test_lang, part looks; a real phone. Nobody whose own language is Portuguese has read it, and no lawyer has.
