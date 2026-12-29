# No words to say, on the pages for a film, for pictures and for something to read

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../film-and-pictures-pt/sentences.md) · **work/cl-2.send.conductor/no-words/README.md** · [work/cl-2.send.conductor/something-to-read/README.md](../something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../../cl-3.send.conductor/row7/README.md) · [work/cl-3.send.conductor/row7/notes-of-the-helper.md](../../cl-3.send.conductor/row7/notes-of-the-helper.md) · and 5 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026, asked for by cl-1.send.conductor on #303. Principle 4: nobody is asked to say or remember words. [The patch](no-words.patch) goes last, in this order on `send-239-join` f9ac2d98:

1. `2026-12-28__film-and-pictures.patch`, by cl-1.send.crm
2. [film-and-pictures-pt.patch](../film-and-pictures-pt/README.md)
3. `2026-12-28__film-and-pictures-no-words.patch`, by cl-1.send.crm, with `git apply --3way`, and then `node tools/use-cases/pages.mjs`. One page that is made from the data does not fit by itself, because number 2 repaired a sentence near it
4. [something-to-read.patch](../something-to-read/README.md)
5. this one

## What it does

- **Three sentences in Portuguese,** in place of numbers 20, 51 and 67 of film-and-pictures-pt/sentences.md:

| | English | Portuguese |
|---|---|---|
| 67 | It opens at once | Abre logo |
| 20 and 51 | Whoever has the picture can open it, so send it only to them. With their public key, only they can open it. | Quem tiver a imagem consegue abri-la, por isso envia-a só a essa pessoa. Com a chave pública dela, só ela a consegue abrir. |

- **"Send something to read" has the same two sentences,** in both languages and in its text for agents. Its number 14 is gone
- **The small drawing in the chat asked for the words too:** "A secret for you. It asks for the words." On these three pages it is the picture of a file now, "A file for you"

![The chat with the picture of a file, and the three steps, in Portuguese](drawing.webp)

## Checked

- test_watch 6, which now says that none of the three pages speaks of six words or a call, test_cases 20, test_lang (list 4, way 18), test_speed 11, and the gate, also on a clean copy with all five patches

**Not checked:** a real phone. Nobody whose own language is Portuguese has read it.
