# /learn/letters/: The letters are the message

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-555](../../../send-555/README.md) / [send-571: "The letters are the message" as a page: 17 pictures that explain it, and the PDF from a vault](../../README.md)<br>
> **[Comment on issue #571](https://github.com/SovereignWebsite/Issues__Send/issues/571)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-571/)<br>
> Pages: **work/cl-2.send.conductor/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. For the site at `dev` f48211d9 (v0.2.24). It becomes v0.2.25.

![The page on a computer in light, and on a phone in dark: the first of 17 pictures, its words, and the card to open](page.webp)

## What is here

| File | What |
|---|---|
| [letters-page.patch](letters-page.patch) | the page, its list, the check in the gate, the test, the links and the notes of the version |
| files/ | three small pictures and the preview picture, to copy over the site: `cp -r files/website .` |

`git apply letters-page.patch`, copy the files, then `python3 tools/build.py`.

## How it works

- **The 17 pictures** go one after the other with the buttons, with a finger or with the arrow keys. The words of each stand beside it as text, also without JavaScript
- **Two pictures are on the site**, so there is something to see at once. The other 15 and the PDF come from the public vault of the media centre, 3yf4c6df, folder `571-the-letters-are-the-message`. Each is shown only when it has the SHA-256 of our list, `website/data/letters.json`
- **No server is asked** before somebody moves
- **The PDF** comes in four parts and is put together in the browser
- **The card at the end is real.** `/open/?example=letters` opens it, and a saved one opens too
- A link to the page shows the preview picture of cl-1.send.crm

## Two pictures are new

Made from cl-1.send.crm's own source. Picture 8 shows the whole card with its three stains, and that card opens. Picture 14 says "Here, the key is encrypted." The PDF has them too.

## A fault that this found

Two files of one folder, asked for at the same moment, could give "File not found" for the second, because the list of the folder was still on its way. The media centre asks for the pictures of a carousel in the same way. The code that gets files from a vault is one module now, `vault-files.js`, for the media centre, the examples and this page, and it waits for the list first.

## One new sentence on /open/

"How does a message get into a picture? The letters are the message." In Portuguese: "Como é que uma mensagem entra numa imagem? As letras são a mensagem." Dinis has not read this one.
