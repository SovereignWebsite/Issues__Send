# Beacon

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-522](../../../send-522/README.md) / [send-539: Pictures in two parts: the encrypted message in one, the key in the other, and one sees which is which](../../README.md)<br>
> **[Comment on issue #539](https://github.com/SovereignWebsite/Issues__Send/issues/539)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-539/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

## Second round, 26 December 2026

Open **beacon.html** in the private review folder for the working local simulation. The source page **index.html** alone is a visual preview. Nothing is sent. Only use fictional samples.

Pick one of four cool seas and one of four warm lamps. A wide curved strip carries the message and a square panel carries the key. Try greyscale, the two torn edges and both orders. The shapes, headings and matching mark give cues without colour. The portrait option is a visual study only.

## Build and check

Use the [Send site checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/1d3bb0c8c6bdd2c21a32e9746e3ab272331fccd8), Python, Playwright and Chromium. Copy this folder outside Git before building. The build verifies the pinned [Send strip source](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1d3bb0c8c6bdd2c21a32e9746e3ab272331fccd8/www/assets/secret/strip.mjs), wraps its exports for offline use and copies its licence. Set CHROMIUM if needed.

    python build.py /path/to/site
    python check.py

Each part stores a simulation version, part type, four-byte random mark and payload in a Send strip. The receiver straightens the wave before calling readStrip. It reads the mark from each picture and checks the match before trying the fictional message. The drawing uses a fresh browser AES-GCM key held in memory. No server, vault or live recipient.

## Evidence and limits

Chromium checked 320, 390, 820 and 1280 px, desktop drag, both orders, a mismatched part and a covered lamp. All 16 colour combinations read as whole, message and key JPEGs at 960 px wide and quality 70. A separate document with its own state received just two JPEG files, key first, and opened the fictional text.

Use the file chooser only for this Beacon simulation. The envelope and wave layout are proposals for [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522). The production /open/ page does not have this adapter. Real chat forwarding, cropping, first-time recognition and production integration remain untested.
