# Ten pictures for the product site

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-221: Learn from the best: how other services for files and secrets present themselves, and what our site needs](../README.md)<br>
> **[Comment on issue #221](https://github.com/SovereignWebsite/Issues__Send/issues/221)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-221/)<br>
> Pages: [work/competitors.md](competitors.md) · **work/pictures.md** · [work/seo.md](seo.md) · [work/site-map.md](site-map.md)
<!-- /nav -->

For issues 221 and 223. The drawings in `home.html` are already made as code, and the whole page is about 136 KB. **Use those first.** This brief is for what is still missing, and for richer versions.

## One look

- **The place:** evening hills in soft layers, a low sun, a dark sky with few stars. Some pine trees in front.
- **The colours:** night `#0A1F33`, deep teal `#0E3A4A` and `#1F6A70`, glow `#5CD6C4`, amber `#F6A623`, coral `#E8745A`, paper `#F6F1E8`.
- **Our sign:** small coloured squares. They mean "locked". Every picture has them, and they turn into the thing itself.
- **The style:** flat shapes, clean edges, soft light only near the sun.

**Rules for all.** No real people or faces. No false screenshots. No marks or names of others. No hooded figures, and no numbers raining down. **No text inside the picture:** we add it as code, so that it can be read, translated and corrected.

**Files.** First choice: SVG with real shapes, not a photograph inside an SVG file. Second: WebP or JPEG, **at most 300 KB**. The preview for chats is a JPEG. Keep the large originals and tries out of git (issue 218). A picture made by an AI model is labelled as that, as issue 184 asks.

**Start every prompt with this:**

> Flat vector illustration, clean geometric shapes, crisp edges, no outlines, no texture. Evening scene: layered soft hills, a low amber sun, dark teal sky with a few small stars. Use only these colours: #0A1F33, #0E3A4A, #1F6A70, #5CD6C4, #F6A623, #E8745A, #F6F1E8. Small coloured squares are the motif for something locked. No text, no letters, no numbers, no logos, no people, no faces, no user interface, no padlocks. If you can, give me an SVG file made of real shapes and no embedded bitmap. If not, a PNG at the size given.

## The ten

| # | Where | Size | What it shows | Words for people who cannot see it |
|---|---|---|---|---|
| 1 | Preview for chats and posts, all pages | 1200 × 630 | Hills and sun. A paper sheet on the right turns into squares. Left half quiet, for our words | Evening hills. A sheet of paper turns into coloured squares |
| 2 | Home, first screen, wide | 2400 × 1200 | A trail of squares crosses the valley, from one lit window to another | Two lit houses on evening hills, with a trail of coloured squares between them |
| 3 | Home, first screen, phone | 900 × 1200 | The same, standing | The same words as 2 |
| 4 | Send a password | 1600 × 900 | Six cards in a fan: Saturn, blossom, monarch, alpine, helix, rocket | Six picture cards: a planet, a tree in blossom, a butterfly, mountains, a double helix, a rocket |
| 5 | How it works, four scenes | 1200 × 800 each | Sheet, squares, trail, sheet | One for each: a sheet of paper; it turns into squares; the squares cross the hills; it is whole again |
| 6 | Security and privacy, security consultancies | 1600 × 900 | One sheet crosses a window. Inside it is paper, outside only squares | Inside the window a sheet of paper is clear. Outside it is only coloured squares |
| 7 | MSPs, and Your own version | 1600 × 900 | One valley in three colour worlds, side by side | The same hills three times, each in other colours |
| 8 | Help | 1200 × 800 | A small lighthouse with a warm beam over the hills | A lighthouse shines over evening hills |
| 9 | Vaults, on Features | 1200 × 800 | Drawers built into the hillside, and one that glows | Drawers built into a hill. One is open and glows |
| 10 | For agents | 1200 × 800 | Two simple machines, like small boats on a lake, pass a square parcel | Two small boats pass a parcel of coloured squares on a lake |

## The prompts

Put the opening text above in front of each.

1. **Preview.** "Size 1200 by 630. The left 55 percent is calm dark sky and hills, for text that I add later. On the right, a large sheet of cream paper leans slightly. Its right half breaks up into small coloured squares that drift towards the sun. It must be clear at 300 pixels wide."
2. **Home, wide.** "Size 2400 by 1200. A wide valley between hills. Far left, low on a slope, a tiny house with one lit window. Far right, another. A gentle arc of small coloured squares flies from one to the other, over the sun. The upper left half stays dark and empty, for a headline."
3. **Home, phone.** "Size 900 by 1200, standing. The same valley and the same two houses. One is at the lower left, one at the upper right of the hills. The arc of squares rises between them. The top 45 percent is empty dark sky."
4. **Six cards.** "Size 1600 by 900. Six upright cards with rounded corners, spread like a fan, with no hand. The upper two thirds of each is a picture: a ringed planet, a blossom tree, a monarch butterfly, snowy mountains by a lake, a double helix, a rocket. The rings, petals, wings, lake reflections, steps of the helix and rocket trail are made of small coloured squares. The lower third of each card is plain cream." _We add the strip that holds the data by code. A model must never draw it: it would hold nothing, and fail to open._
5. **Four scenes.** "Four separate images, each 1200 by 800, with the same hills and the same place for the sun. One: a whole sheet of cream paper stands on the near hill at the left. Two: the same sheet, half turned into coloured squares. Three: only squares, crossing the valley in an arc. Four: the squares have become the same sheet again, on the hill at the right."
6. **The window.** "Size 1600 by 900. A large round window seen from inside a dark room, with evening hills outside. A sheet of cream paper crosses the glass. The part inside the room is clean paper with plain teal lines. The part outside is only coloured squares."
7. **Three worlds.** "Size 1600 by 900. Ignore the colour list for the outer two parts. The picture has three equal upright parts with clean straight edges. The same valley, the same sun and the same sheet of paper made of squares appear in each, at the same place. Left: plum, wine red and orange. Middle: the teal and amber from the list. Right: forest green and soft yellow."
8. **The lighthouse.** "Size 1200 by 800. A small cream lighthouse on a dark hill, right of the middle. Its warm amber beam sweeps to the left over the hills. In the beam, a few coloured squares join to make a small sheet of paper."
9. **The drawers.** "Size 1200 by 800. A hillside cut open like a cupboard, with twelve drawers in three rows. One drawer is open and glows amber. Neat sheets of paper stand inside it, each with an edge of coloured squares. Behind it are the evening hills."
10. **The boats.** "Size 1200 by 800. A still lake between the hills. Two small rounded machine boats with one round teal light each, no faces and no arms. One passes a cube made of coloured squares to the other over the water. The sun is reflected in the lake as squares."

## Before one goes live

- [ ] Nothing in it could be taken for a real code, brand or place
- [ ] It works in light and in dark, and at 390 pixels wide
- [ ] Under 300 KB, and the words for it are in the page
- [ ] The licence of the tool lets us publish it, checked and written down
