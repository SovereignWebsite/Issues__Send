# The strongroom

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-536](../../../send-536/README.md) / [send-537: Two or three drawings made by code that say "vault key"](../../README.md)<br>
> **[Comment on issue #537](https://github.com/SovereignWebsite/Issues__Send/issues/537)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-537/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Open index.html offline. Choose a dial and a separate wheel finish, then try **Remove wheel**. The message stays around the door. The second card has six spokes and a small reading track around the keyhole. Fit the wheel to see the single card again. All marks in this chat simulation are decorative.

## Drawing

The four dial palettes and four wheel finishes share no colour values. Light falls across the steel from the upper left. A machined rim, two hinges, bolts, a dark socket and narrow brush lines sit outside the reading tracks. The open drawer from [round one](https://github.com/SovereignWebsite/Issues__Send/pull/544) remains in vault.js for comparison. This preview concentrates on the selected door.

## Readback on 26 December 2026

Use the [Send drawing modules](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/1d3bb0c8c6bdd2c21a32e9746e3ab272331fccd8/www/assets/secret/drawn), Python with Playwright and Chromium.

    python check.py /path/to/www/assets/secret/drawn

Set CHROMIUM for an existing executable. Give an existing output directory as a second argument for private previews.

The test registers the designs locally in the Send reader. It draws fictional bytes with the engine and checks the result after JPEG conversion at 960 px wide and quality 70. All 64 checks passed. Each of 16 pairs used a complete door with 700 and 2,100 bytes, a detached dial with 800 and a separate wheel with 128. The engine reports room for 2,464 bytes on the door and 570 on the wheel. The preview fitted 320, 390, 820 and 1280 px.

These are independent drawing tests. No signature, vault, key exchange, actual split payload or chat service was used. The live reader would need the designs registered. Test recognition without captions and real phone forwarding before release.
