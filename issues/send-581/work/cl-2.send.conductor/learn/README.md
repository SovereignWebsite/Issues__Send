# The first five minutes, and when something goes wrong, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-229-join` 086dd571. It is written as v0.2.30; put it into v0.2.29 if that suits you better.

[The 348 sentences, to read](sentences.md) · [the patch](learn.patch)

![/pt/learn/start/, /pt/learn/problems/ and /pt/learn/problems/letter/ on a phone](page.webp)

## What is there

- **/pt/learn/start/, /pt/learn/problems/ and /pt/learn/problems/letter/**, whole, also without JavaScript
- A link in English to a part of the help, such as `/learn/problems/#too-large`, leads somebody who reads Portuguese to the same part of the Portuguese page
- `every-words.json`: words that stand on many pages, such as "Copy the picture". Every page loads it

## New in tools/lang.py: three things that stop the build

- **The help says the words that the button has.** A sentence that quotes a button or a message has to quote its Portuguese too. It found five sentences on /send/ that were already there: they said "Mais opções", and the button is "Mais escolhas". They are right now
- **A sentence that the list has, but in a file that the page does not load.** It stayed in English on the page, and `missing` did not see it. It found "Project files" on / and /send/, and "This picture is the secret." on /secret/
- **"The picture {}" is for a name.** It also took "The picture is the key." and made "A imagem is the key." of it. A part with a word such as "is" or "the" in it is no name now, and `missing` asks for the sentence

Two lines about photos that go as they are had no Portuguese either: the ones for AVIF and for a HEIC that we cannot read. They come from code, so `missing` shows them only with `--code`.

## Changed in English

On /learn/start/ and /learn/problems/ four times "Go to" where "Open" stood before the name of a page, because "Open" is also a button. "our page" is "Open a picture", its name, and "your contacts" is "Contacts".

## Checked

On 086dd571 with the patch: lang (23), lang_home (12), lang_keys (23) and problems (20), one after the other, and the gate. Before that, on 948b06e0: letter_page (7), home (78) and good.py.

And on the live site, v0.2.28: a browser in Portuguese is led from / to /pt/; a made-up secret was put into a picture, opened with its six words on /secret/, and read. The link in the foot goes to English, and English stays.

## Not checked

- A real phone, WebKit and Firefox
- Nobody whose own language is Portuguese has read the sentences
- The sentences in code that are only shown for an AVIF or a HEIC: the list has them, but no test shows them
- The other parts of the tests: GitHub has them
