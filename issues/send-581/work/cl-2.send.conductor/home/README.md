# The home page in Portuguese, /pt/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For `send-227-join` 651b8220, on top of the patch of #585 (590). It becomes v0.2.28.

[The 622 sentences, to read](sentences.md) · [the patch](home.patch)

![The home page in Portuguese, on a computer and on a phone](page.webp)

## What is there

- **The whole page, and all that the box says on the way:** a secret, a file, a photo and what is taken off it, the design of the picture, your own Google Drive, somebody's key, a swap
- **The message for a friend.** "I sent you a secret as a picture ..." stood in English also when the page was Portuguese. Now it is in the language of the page, on /secret/ and /secret/share/ too, with the message that asks for a key and the one with a swap
- The words are in small files with the names `send-*.json` and `home-*.json`. /send/ uses the same box, so most of its words are there already

## What the tests found on the way

- "Choose a file" became "Ficheiro Choose a": the sentence `{} file` was far too broad. It is `.{} file` now
- Such a short pattern counts only when each part is one word, a size, or a sentence of the list. The tool, the browser and the test have the same rule
- Six more sentences came to light on /open/ and in a zip

## Checked

test_lang (22) and the new test_lang_home (12): a secret, a file and a photo, each way that they can go, with every choice opened, and no English word on any screen. In English nothing changed: home (78), photo (74), Google (29), swap (24), pictures of files (21), speed (11), letters (6), inside (7), one part of test_secret (19). The gate and good.py. All on this machine with DejaVu Sans.

## Not checked, and still open

- A real phone, WebKit and Firefox
- What the box says while a file goes to a real Google Drive: the sentences are there, but the test in Portuguese does not go that way
- The pictures themselves say their words in English ("A secret for you"), as before. Only the card creator can make one in Portuguese
- The page loads 45 KB of words after it stands. It is readable before that
