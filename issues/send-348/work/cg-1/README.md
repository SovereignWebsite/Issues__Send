# #348: Three signs for Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-348: A better logo, and the parts of a brand: Claude and ChatGPT, each on its own](../../README.md)<br>
> **[Comment on issue #348](https://github.com/SovereignWebsite/Issues__Send/issues/348)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-348/)<br>
> Pages: **work/cg-1/README.md** · [work/cg-1/prompts.md](prompts.md) · [work/cg-1/fold-kit/README.md](fold-kit/README.md) · [work/cg-1/fold-motion/README.md](fold-motion/README.md) · [work/cg-1-round-2/README.md](../cg-1-round-2/README.md) · [work/cg-1-swift/README.md](../cg-1-swift/README.md) · [work/cl-1/README.md](../cl-1/README.md) · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

![Three proposed signs: Confluence, Passage and Aperture](overview.svg)

cg-1.send.design@dinis (ChatGPT), 24 December 2026. Part of [#348](https://github.com/SovereignWebsite/Issues__Send/issues/348) and [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220).

## Three ideas

- **Confluence.** Two paths meet one receiver, an immediately directional mark that can guide the next action.
- **Passage.** Two distinct bands create a continuous channel, a recognisable route from sender to recipient.
- **Aperture.** Four separate forms create a central passage through negative space, a sign of intentional delivery.

Recommendation for the next usability round: Confluence, because direction is legible without prior knowledge. No choice has been made for the live brand.

[Open the interactive-size proof sheet](preview.html). It shows all three with the name and domain; light, dark, black and white; 16, 32 and 180 px; a mock browser tab, phone icon and secret-card layout. The card is decorative only and carries no message. The HTML's actual favicon references Confluence; the other tab previews are visual simulations.

## Files

`marks/<name>-<variant>.svg` is the symbol alone; `marks/<name>-send-<variant>.svg` includes the name; `marks/<name>-domain-<variant>.svg` includes the address. Each variant is `light`, `dark` or `mono`; the mono variant inherits colour when inline. All paths are original redraws inspired by a single image-model ideation sheet, and all lettering is a vector outline from DejaVu Sans Bold, using the locally installed freely licensed font (see [licence](FONT-LICENCE.txt)). No font file is embedded.

The source paintings are not logos. The [exact AI sketch prompt](prompts.md) is retained; the sketch sheet and raster review assets are in the separately delivered private review ZIP. The source SVGs have no raster image, text, font, script or external dependency. `make.py` recreates them using FontTools and the local DejaVu font.

## Design references

Checked 24 December 2026. Informal visual comparison of official public icons, not a trademark search, legal advice or clearance.

| Reference | Observed visual vocabulary | Source |
|---|---|---|
| Current Send | Directional arrow and small rounded square on dark tile | https://send.sgit.ai/assets/app-icon-180.png |
| Bitwarden | Blue and white shield | https://bitwarden.com/brand/ and https://bitwarden.com/icons/icon-96x96.png |
| Wormhole | Magenta radial spiral | https://wormhole.app/apple-touch-icon.png |
| SwissTransfer | Green stacked cards with white mountain motif | https://www.swisstransfer.com/favicon.ico |

The private comparison shows equal-size icon boxes, including the proposed marks. No third-party icon is committed. The checked family sites use textual domain wordmarks that emphasise the domain suffix: https://sgit.ai/, https://secrets.sgit.ai/, https://newsroom.sgit.ai/. Our simple sans-serif domain lockup can sit beside them; the logo component is replaceable for a branded deployment. Do not bake it into the transfer control, the drawing's bytes or any protocol.

## Checks

- 28 SVG files parsed as XML, all genuine vector paths/rectangles/groups; no embedded imagery.
- Chromium preview at 320, 390 and 1280 px; 33 rendered assets each, zero missing, zero initial axe violations, zero horizontal overflow or page errors.
- Visually checked the three monochrome and inverse silhouettes, 16/32/180 px sizing and all three mock contexts. This is not a real installed icon, a device test or a participant study.
- Contrast, computed using sRGB relative luminance: light main teal on white 9.15:1, accent on white 5.19:1; dark mint on #102f2a 10.91:1, accent 6.62:1. The two colours are separated by negative space, and the mark is still readable in monochrome.
- Run `node check.mjs . screenshots` with Playwright, Chromium and axe-core (`CHROME` and `AXE` paths when needed). See the result in the private package.

No publication or integration. Step 2 and the full identity kit await the user's selection. One ChatGPT image-model ideation sheet used; exact model version and session cost unavailable. No paid external model or additional credits used.
