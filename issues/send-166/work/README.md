# 166: a strip that is read every time

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-166: Bring in the picture engine: a strip that carries real, encrypted data](../README.md)<br>
> **[Comment on issue #166](https://github.com/SovereignWebsite/Issues__Send/issues/166)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-166/)<br>
> Pages: **work/README.md**
<!-- /nav -->

`strip.mjs` draws bytes as a strip of coloured cells, and finds and reads one in a picture. One file, for browser and Node, no dependencies. **It is not encryption, and nobody has reviewed it.** No real secrets before 173.

## The cause

The old reader finds the strip by its longest dark lines, with one limit between dark and light for the whole picture.

- **Short strips.** It walks left from the dark right edge while a column has a dark run that touches the bottom and is longer than 15% of the height. In a short strip, 2 or 3 dark data cells above the bottom edge are enough. It then takes a data column for the edge and gets the wrong height. Two of the four colours count as dark, so this happens often. We predicted failures from that one column in 6,100 tries: 635 predicted, the same 635 failed, no others.
- **Dark surroundings.** They join the dark frame. The reader takes the edge of the whole picture for the frame.

## The change

- **Start and end marks:** upright bars as high as the strip, dark and light, 3 1 1 1 1 1 cells wide and the mirror of it. Every pixel row through the strip shows both. The reader tries every pair of marks, not one guess.
- **Its own light border,** 2 cells, is part of the drawing.
- **A fixed mask** spreads the four colours, whatever the bytes are. The reader learns the colours from 16 sample cells, then from all cells.
- **The version** is stored three times. This reader answers "newer" to a later strip.
- **Never wrong:** bytes come out only after the error correction (32 bytes in each block of at most 255) and a CRC-32 agree. A wrong answer is not impossible in theory. We saw none.

## Old and new

Random bytes: 60, 90, 120, 200 and 320, added together. For the damage: a strip of at most 1,600 pixels on a card of 2,000, on all four surroundings.

| | Old | New |
|---|---|---|
| Perfect copy, white | 463 of 500 | **5,000 of 5,000** |
| Perfect copy, light card | 456 of 500 | **5,000 of 5,000** |
| Perfect copy, dark card | 0 of 500 | **5,000 of 5,000** |
| Perfect copy, noisy picture | 153 of 500 | **5,000 of 5,000** |
| JPEG 90 / 70 / 50 | 70 / 69 / 67 of 100 | 100 / 100 / 100 |
| WebP 75 | 69 of 100 | 100 |
| Card made 1600 / 1280 / 800 wide | 70 / 62 / 67 of 100 | 100 / 100 / 100 |
| 800 wide, then JPEG 50 | 69 of 100 | 100 |
| Screenshot, other size, border | 38 of 100 | 100 |
| The same, then JPEG 70 | 40 of 100 | 100 |

New means 1,000 of 1,000 for each size on each surrounding. Also:

- **A third covered:** refused 1,500 of 1,500, never wrong.
- **No strip:** "none" in 100 of 100 noisy pictures. 49 million pixels took 1.2 seconds or less.
- **Strange pictures:** no crash. The reader stops after 2 seconds, and refuses more than 50 million pixels.
- **In Chromium,** with its own JPEG, WebP and resizing: 600 of 600. With 4,200 bytes: 27 of 30. The 3 failures were 800 wide with JPEG 50.
- **With 177:** 50 of 50 sealed secrets opened, at 700 wide with JPEG 60.

## How wide it must be

Width of the strip in the picture that **arrives**, border included, shape 4 to 1. Forty tries each. Steps of 20 to 40 pixels.

| Bytes | Cells, with border | All read, JPEG 70 | All read, JPEG 50 | Plan for (3 pixels a cell) |
|---|---|---|---|---|
| 60 | 68 x 17 | 140 | 140 | 204 |
| 90 | 76 x 18 | 140 | 160 | 228 |
| 120 | 76 x 19 | 140 | 160 | 228 |
| 200 | 92 x 24 | 160 | 210 | 276 |
| 320 | 108 x 27 | 210 | 240 | 324 |

## For the card designer

- **Width:** at least 45% of the card. Then 320 bytes still have 3 pixels a cell when the card arrives 800 wide.
- **Height:** follows from the width. About a quarter of it. `aspect: 8` gives a flatter strip with smaller cells, so make that one 60% wide or more.
- **Border:** 2 cells, already in the drawing. Do not cut it, round it or cover it. Outside it, anything goes.
- **Colours:** any four. One has lightness 80 or less, one 200 or more (0 to 255). They need to differ: two greys by 35 steps. `drawStrip` refuses the rest. 100 of 100 random accepted sets were read at 800 wide, JPEG 70.
- **Placing:** ask for the final size with `width`, on whole pixels, at least 3 pixels a cell. Do not scale, turn, mirror, blur or fade it.
- **Cover:** nothing on it, no logo and no text. It repairs small stains only. With 5% of the cells wrong, 23 of 200 strips with 320 bytes were read.

## Limits

- Not for cameras. It does not read a turned, mirrored or colour-inverted strip.
- One strip in a picture. With more, the first readable one from the top counts.
- 1 to 4,500 bytes. Not tried: a phone, a real chat app, a real photograph. The noisy picture is made by the test.

## What to review first

1. `unpack`: is it the only way out for bytes?
2. `findMarks`, `followMark`, `pairMarks`: can a picture made on purpose cost more than the 2 seconds?
3. "First from the top": can someone hide a second strip in a card, and does it matter?
4. The version and marks stay for ever once strips are in use. Are we happy with them?

## Run it

    npm install sharp && node test.mjs [old sgstrip.js]                 1 to 2 minutes, longer with the old one
    NODE_PATH=$(npm root -g) node browser-test.mjs                      1 minute, needs Playwright

    drawStrip(bytes, { width: 900 })    gives { width, height, data }, ready for ImageData
    readStrip(imageData)                gives { status, bytes }: ok, none, damaged, newer or refused
