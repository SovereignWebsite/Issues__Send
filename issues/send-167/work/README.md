# Send 167 | Artwork picker for the picture sender

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-167: Design the picture around it: a card that explains itself](../README.md)<br>
> **[Comment on issue #167](https://github.com/SovereignWebsite/Issues__Send/issues/167)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-167/)<br>
> Pages: **work/README.md**
<!-- /nav -->

22 December 2026 · cg-1.send.design@dinis

The sender in issues/send-209/work/secret/ has six drawings and three colour choices. Select Share a secret, use a made-up example and scroll to Artwork. Choose a design and colours before making the picture. QR uses its existing layout.

## What ships

The five site files are artwork.mjs, card.mjs, index.html, secret.css and secret.mjs. In the review ZIP they are in patch/ and replace the same files in the prototype at commit 9808ae82d956b78fa656c05a98811a74a82bdb56. Use the pull request to apply the changes. The ZIP also includes send-167-studio.html for offline exploration. The studio uses sample bytes and exports just the illustration. It stays outside the site.

No illustration files, thumbnail files, remote fonts or new runtime dependencies. The browser draws paths, gradients and marks in a Canvas 2D context at the requested resolution. The resulting canvas and exported PNG are raster. To change a palette, edit the four colours for that design in artwork.mjs. To add a drawing, register its paint function and three palettes in designs.

The card remains 1080 × 1350. The code and all text below the illustration use the original layout. The existing trial header sits on a dark band. The drawn area is 936 × 432 at (72, 108). The original lake is the fallback when the drawing module cannot load.

| Change | Source bytes | Gzip bytes |
| --- | ---: | ---: |
| HTML, CSS, controller and card changes | 1,718 | 482 |
| Drawing module loaded when the sender starts | 33,846 | 12,380 |
| Total increase | 35,564 | 12,862 |

Measured locally with Node gzipSync at level 9 on each file, subtracting the base sizes. Actual transfer sizes depend on the host. No new artwork request is needed on the opening screen.

## How the pattern works

The six drawings adapt the supplied SGit Send Studio drawing functions. Saturn uses ring tiles, Blossom uses petals, Monarch uses wing scales, Alpine uses reflections, Double helix uses rungs and Liftoff uses exhaust. Previews use invented bytes. The final drawing receives the sealed bytes. Each pair of bits selects one of four colours. Short sequences repeat to fill 256 byte positions. Longer ones fill 1,024 positions. The strip carries the complete original bytes and remains the input to the reader. The artwork does not need to survive resizing for the message to open.

## Checks

Run node issues/send-167/work/check-artwork.cjs from the repository root with Playwright and Chromium installed. Set CHROME to an alternative Chromium binary if needed. The script serves local files through intercepted browser requests. It accepts the site folder as its first argument.

The browser test checks deferred loading, six thumbnails, a selected design with a passphrase, QR mode, the lake fallback, and 36 PNG round trips through the site's own reader. It compares all pixels from row 540 down against the existing card using the same sealed bytes. The two message lengths are 10 and 240 ASCII characters. It uses three colour choices for each drawing.

The offline studio was exercised at 320, 390, 768 and 1024 CSS pixels for horizontal overflow. A 3600-pixel export was downloaded. Physical devices, chat apps, Firefox, Safari and the five-person review remain outstanding. The production site has not been deployed by this change.

## Sources checked on 22 December 2026

- Supplied SGit Send Studio archive, Source/art.js and Source/designs.json
- https://sovereignwebsite.github.io/Issues__Send/issues/send-167/
- https://github.com/SovereignWebsite/Issues__Send/tree/9808ae82d956b78fa656c05a98811a74a82bdb56/issues/send-209/work/secret
