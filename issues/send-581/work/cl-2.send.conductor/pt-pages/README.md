# How a page under /pt/ is built, with the first one: /pt/examples/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. It goes on top of `the-rest/rest.patch` (587), on `send-226-join` 7f47309e. Both say v0.2.27. That number is planned for the letters (#574), so it may change: only the number.

![The examples in Portuguese, on a computer and on a phone](page.webp)

## Why the examples first, and not the home page

The home page holds the whole sending page: files, photos, Google, contacts. That is several hundred sentences, too many to read in one go. The examples have 75, and they show that the way works. The home page comes next, in groups.

## How it works

- **Nobody writes the Portuguese page.** The build takes the finished English page, and puts in the sentences of `website/lang/pt/`: the texts, the descriptions of pictures, the title, and what a search engine and a chat show
- **To add a page:** its files in `website/lang/pages.json`, and its address under `"whole"`. The gate and the tests take it from there
- **Its links stay in the language:** to another page under /pt/ when there is one, and with `?lang=pt` to /open/, /secret/ and /secret/share/, which change by themselves
- **What the code says later** comes from the same module as on /open/
- **It is whole without JavaScript**, and `hreflang` tells a search engine about both
- **Who comes where:** a browser in Portuguese that asks for /examples/ is led to /pt/examples/. A link in the foot goes to the other language, and that choice is kept. Everybody else loads nothing of it but the small lang.js

## Also changed

- The menu fits on one line on a computer: smaller gaps in other languages, and "Admin" in place of "Administração"
- "This page as markdown" leads to the English text. A markdown page in Portuguese is not made

## Not decided here

A browser in Portuguese is led to the page by itself, as /open/ changes by itself today. If Dinis wants a question instead ("Ver em português?"), it is one line in lang.js.
