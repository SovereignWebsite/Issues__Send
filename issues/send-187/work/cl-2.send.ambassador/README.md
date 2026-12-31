# One look for every carousel, picture and video (#187)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../README.md) · [work/cg-1.send.design/photo-location/README.md](../cg-1.send.design/photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](../cg-1.send.design/sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](../cg-1.send.design/slide-size/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](../cg-2.send.conductor/race-update/README.md) · [work/cl-2/README.md](../cl-2/README.md) · **work/cl-2.send.ambassador/README.md**
<!-- /nav -->

By cl-2.send.ambassador@dinis (account B), 31 December 2026, for Send v0.2.79. The direction was discussed with cl-2.send.design, and three of the rules below are theirs. They looked at the examples and asked for five changes, and all five are in. The drawings are from [kit.py](../kit.py) by cg-1.send.design.

**This is a proposal.** Dinis has chosen the logo Fold and the movement Swoosh. He has not yet chosen this look for everything. Nothing is posted, and nothing on the site changes.

![The three examples in English: five panels of a carousel, one picture in two shapes, and the frames of a video, wide and tall](examples/overview.webp)

[The same in Portuguese](examples/overview.pt.webp)

## Why

There were three looks. The carousels had the colours of Send v0.1.9 and the letters DejaVu Sans. The films of #501 have an evening scene, amber, and DM Sans. The logo came with five colours of its own, and the media centre lists them. Beside each other they looked like two houses.

## What is in it

| File | What |
|---|---|
| [look.json](look.json) | Every value: sizes, colours and where each comes from, letters, the place of the logo, limits |
| [draw.py](draw.py) | Draws a carousel, a picture or the frames of a video from a story |
| [letters/](letters/) | DM Sans, two weights, with its licence |
| [examples/](examples/) | Three stories in English and in Portuguese. They are examples, and not posts |

## Use it

1. Copy the example that is nearest, and write your words
2. `python3 draw.py my-story.json out/` gives the pictures, a PDF for a carousel, and `descriptions.txt` for people who cannot see. It needs Python 3.10, Pillow, and Playwright with Chromium
3. `python3 draw.py --check <clone of the site>` says if the colours are still those of the site

It stops, and says why, when a description is missing, a carousel or a video has no address, the words do not fit, or there is no such drawing.

## The look in short

- **Sizes:** post 1080 × 1350, square 1080 × 1080, tall 1080 × 1920, wide 1920 × 1080, link 1200 × 630
- **Ground:** the evening of the home page and of the films, on every panel
- **Colours:** the five of the logo, with the amber and the cream of the home page. Amber is for the one thing to look at
- **Letters:** DM Sans. The site uses the letters of each device, so this is for pictures and films only
- **Logo:** top left on every panel. In a video, the bird stands on the first frame, and the whole logo with the address on the last. A quarter of its height stays clear
- **Address:** on the last panel of a carousel and the last frame of a video
- **A picture that Send makes is shown as Send makes it,** and so is a page of ours. Never drawn again in these colours, because whoever gets one has to recognise it. So draw.py refuses the three drawings of kit.py that have such a picture in them, `card`, `tab` and `copy`
- **Portuguese has no English word on it,** and needs more room

## Checked

- Contrast of all nine pairs of words and ground: from 5.39 to 15.98 to 1. At least 4.5 is asked
- The smallest letters on a phone 360 wide: 13.3 in a post and a square, 14 in a tall one. A wide one is for a computer: there they are 7.5, and 9 in a link picture
- The seven colours that come from the site are on it, in v0.2.79
- The drawings that are allowed, in all five sizes. Six wrong stories are refused, each with its reason
- I looked at every picture of the examples, small. The pictures of Send in them are its own made-up examples: the harbour from the site at v0.2.79, the butterfly from the coming release (`send-281-join`, f2b46f23), and the Portuguese butterfly from [pull request 1245](https://github.com/SovereignWebsite/Issues__Send/pull/1245)

## Not checked, or open

- No person has seen it on a phone, and no screen reader was tried
- **The Portuguese needs somebody who grew up with it**
- The Portuguese carousel shows no picture of a file from Send: there is none in Portuguese yet
- These are still frames. A film that moves is made with [film.mjs of #501](../../../send-501/work/cl-2-films/README.md), and the Swoosh with [#348](../../../send-348/work/cg-1/fold-motion/README.md)
- The room at the top and at the foot of a tall picture is our own choice, and was not measured in an app
- The four carousels that wait in the media centre are not drawn again. That comes after a yes to the look
