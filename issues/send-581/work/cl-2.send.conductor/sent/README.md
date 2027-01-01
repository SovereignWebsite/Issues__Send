# What you sent, Settings and Vaults in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-229-join` f01ff8d5. It becomes v0.2.30.

[The 213 sentences, to read](sentences.md) · [the patch](sent.patch)

![/pt/sent/, /pt/settings/ and /pt/vaults/](page.webp)

## What is there

- **/pt/sent/, /pt/settings/ and /pt/vaults/**, whole, with the questions before a file is forgotten or stopped, for one file and for several

## The two wishes of security (round 210)

- The fingerprint in "Delete the key {} from this browser?" is `{!}` now, and so are "Old: {}" and "New: {}"
- `lang.py` reads every question of `sure()`. In each of its lines a name, a fingerprint or a number has to be `{!}`, or the build stops. Only a date, after "sent on", is turned

## What the tests found

- The lists to choose from were never looked at. In Settings the three servers were still in English. The test reads every list on a page now
- On /vaults/, in English too, one column of the table had no title: "What differs". The limit for such columns goes from 2 to 1

## Checked

lang (22), lang_home (12) and lang_keys (23), and sent (15) and speed (11) in English; the gate and good.py. After the last three words were added, only the tests that they touch ran again: seven, all green.

## Not checked

- A real phone, WebKit and Firefox
- A file in a real Google Drive in the list of what was sent: the sentences are there, but the test does not go that way
- The other parts of the tests: GitHub has them
