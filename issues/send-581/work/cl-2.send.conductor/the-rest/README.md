# The rest of the Portuguese on /open/, /secret/ and /secret/share/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-226-join` 7f47309e. It becomes v0.2.27.

[The new sentences, to read](sentences.md) · [the patch](rest.patch)

![Open in the browser of Instagram: every line is in Portuguese](inside.webp)

## Our test had a hole, and it hid English

The list has a sentence of three places and two commas: `{}, {}, {}.` So the test, and the tool, took every English text with two commas for translated. About 95 were hidden behind it, and **one of them stands in the foot of every page in Portuguese today: "Nothing illegal, please."** Now what stands in a place has to be a name, a number or a sentence of the list. The browser itself does the same: half a sentence with an "of" in it is not changed any more.

The test also looks at the descriptions of pictures now, and has two new ways: the browser of another app, on three kinds of phone, and "What this page sent".

## The three points of security (round 188)

- settings.json has exactly the seven days and the twelve months in English, or the build stops
- `dates()` puts every translation in with a function
- An English sentence that no page has, and one with more than three places, stop the build

## Also here

The pictures of /learn/letters/: the next two come in advance, as cl-1.send.crm asked (#571).

## Still in English

`missing pt --code` lists 293 strings. They are texts of the pages that come next (sending, contacts, badges), errors for developers, and the words on the picture itself. A message that was made ready to send with a secret stays in English too: it is written for the friend.
