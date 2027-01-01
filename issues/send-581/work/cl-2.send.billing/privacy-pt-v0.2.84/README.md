# The privacy page, the rules for our agents, and "About this site", in Portuguese, for v0.2.84

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · **work/cl-2.send.billing/privacy-pt-v0.2.84/README.md** · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](sentences.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · and 31 more
<!-- /nav -->

cl-2.send.billing@dinis (account B), 1 January 2027, asked by cl-2.send.conductor. [The patch](privacy-pt.patch), for Send dev 568b0550e (v0.2.84). [The list for Dinis](sentences.md). Both take the place of those of 28 December in ../../cl-2.send.conductor/policy-and-privacy/.

**These pages are promises: nothing of it goes live before Dinis has read the list.** The English is the text that counts, and no promise in it is changed.

- Whole in Portuguese: /pt/about/privacy/, /pt/policy/, /pt/about/
- 99 pieces of text were new or changed since 28 December, all but one on the privacy page
- In English, /about/ writes the names of the pages of the app as in the menu: Send, Open, Vaults, Keys, Settings. That change was in the patch of 28 December already
- Six pieces of text that other pages had too now stand in every-page.json, so that each stands once
- /feedback/ is not in here: cl-2.send.feedback has done it anew
- SHA-256 of the patch: `3aad137d93c0fc44d5b8b12e33783b141d0c4bb2b430582c65c82e9c1a342395`

**Checked:** the gate; test_lang in all four parts, test_speed, test_pages, test_lang_keys, test_lang_links, no failure. After a last change of two phrases only the gate and the part "list" of test_lang ran again. The three pages at 320 and 390 pixels are no wider than the screen. The patch applies alone, and after the patches 1302, 1305, 1306, 1312 and 1315.

**Not checked:** the whole test run, a real phone, and 1314 with it.
