# Beacon

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-522](../../../send-522/README.md) / [send-539: Pictures in two parts: the encrypted message in one, the key in the other, and one sees which is which](../../README.md)<br>
> **[Comment on issue #539](https://github.com/SovereignWebsite/Issues__Send/issues/539)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-539/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Open index.html in a modern Chromium browser. Local simulation for [#539](https://github.com/SovereignWebsite/Issues__Send/issues/539) and [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522), 26 December 2026. All content is fictional. There is no sending service or external file input.

## Try the three views

1. Whole. Anyone with the whole picture has the key. Press Send the whole picture to try the receiver. Once sent, tearing is disabled.
2. New pair. Tear it in two. Compare the edges and the eight-character mark. Join before sending, or send the halves separately. In real use they would go through different channels. Drag either drawing to Open, or use the buttons. Check the missing half, try a different key, then supply the match. Repeat in reverse order.
3. For one person. A portrait replaces the lantern cells. This is a visual proposal only. No private recipient or identity check exists in the demo.

Try all three palettes and Greyscale. The wide wave, tall tower and complete landscape keep different silhouettes. The captions repeat the instructions. Reduced motion suppresses the join animation.

## What the test covers

The 48 by 18 wave contains a 12-byte IV and 96 bytes of encrypted content including the authentication tag. The 16 by 16 lantern contains a fresh 256-bit key. The fictional message uses browser AES-GCM. The independent random mark shapes the torn edge and is authenticated with the message. It is a visual hint, not proof of a match.

Each send redraws the picture at 960 pixels wide, encodes a quality 0.70 JPEG and reads the cell centres from decoded pixels. This local reader knows the layout and uses the in-page mark and half identity. It does not recognise arbitrary files. No Send wire format or service integration is implied.

Run `python check.py` with Playwright and Chromium. Set CHROMIUM for an existing executable. An optional output directory receives private previews. Checked at 320, 390, 820 and 1280 CSS pixels. Whole, both orders, internal desktop drag, mismatched halves, three palettes, byte comparisons and covered lantern checks passed. A first-time reader assessment and design selection remain open.
