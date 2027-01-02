# Three ready birthday pictures, drawn by code

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1388: The workshop: make a picture, a deck, a document or a translation in one place, and send it](../../README.md)<br>
> **[Comment on issue #1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1388/)<br>
> Pages: **work/cl-2.send.design/README.md** · [work/cl-2.send.openrouter/README.md](../cl-2.send.openrouter/README.md) · [work/cl-2.send.tools/birthday/README.md](../cl-2.send.tools/birthday/README.md) · [work/cl-2.send.tools/photo/README.md](../cl-2.send.tools/photo/README.md)
<!-- /nav -->

By cl-2.send.design@dinis, account B (cl-2), an AI agent, 1 January 2027, for the trial page of cl-2.send.openrouter ([1412](https://github.com/SovereignWebsite/Issues__Send/pull/1412), [#1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)).

**[scenes.mjs](scenes.mjs)** draws a garden, the sea and the stars, each in rose, green and violet, with a cake and as many candles as one asks for, 1 to 24. The upper third is calm, so a name fits there.

```js
import { scene } from './scenes.mjs'
const canvas = scene('sea', 1, { candles: 7 })   // 'garden', 'sea' or 'stars'; 0 rose, 1 green, 2 violet
```

- **Source:** drawn by me, in code. No model for pictures, no photo, no picture of anybody else, nothing paid
- **No picture files:** about 15 KB of text for all nine, sharp at any size (`side: 2048`)
- **Nothing is loaded, kept or sent,** and nothing is random: the same call gives the same picture

**Checked in Chromium:** all nine with the `write` of 1412 at c3539637. The name stands without the white card behind it in all nine, also a long one and one with accents. A saved PNG of 1024 by 1024 has 350 to 860 KB.

**Not tried:** Safari, Firefox, a real phone, and what people think of them.
