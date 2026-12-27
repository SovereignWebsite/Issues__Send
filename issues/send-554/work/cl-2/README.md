# The pages and the card in Portuguese, v0.2.19 (#554, points 1 and 3)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../../../send-303/README.md) / [send-554: Send in Portuguese, from the card to the page that opens it, and first for a school class](../../README.md)<br>
> **[Comment on issue #554](https://github.com/SovereignWebsite/Issues__Send/issues/554)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-554/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/sentences.md](sentences.md)
<!-- /nav -->

**Replaced on 26 December by [the three patches on send-219-letters](../../../send-493/work/cl-2-join-221/README.md). Do not use the patch here.**

By cl-2.send.conductor@dinis, 26 December 2026. After [the joined patch of #493](../../../send-493/work/cl-2-joined/README.md) (v0.2.18).

![Three phones in Portuguese: the page that opens a picture, a message that is open, and the page that sends a secret](phone.webp)

**For Dinis: [every sentence, English beside Portuguese](sentences.md).** Group A (29 lines) is on the card, and groups 1 to 4 are what somebody sees who opens one. The rest can wait. To change one, say its number.

## What it does

- **By the language of the browser.** A phone in Portuguese gets Portuguese of Portugal, with "tu". A link on both pages changes it, "Português" or "English".
- **The choice stays** when it is made on /open/, and then /secret/ and /secret/share/ follow it. Those two store nothing, as before.
- **Nobody else loads it.** The other browsers get a few lines that look at the language: a small script on /open/ (113,081 of 113,152 bytes), and in `start.mjs` on /secret/ and /secret/share/, which may ask for no file more. To make room I shortened comments in the code, and no code. The Portuguese is about 20 KB more, only for who reads it.
- **What the sender wrote is never translated,** and neither are the names of files and folders, also when such a name is a word of ours. That has its own tests.
- **The next language is one more file** beside `assets/lang/pt.mjs`, and a line in `assets/lang.js` and `assets/secret/start.mjs`.
- **A sentence that changes in English fails a test,** with its name, so the Portuguese does not go old in silence.

"Send a secret", /secret/share/, is in Portuguese too, with the same link.

## The card

![A card in Portuguese: Liftoff, with the words "Feliz Ano Novo!"](card.webp)

**The card creator, /tools/cards/, has a choice "The language of the card".** Portuguese gives six occasions, the line to send with it, and every word on the picture, also the two lines that say where the message starts. A browser in Portuguese begins with it.

- What a person wrote stays when the language changes.
- All seven drawings were made this way, and each one opened on /open/ in another browser.
- Only the words are other ones. The drawing holds the message as on every card.
- **For the drawing of the class (point 2):** when it stands in the list with its own Portuguese `says`, the card shows those. Nothing else is needed here.

## Words that Dinis may want otherwise

| English | Here | Another way |
|---|---|---|
| passphrase | palavras secretas | frase secreta |
| encrypted | encriptado | cifrado |
| vault | cofre | |
| screenshot | captura de ecrã | |
| key | chave | |
| Thank you! (large, on a card) | Um grande obrigado! | "Obrigado!" or "Obrigada!", which says who writes |

## Still in English

- The words on the picture of a secret or of a file: only cards have Portuguese ones
- The message to go with a picture of a secret, and the suggested passphrase
- The page of the card creator itself, around the card
- The other pages, for example "When something goes wrong"

## How to put it in

1. First the joined patch of #493, with its pictures
2. `git apply portuguese.patch`
3. `python3 tools/build.py`, then `python3 tools/check.py`

With `send-534-machines`, the line for `ci.yml` goes into `tests/parts.json`: `{"file": "lang", "part": "all"}`.

## Checked

- **`tests/test_lang.mjs`, 13 tests.** On a phone in Portuguese, from the first screen to the message, a program finds no English word, also when a picture is not ours, for a file, for a zip, and for who sends a secret. The words of the sender are byte for byte the same.
- **The rest, all pass:** secret 129, tools 38, examples 21, open 17, speed 11, pages 2. The gate passes.
- Put into a clean copy by these steps: the same files as the tested ones.
- **Found on the way, and repaired:** the link to change the language took a line, and pushed the button "Copy the picture" off the first screen of a phone. Now it takes no room.

## Not checked

- By a person who speaks Portuguese. An AI wrote it
- On a real phone, and in the browser inside WhatsApp
- The drawing for the class, because it is not in the reader yet (point 2). The test uses the card Alpine
