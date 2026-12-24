# Two of the six explaining pictures: ideas 4 and 6

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../send-184/README.md) / [send-372: How Send works, as infographics and short animations: made with the image and video models](../../README.md)<br>
> **[Comment on issue #372](https://github.com/SovereignWebsite/Issues__Send/issues/372)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-372/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/prompts.md](../cg-1/prompts.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 372. **No credits were used.** The scenes are drawn and moved with code. If Dinis says yes to a limit, a painted scene can go behind them.

## Idea 4: the words go another way

![Two people. Between them, a picture with a butterfly has gone along a road marked "in the chat", and six words go along another road marked "on a call". The friend waits with a question mark](words.webp)

[The moving picture](words.mp4), 8 seconds. The password becomes a picture and goes through the chat. The friend cannot open it. The words come on a call, and then it opens.

## Idea 6: two agents, one secret

![Two robots, and between them a window called "the log". In the log are only small coloured marks and the words "two: opened". The second robot holds the password](agents.webp)

[The moving picture](agents.mp4), 8 seconds. One agent locks the password, and it passes through the log as marks. The other agent opens it, and writes only "opened".

## What is true in them

- **Both cards are real,** made on send.sgit.ai on 24 December with the made-up password that you see. The butterfly opened with the six words of the picture. The Saturn is locked for our test agent Crumb, and opened with the key of Crumb
- **The marks in the log are real too:** the first 112 of that card
- **One thing is simpler than it is:** a real log would hold the whole picture or one long line of text

## The files

| File | For |
|---|---|
| `words.webp`, `agents.webp` | the still pictures, 1600 by 900, under 150 KB |
| `words.mp4`, `agents.mp4` | for the site, 1280 by 720, under 250 KB, no sound. They end where they begin |
| `scenes.js` | the two scenes: a drawing for each moment, wide or tall |
| `render.mjs` | makes a sheet of moments, or a film. It needs Playwright with Chromium, and ffmpeg |

**For films,** 1920 by 1080 and 1080 by 1920: in the public vault of drafts, folder `372-how-send-works`, and on [the page for Dinis](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send.conductor/drafts/).

**On the site:** show the still picture first. When a device asks for less motion, leave it there. The words under the pictures above are the sentences for people who cannot see them.

## Not done

- Nobody who does not know Send has looked at them for five seconds yet
- The look follows the drawings of the use cases, not the kit of #187, because the pages where they go look like that. If Dinis picks one look for all six, these can follow: the colours stand in one place
- The letters are DM Sans, under the SIL Open Font License
