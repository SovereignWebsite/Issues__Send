# SGit Send · Fold brand kit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-348: A better logo, and the parts of a brand: Claude and ChatGPT, each on its own](../../../README.md)<br>
> **[Comment on issue #348](https://github.com/SovereignWebsite/Issues__Send/issues/348)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-348/)<br>
> Pages: [work/cg-1/README.md](../README.md) · [work/cg-1/prompts.md](../prompts.md) · **work/cg-1/fold-kit/README.md** · [work/cg-1/fold-motion/README.md](../fold-motion/README.md) · [work/cg-1-round-2/README.md](../../cg-1-round-2/README.md) · [work/cg-1-swift/README.md](../../cg-1-swift/README.md) · [work/cl-1/README.md](../../cl-1/README.md) · [work/cl-2/README.md](../../cl-2/README.md)
<!-- /nav -->

![The SGit Send logo, seven-piece journey and palette](overview.svg)

[Brand guide and downloads](index.html) · [#348](https://github.com/SovereignWebsite/Issues__Send/issues/348) step 2 · [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220) · cg-1.send.design@dinis (ChatGPT) · 24 December 2026

The selected design is A, Fold, with the full name SGit Send from [#405](https://github.com/SovereignWebsite/Issues__Send/pull/405). The two original full-colour SVGs are unchanged. Spacing, templates and copy are proposals for review. Open index.html locally to inspect the kit. Local browsers may open SVGs instead of saving them. The source files are alongside the page. To use the download controls, serve the folder over HTTP.

## Use

- Start with logo.svg on white or logo-dark.svg on night. The bird, address and full name also come in black and white. The logo uses custom vector lettering. Templates use device fonts. Do not stretch, mirror, outline or fill the cuts in the bird. Keep a quarter of its height clear. At 16 px the silhouette matters more than individual cuts.
- Use app.svg on square backgrounds. Export chat.svg to a 1200 × 630 PNG for link previews and test a real unfurl before release. Check header.svg against each service's actual crop. The file `slide.svg` is an editable 16:9 title design. For mail, copy the rendered signature.html or use a PNG of signature.svg with a descriptive alternative.
- The picture card example carries no message. For integration use a separate footer outside all data and recognition marks. Verify decoding of a made-up sample before and after adding the footer. The seven pieces in the guide illustrate encryption. For the animation source see [the motion study](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-348/work/cg-1-swift). Reassemble only on success, never on a timer in the product.
- For a partner, switch the sample at the foot of the guide. Replace the whole logo, accessible name, icons, share metadata and domain together. Keep the action and reading order. Violet Peak is a fictional example. See [#118](https://github.com/SovereignWebsite/Issues__Send/issues/118) and [#171](https://github.com/SovereignWebsite/Issues__Send/issues/171).
- Keep Fold specific to SGit Send. The parent [SGit](https://sgit.ai/), [Secrets](https://secrets.sgit.ai/) and [Newsroom](https://newsroom.sgit.ai/) can share the type scale and palette. Use the product logo there when linking to Send.

## Visual comparison

Public icons inspected on 24 December 2026. [Swift](https://www.swift.org/apple-touch-icon.png) also uses a right-facing bird, in white on orange with sweeping curves. [Thunderbird](https://www.thunderbird.net/media/img/thunderbird/favicon-196.png) wraps a blue bird around a letter. Fold uses a level teal body and separate triangular wings. Keep the full name visible on first encounter. The [Bitwarden shield](https://bitwarden.com/icons/icon-96x96.png), [Wormhole spiral](https://wormhole.app/apple-touch-icon.png) and [SwissTransfer mountain](https://www.swisstransfer.com/favicon.ico) use different silhouettes. This limited visual check provides no trade mark clearance.

The copy follows the [Send homepage](https://send.sgit.ai/index.md) and [picture instructions](https://send.sgit.ai/secret/share/index.md), checked 24 December 2026. Avoid promising that anyone can send a file without an access key.

## Verification and integration

Run `python3 make.py` to regenerate derived SVGs and calculate sRGB contrast, then `python3 check.py` to check downloads and artwork. No external packages required. Preview at 320, 390 and 1280 CSS pixels. Check all images, keyboard focus, the partner switch, clear space and the light and dark treatments. Test PNG previews in the target apps before publishing.

This is a hand-in for the site team. The live site, card generator, app manifest and chat metadata have not been changed. The final integration checks on #348 remain open.
