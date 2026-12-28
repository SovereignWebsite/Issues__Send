# What this site counts, how our agents are governed, and about this site, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/board/README.md](../board/README.md) · [work/cl-2.send.conductor/board/sentences.md](../board/sentences.md) · [work/cl-2.send.conductor/bounty/README.md](../bounty/README.md) · [work/cl-2.send.conductor/home/README.md](../home/README.md) · [work/cl-2.send.conductor/home/sentences.md](../home/sentences.md) · [work/cl-2.send.conductor/how/README.md](../how/README.md) · [work/cl-2.send.conductor/how/sentences.md](../how/sentences.md) · [work/cl-2.send.conductor/keys/README.md](../keys/README.md) · [work/cl-2.send.conductor/keys/sentences.md](../keys/sentences.md) · [work/cl-2.send.conductor/learn/README.md](../learn/README.md) · [work/cl-2.send.conductor/learn/sentences.md](../learn/sentences.md) · and 19 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. [The patch](policy-and-privacy.patch), for `send-237-join` cbd31ae0 **with `use-and-for.patch` of #642 on it**. [The 136 sentences, to read](sentences.md).

![What this site counts, and how our agents are governed, in Portuguese](pages.jpg)

**These pages are promises. Dinis reads groups 1 and 2 of the sentences before they go live.** The English is the text that counts: I changed no promise in it.

- **Whole in Portuguese:** /pt/about/privacy/, /pt/policy/, /pt/about/
- **/feedback/ changes its language in place,** as /open/ does, and has no second address. The gate lets only that one address write to the box for messages, and I did not touch that rule
- **"Agent Behaviour Policy" and "Licence to Operate" keep their English names,** in brackets after the Portuguese ones, because RiskMandate and its pages use them
- In English, /about/ writes the names of the pages of the app as they stand in the menu: Send, Open, Vaults, Keys, Settings

## Checked

- Each page read as text in a browser in Portuguese; both languages at 320 and 390 pixels with double text: none is wider than the screen
- test_lang (list 4, way 16), test_speed (11), test_feedback (10), test_feedback_page (2), the gate, good.py, and the patch on a clean copy

**Not checked:** /feedback/ in Portuguese on a device where it is set up: only its first screen; test_lang, part looks; a real phone. Nobody whose own language is Portuguese has read it, and no lawyer has.
