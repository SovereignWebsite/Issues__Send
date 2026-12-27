# Letter tiles for SGit Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../send-554/README.md) / [send-555: A card that says itself how it is read: your own letters as the drawing](../../README.md)<br>
> **[Comment on issue #555](https://github.com/SovereignWebsite/Issues__Send/issues/555)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-555/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Open `index.html` locally. Try AÇÃO, 2027, 12J or a heart. Choose Clear to start your own. This is a simulated card for the alphabet part of [#555](https://github.com/SovereignWebsite/Issues__Send/issues/555). No message, key, storage or network access.

## For the maker

Load `letters.js` as a classic script. `Letters.grid('ação')` returns a new 64 × 48 row-major Uint8Array of occupied cells. One to four signs fit the grid. Invalid input raises RangeError. Keep the maker's checks on the final layout and message size. The decorative colours in this preview have no meaning.

The 51 signs use drawn strokes and polygons. Accents share headroom so the baseline stays level. Zero has a clear centre and a narrower outline than O. One has a sloping top. The capitals include Á À Â Ã É Ê Í Ó Ô Õ Ú Ü Ç. Composed and decomposed spellings give the same cells. The reader needs no font.

## Checks on 26 December 2026

Run `node check.mjs` for 12,755 distinct examples including all 10,000 four-digit strings, every ordered pair, repeated signs and mixed words. The checks also distinguish all 51 signs at every position in a run of As.

To repeat the limits check, save lines 6 to 50 of the [reference geometry](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/3c28c66d84eeca06529706d5c97d82a5f87e0790/site/factory/dinis-cruz/cl-1/send.crm/letters/shape.mjs#L6-L50) as a local `geometry.mjs` beside the test, then run `node check.mjs ./geometry.mjs`. This uses only the grid functions. Every sample read back identically. The minimum was 316 cells (limit 100 or more). The maxima were 305 patches (limit 384) and 218 band bytes (limit 330).

Offline Chromium at 320, 390 and 1280 px passed keyboard selection, examples, invalid text, fifth-sign handling and width checks. Axe 4.10.2 reported no violations in the tested final state. Real phone, chat compression, message capacity and opening a card remain for integration. No changes to the reader or format.

## Taller letters

Compared with [the accepted design](https://github.com/SovereignWebsite/Issues__Send/tree/d94473fe6b6fb7178b8e31c66b7c4feef2ebb09b/issues/send-555/work/cg-1.send.design) on 26 December 2026. Occupied cells measure drawing area. Actual message capacity still depends on the maker.

| Sample | Rows before | Rows now | Cells before | Cells now |
|---|---:|---:|---:|---:|
| 2027 | 18 | 32 | 530 | 851 |
| 12J | 24 | 38 | 639 | 1,021 |
| AÇÃO | 26 | 42 | 526 | 859 |
| OLÁ | 31 | 43 | 675 | 964 |
