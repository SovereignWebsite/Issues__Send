# Send, Keys and Contacts in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-228-join` 897f7cab. It becomes v0.2.29.

[The 423 sentences, to read](sentences.md) · [the patch](keys.patch)

![/pt/send/, /pt/keys/ and /pt/contacts/](page.webp)

## What is there

- **/pt/send/, /pt/keys/ and /pt/contacts/**, whole: a key and its backup, the keyring, the badges, everything removed from a browser, and the people one sends to
- **The questions that the browser itself asks.** "Delete the key ... from this browser?" is no part of the page, so it stayed in English on every page. `sure()` in ui.js asks in the language of the page. It is used in all such questions, also under /sent/, whose sentences come with that page
- **The message that asks somebody for something**, on /keys/, is in the language of the page
- The faults that the pinned code names ("This key is damaged or incomplete ...") are in the list, and `unused` looks there and in the data about our agents too

## A fault in the build, repaired

A page without boot.js could not have an address in Portuguese: lang.js stood before the script of the head, and the build stopped. It stands after it now.

## Checked

The new test_lang_keys (12): each step above, with every fold open, in Portuguese, and with a contact whose name is a word of ours. In English: contacts (40), badges (22), sent (13), device (6), policy (31), speed (11). The gate and good.py. In the full run of the speed test, with another test beside it, one count was one request too high ("/ asks for 18"). Alone it is green, here and without this patch.

## Not checked

- A real phone, WebKit and Firefox
- A key that is sealed in an account, and an old key without a backup: the sentences are there, but the test does not go that way
- The other parts of the tests: GitHub has them
