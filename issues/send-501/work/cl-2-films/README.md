# Four films with words on the screen, and no sound yet (#501)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../../../send-521/README.md) / [send-501: The media centre: see, review and download every film, picture and animation, in the admin section](../../README.md)<br>
> **[Comment on issue #501](https://github.com/SovereignWebsite/Issues__Send/issues/501)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-501/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · **work/cl-2-films/README.md** · [work/cl-2-voice/README.md](../cl-2-voice/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026.

![One moment of each film: a picture on its way into a chat, a password and the planet that it became, two people and a public key, and two robots with a log between them](films.webp)

The films are in the public vault of drafts, folder `501-films-with-words`, each one wide (1920 by 1080) and tall (1080 by 1920). With `media.patch` they stand first in the [media centre](https://send.sgit.ai/admin/media/), to see, to approve and to download. **Nothing is posted.**

| Film | Long | The words, on the screen now and for the voice later |
|---|---|---|
| **Send an encrypted file as a picture** (new) | 25 s | Drop a file on Send. Your browser encrypts it, and makes one picture of it. Send the picture in any chat, as a file. Your friend opens it on Send, and there is your photo. No account, and nothing to install. |
| **Send a password as a picture** | 29 s | This is a password. Your browser encrypts it, on your own device. The coloured marks are the encrypted password. A planet, a butterfly, a lake: you choose the look. Send it in any chat. We never get it. Whoever has this picture can open it. |
| **A password that only one person can open** | 27 s | You make two keys. Give the public one to anybody. Your friend encrypts a password for that key. What comes back is a picture. Only your private key opens it. Not even your friend can. And your private key never left your browser. |
| **Two agents, one secret** | 30 s | One agent needs a password that another one has. In the chat, it would stay in the log. So it is encrypted for the public key of the second agent. The log holds only coloured marks. The second agent opens it with its private key. And it writes down one word: opened. |

The Swoosh opens and ends each film. The movement is the one that Dinis likes, slower, and it waits at each sentence.

## What is true in them

- **All cards are new and real,** with the new logo, made with the pages of v0.2.15. The three of the password were opened, with no words to type (#522). The one for one person opened with its key, and did not open in the browser of the friend. For the agents: the page Open says that the key of our test agent Crumb fits
- **The marks that fly, and the marks in the log, are the marks of those cards**
- **The box and the page that opens the file are the real pages.** The chat, the phone and the photo are drawn
- "We never get it": the page that makes the picture of a password talks to no server
- "Your private key never left your browser": true as long as the person does not save a copy of it somewhere else

## Not there

- **The voice.** It waits for Dinis's yes: about 25 cents for the four, if the price is the same as last time
- **"The picture in the chat, the words on a call"** waits for the two pictures of #522
- They are 25 to 30 seconds, and the wish was 20 to 25. Faster, the sentences are hard to read. With a voice they may become shorter
- Seen as single moments, not by a person who watched them from beginning to end

## Make them again

`node film.mjs film <file|hidden|mine|agents> <wide|tall>`. It needs Playwright and ffmpeg. The words and the times are in `films.js`. `cards.mjs` and `marks.mjs` make the cards new. Beside them have to lie the cards from the vault (`501-films-with-words/cards/`), the letters from `issues/send-372/work/cl-2/` (`dm-500.woff2`, `dm-700.woff2`), and `swoosh.js`, `motion.js` and `index.html` from `issues/send-348/work/cg-1/fold-motion/`, each with `fold-` before its name.

## How to put them in the media centre

`git apply media.patch`, and copy `media/*.webp` to `website/assets/media/`. For `send-214-join` at 3e73b0d7. The state of the four short animations did not change: these films can take their place when Dinis says so.
