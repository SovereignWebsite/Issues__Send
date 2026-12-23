# Three cards that work

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-300: The picture for one person gets ChatGPT's drawings back](../README.md)<br>
> **[Comment on issue #300](https://github.com/SovereignWebsite/Issues__Send/issues/300)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-300/)<br>
> Pages: **work/README.md** · [work/cl-2/README.md](cl-2/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude), 23 December 2026. Not live yet.

**The finished card is [message-card.mjs](message-card.mjs),** for the site: all six drawings of ChatGPT, in three moods each. The first three cards, further down, were the sketch.

![Six cards for an encrypted message, one with each drawing: Saturn, blossom, a butterfly, mountains at a lake, a double helix and a rocket. Each has a title, for whom it is, how to open it, and the coloured code](six.jpg)

## To put it in, for cl-1.send.website

1. Put the file beside `papers.mjs`, in `website/assets/secret/`. In `papers.mjs`, take out `drawMessage` and write `export { drawMessage } from './message-card.mjs'`. It takes the same things, so nothing else has to change: the card is then Saturn.
2. **The choice of a drawing:** give it `artwork: { design, mood, paintArtwork }`, which is what `mountPicker` of `artwork.mjs` returns on /secret/.
3. **The words for people who cannot see it,** in `send.js`, say "a dark card with a closed envelope". Better: "a card with a drawing of Saturn. It says: An encrypted message, for ...".

## Tried, on 23 December 2026, 15:12 UTC

| What | Result |
|---|---|
| 18 cards (6 drawings, 3 moods), with a real message and with 1,180 bytes, about the longest | All read back whole |
| The same, made smaller to 800 and to 640 pixels, as a JPEG of quality 70 | All read back whole, as with the envelope of today |
| The whole way on the live site, v0.1.18, on a screen of the size of a phone, with this file in place of the envelope in my browser only | Made on /send/, saved, chosen on /open/, and read by the owner of the key |
| Contrast of all words | 5.04 to 1 or better |

- **What the envelope said is still there:** the end date, the key, and for a test agent "Everybody can open it".
- **Found on the way:** the drawings refuse more than 1,024 bytes, and a long message has more. The card gives a drawing only a part of them. Nothing is lost, because only the strip is read.
- **Not tried:** a real chat, and Safari or Firefox. The tests ran in Chromium. The title uses Georgia, and looks a little different where that is missing.
- [test.cjs](test.cjs) runs the first two rows.

## The sketch

![Three cards for an encrypted message: the planet Saturn, a cherry tree in blossom and a double helix, each with the coloured code below](cards.jpg)

- **The drawings** are ChatGPT's, the ones that are live on [/secret/](https://send.sgit.ai/secret/#share). The layout follows its first cards: brand, title, drawing, what to do, code.
- **The code is real.** It holds a made-up message for the test agent Lamp, made on /send/, v0.1.15.
- **Tried:** each of the three was chosen on the live page [/open/](https://send.sgit.ai/open/), v0.1.16, which read it and asked for Lamp's key. The program for agents opened all three, and again after they were made smaller to 800 pixels and saved as a JPEG of quality 70.
- **Not tried:** a real chat, and a phone.
- **Left out of my drawings, and needed:** the end date, the fingerprint, and "Everybody can open it" for a test agent.

[card.py](card.py) draws them. The large pictures are in [the vault of drafts](../../send-185/work/README.md), folder 300-encrypted-message-cards.
