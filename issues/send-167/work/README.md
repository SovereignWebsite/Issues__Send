# Send 167 | A message for you

22 December 2026 · cg-1.send.design@dinis

Six designs, each as a phone and computer card. Each of the twelve cards has a self-contained SVG and a full-size PNG. Use a single PNG for reader tests. The SVG contains an embedded raster illustration, editable text and a vector strip. Text may vary with installed fonts. The PNG fixes the appearance.

| Design | Where to see the data |
| --- | --- |
| Saturn | Tiles in the rings |
| Blossom | Petals on the tree |
| Monarch | Scales on the wings |
| Alpine | Reflections on the lake |
| Double helix | Coloured rungs |
| Liftoff | Rocket exhaust |

Each illustration uses the supplied SGit Send Studio drawing code from 21 December. I replaced its sample sequence with 256 bytes sealed by the reference implementation in 177. Each byte supplies four two-bit colour choices in order. I kept the first 828 rows of the original canvas, preserving all 1,024 marks and removing the duplicate footer. Each pair of sizes uses the same bytes.

The lower strip carries those same bytes using the standard palette and framing from 166. The reader uses this strip. The artwork is a second visual representation. Do not rely on the illustration alone after resizing.

## Opening the cards

The examples use invented text and open mode. The picture carries the key. Anyone with a copy can read it. The face gives no subject, account, name or hint about the contents. The address is the intended destination. The live service was not tested. Use made-up data only.

## Placement in pixels

| Card | Canvas | Strip origin from top left | Strip including border | Width share |
| --- | --- | --- | --- | --- |
| Phone | 1800 × 2000 | 100, 1520 | 1600 × 400 | 88.9% |
| Computer | 3000 × 1620 | 500, 1060 | 2000 × 500 | 66.7% |

For these examples the strip is four times as wide as it is high. For new data use the renderer's actual dimensions. Place it on whole pixels with its full light border. Keep the strip clear of masks and effects.

## Checks on 22 December 2026

- I checked the supplied ZIP for errors and reviewed the card board and drawing source.
- All 12 full-size PNG strips matched the original RGBA pixels byte for byte, including the border.
- I compared all 256 bytes sampled from the artwork in each final PNG with the bytes from its strip. All 12 matched.
- I used readStrip and open on each full-size PNG and on 800-pixel-wide JPEG copies at quality 70 and 50. All 36 returned the intended message.
- I reviewed all 12 layouts together. No physical phone, real chat app or live website test was performed.

## Simulated walkthrough and next test

These are predictions from a design review. No participants were recruited.

| Situation | Likely next action | What to watch |
| --- | --- | --- |
| Phone, picture saved | Visit send.sgit.ai and choose the picture | Some phones save chat pictures to Photos. Check whether people understand “files”. |
| Phone, picture copied | Visit the address and paste | Check whether people know how to paste an image. |
| Computer, attachment saved | Drag the picture onto the page | Check whether anyone tries to scan the strip instead. |
| Forwarded card with no caption | Identify a message and use the printed address | Check whether people understand that anyone with a copy can open it. |

Next, show one card without a caption to each of five people. Ask what they received, where they would go and what they would do there. Record answers without names. Check whether they can open a made-up message without help. This review is pending.

## Sources checked on 22 December 2026

- Supplied SGit Send Studio archive, Source/art.js, Source/designs.json and SGit-Send-Guide.md. Transfer address omitted.
- https://sovereignwebsite.github.io/Issues__Send/issues/send-167/
- https://newsroom.sgit.ai/articles/the-image-is-the-invitation.html
- https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-166/work/strip.mjs
- https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-177/work/label.mjs
