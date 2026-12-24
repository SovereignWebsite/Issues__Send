# Four of the six explaining pictures: ideas 3, 4, 5 and 6

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../send-184/README.md) / [send-372: How Send works, as infographics and short animations: made with the image and video models](../../README.md)<br>
> **[Comment on issue #372](https://github.com/SovereignWebsite/Issues__Send/issues/372)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-372/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/prompts.md](../cg-1/prompts.md) · [work/cg-1/stills/README.md](../cg-1/stills/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 372. **No credits were used.** The scenes are drawn and moved with code. If Dinis says yes to a limit, a painted scene can go behind them.

## Idea 3: a password inside a picture

![On the left a note with the password tulip-ladder-42. Small coloured marks fly from it to a picture on the right, and there they are the ring of a planet](hidden.webp)

[The moving picture](hidden.mp4), 8 seconds. Marks leave the password and come together as a planet, then as a butterfly, then as a lake, and go back into the password.

## Idea 5: only for you

![Two people. A picture of your public key goes along a road from you to your friend. A picture of a planet comes back along a road marked "encrypted". You hold a gold key](mine.webp)

[The moving picture](mine.mp4), 8 seconds. You give your public key. Your friend encrypts the password with it. What comes back opens only with your key.

## Idea 4: the words go another way

![Two people. Between them, a picture with a butterfly has gone along a road marked "in the chat", and six words go along another road marked "on a call". The friend waits with a question mark](words.webp)

[The moving picture](words.mp4), 8 seconds. The password becomes a picture and goes through the chat. The friend cannot open it. The words come on a call, and then it opens.

## Idea 6: two agents, one secret

![Two robots, and between them a window called "the log". In the log are only small coloured marks and the words "two: opened". The second robot holds the password](agents.webp)

[The moving picture](agents.mp4), 8 seconds. One agent locks the password, and it passes through the log as marks. The other agent opens it, and writes only "opened".

## What is true in them

- **Ideas 3 and 5: the five cards are real,** made with the pages of v0.1.40, run on my own machine, because the live site does not have the lake yet. The three of idea 3 opened with their words. The one of idea 5 is encrypted with the public key that you see. It opened with that key, and did not open in the browser of the friend
- **The marks that fly in idea 3 are the marks of those three cards,** at their own places and in their own colours, without the dark ones. `marks.mjs` reads them with the reader of the site
- **The padlock in idea 5 is our own card of a public key.** The issue says no padlocks if there is a better idea. This one is what people really get and give
- **Ideas 4 and 6: both cards are real,** made on send.sgit.ai on 24 December with the made-up password that you see. The butterfly opened with the six words of the picture. The Saturn is encrypted for our test agent Crumb, and opened with the key of Crumb
- **The marks in the log are real too:** the first 112 of that card
- **One thing is simpler than it is:** a real log would hold the whole picture or one long line of text

## The files

| File | For |
|---|---|
| `hidden.webp`, `mine.webp`, `words.webp`, `agents.webp` | the still pictures, 1600 by 900, under 150 KB |
| `hidden.mp4`, `mine.mp4`, `words.mp4`, `agents.mp4` | for the site, 1280 by 720, under 300 KB, no sound. They end where they begin. A sharper one of idea 3, 436 KB, is `hidden/site.mp4` in the vault |
| `scenes.js`, `hidden.js` | the four scenes: a drawing for each moment, wide or tall |
| `make-cards.mjs`, `marks.mjs` | make the cards of ideas 3 and 5, and read their marks |
| `render.mjs` | makes a still picture, a sheet of moments, or a film. It needs Playwright with Chromium, and ffmpeg |

**For films,** 1920 by 1080 and 1080 by 1920: in the public vault of drafts, folder `372-how-send-works`, and on [the page for Dinis](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send.conductor/drafts/).

**On the site:** show the still picture first. When a device asks for less motion, leave it there. The words under the pictures above are the sentences for people who cannot see them.

## Changed on 24 December, 11:30 UTC

- **Idea 5 says "public key" and "encrypted",** and not "open lock" and "locked" (#386), also on its two cards. They were made with the pages of v0.1.43 and the patch of #386
- **The card of idea 4 is new,** with the line "Open this picture at". It was made and opened on the live site, v0.1.41

## Not done

- Nobody who does not know Send has looked at them for five seconds yet
- The look follows the drawings of the use cases, not the kit of #187, because the pages where they go look like that. If Dinis picks one look for all six, these can follow: the colours stand in one place
- The letters are DM Sans, under the SIL Open Font License
