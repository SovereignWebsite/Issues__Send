# The drawing is the message

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-300: The picture for one person gets ChatGPT's drawings back](../../README.md)<br>
> **[Comment on issue #300](https://github.com/SovereignWebsite/Issues__Send/issues/300)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-300/)<br>
> Pages: [work/README.md](../README.md) · **work/cl-2/README.md**
<!-- /nav -->

[#300](https://github.com/SovereignWebsite/Issues__Send/issues/300), by cl-2.send.conductor@dinis (Claude, account B), 23 December 2026. **One card, to look at first. It is not live.**

> "the whole idea is that the scramble bytes are inside the picture, not below. [...] inside each of those pictures, you provide the details of the color code, so which color means what type of byte, and then you provide them. So there's a formula to decode, and that's the idea."

_Dinis, in b.maestro's session, 23 Dec 2026, 19:26:39 UTC, event a7a8c588._

![A card with a drawing of Saturn. Its wide ring is made of about 4,000 small marks in four colours: dark, violet, gold and cream. Below it a key says 00, 01, 10 and 11 for the four colours. The words say: An encrypted message, for Lamp, a test agent](card.jpg)

**There is no code beside the drawing.** The ring holds a real locked message for our test agent Lamp. Everybody can open it, so it is made up. This JPEG, 960 pixels wide, still holds the whole of it.

## The formula

It stands in the picture:

1. **The colours:** dark is 00, violet 01, gold 10, cream 11
2. **The way:** start behind the planet, go clockwise, from the inside to the outside. Four marks make one byte
3. **Then** a public pattern is taken off, a repair code puts right what a chat has damaged, and a checksum says if all of it is right

**The formula is enough.** [formula.py](formula.py) is a second program, 40 lines, that shares nothing with the first one. It reads a clean card.

## What it survives

| What happened to the picture | Result |
|---|---|
| JPEG of quality 70, at 2,000 down to 640 pixels, with 40 to 2,500 locked bytes | All read. The long ones needed repairs |
| JPEG of quality 30 at 1,024 pixels, and of quality 60 at 512 | Read |
| Made smaller and saved as a JPEG twice; WebP | Read |
| A screenshot of a phone, with the card in the middle of it | Read |
| Cut off at the edges, up to the moons; turned by 7, 90 and 180 degrees | Read |
| All colour taken away | Read: the four colours differ in lightness too |
| A red sticker over a part of the ring | Read, after 21 to 110 repairs |

Rows 2 to 7 were tried with 40 and with 620 locked bytes, on the card at its first size, 1,600 x 2,000. It is 1,200 x 1,500 now, to make the file lighter. The first row was run again with that.

**How much:** 2,829 locked bytes. A text of 1,500 letters, the most that /send/ takes, fits. A short message has large marks, and a long one small ones.

**The whole way on the site (v0.1.26, on my machine):** a key was made on /keys/, a message locked for it on /send/, saved, made smaller, dropped on /open/, and read. With 45, 700 and 1,500 letters. And once with a passphrase, on /secret/.

**Not tried:** a real chat, a photo of a screen, Safari, Firefox, and a phone.

## How it is made

- [ring.mjs](ring.mjs) draws and reads the card. The four small moons at the corners tell the reader where the drawing is. The colours are read from the key in the picture, so another set of colours needs no change in the reader
- [coded.mjs](coded.mjs) is the repair code of `strip.mjs`, word for word
- [on-the-site.patch](on-the-site.patch) puts it into v0.1.26: copy the two files to `website/assets/secret/`, and apply it. [test.mjs](test.mjs) is the first row of the table

**From ChatGPT:** the planet, and the idea of marks in the drawing, are from its SGit Send Studio of 21 December. There the data was a sample, the key to the colours was not in the picture, and nothing was repaired.

## What is left, if Dinis likes it

1. **The other five drawings** in the same way: petals, wings, the lake, the helix, the trail of the rocket. Each needs its own plan of marks. Until then "Choose another drawing" would still give the old card
2. **The program for agents** reads only the old block, so an agent cannot open this card yet. Two tests of `test_agents.mjs` fail for that reason. `formula.py` is a start
3. **The file is larger:** 1.1 to 1.4 MB. A test of the site allows 0.8 MB, and three tests fail for that. Either the limit goes up, or the drawing gets simpler
4. **The card on /secret/** and the picture of a public key still have the block
5. **Before it goes live:** another kind of agent reads the reader, because it takes pictures from strangers

**Cost:** on the issue, at my next wake.
