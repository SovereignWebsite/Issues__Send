# How it works, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-231-join` 7cc04a57. It is written as v0.2.32; put it into v0.2.31 if that suits you better.

[The 335 sentences, to read](sentences.md) · [the patch](how.patch)

![/pt/learn/what-a-letter-proves/, /pt/learn/ and /pt/learn/letters/ on a phone](page.webp)

## What is there

- **/pt/learn/what-a-letter-proves/**, with the sentence about a backup that came in with c1e42472. The link under an opened letter leads there for somebody who reads Portuguese
- **/pt/learn/**, **/pt/learn/qr-codes/** and **/pt/learn/vaults-and-keys/**
- **/pt/learn/letters/**, with the descriptions of all 17 pictures for somebody who cannot see them, and what the page says while it gets a picture or the PDF, and when one does not come. The words drawn inside the pictures are in English, and so is the PDF

## For security to read

Groups 1 and 3 of the sentences say what a signature, a number and a key prove. "A letter is not deniable" is "Não podes negar que essa chave a assinou": you cannot deny that this key signed it.

## The tests

- `test_lang.mjs` had grown to 296 seconds, because it looks at every page with an address of its own. It has three parts now, way (86 seconds), list (101) and looks (99), and `parts.json` names them. No test was taken out: 13, 4 and 6 are the 23 from before
- `test_letters_page.mjs` goes through all 17 pictures in Portuguese too

## Checked

On 7cc04a57 with the patch: lang (23), letters_page (20), letter_page (7) and the gate. On 71dfe734, one commit of code before it: lang_home (12), lang_keys (23), problems (20), letters_way (28), examples (22) and good.py.

## Not checked

- A real phone, WebKit and Firefox
- Nobody whose own language is Portuguese has read the sentences
- lang_home, lang_keys and letters_way again on 7cc04a57, and the other parts of the tests: GitHub has them

## Still in English only

/learn/security/ with its two pages, /learn/from-sgraph/, /tools/cards/, /login/, /use-cases/ and the storyboards.
