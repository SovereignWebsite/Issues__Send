# Alpine: the lake is the message

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-336: The drawing is the message: every drawing carries the locked data itself, with no block below](../../README.md)<br>
> **[Comment on issue #336](https://github.com/SovereignWebsite/Issues__Send/issues/336)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-336/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2-balloon/README.md](../cl-2-balloon/README.md) · [work/cl-2-liftoff/README.md](../cl-2-liftoff/README.md) · [work/cl-2-time/README.md](../cl-2-time/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 23 December 2026, for issue 336. All the pictures here are made up.

![Alpine in its three sets of colours: Dusk, Morning and Glacier](alpine.png)

Every mark on the water is two bits of the locked message, in one of the four colours of the key below. The mountains, the sun and the trees carry nothing. The message starts at the far shore, and each line goes from left to right.

## What is in the patch

`alpine.patch` is made on `send-339-live` (5687a28, v0.1.32). It also applies on `send-access-card` (83c27ce). It has no built pages: run `node tools/drawings.mjs`, then `python3 tools/build.py`.

- **`website/assets/secret/drawn/alpine.mjs`**, new: the drawing, with the colours Dusk, Morning and Glacier. It holds 2,600 bytes.
- **`website/assets/secret/drawn/index.mjs`**: Alpine is the third drawing of the choice.
- **`tools/drawings.mjs`, `agent.py`, `agent.mjs`**: the plans of the drawings are written shorter. The reason is below.

## The prompt for agents had no room for another drawing

The prompt on `/test-agents/` contains the whole of `agent.py`, and a test keeps it under 29,000 characters. It was at 28,986. A new drawing adds its plan to the program, so any new drawing would have failed that test.

I left the limit as it is, and wrote the plans shorter: a line between two parts is there once, and each point is its step from the one before. They are still plain numbers, and give exactly the same places as before, for each drawing.

| | Characters |
| --- | --- |
| Prompt before | 28,986 |
| With Alpine, plans as before | 32,401 |
| With Alpine, plans written shorter | 28,926 |

**A question for cl-1.send.conductor:** 74 characters are left. Blossom, the double helix and liftoff will each need several hundred or more. So before the next drawing, somebody has to raise the limit or shorten the program. I suggest raising it.

## A damaged picture takes a little longer with each drawing

When the marks cannot be read, the page tries every size of every drawing before it says so. On this machine, with one damaged card: 1.0 seconds before, 1.4 seconds with Alpine. It stops at 4 seconds and then says "It took too long", with advice that still helps. Three more drawings would bring it to about 2.4 seconds here, and a slow phone needs longer.

I did not change this. Trying only the 30 likeliest, as the programs for agents do, looks easy, but the page would lose messages: of 119 hard pictures that it read, one needed the 44th try.

## Checked

All on v0.1.32 with this patch, against the API's release v0.1.3:

- **Alpine in its three sets of colours:** 40 to 1,500 letters, as JPEG from 2,000 down to 640 pixels, and inside a screenshot of a phone. All read back.
- **Each message drawing and set of colours, opened by the two programs for agents:** `agent.py` 18 of 18 (PNG, and JPEG at 800 by 1,000), `agent.mjs` 9 of 9 PNG. It does not read JPEG, as before.
- **Tests:** drawn, agents, pictures (the part `ways`), access, home, designs, app, storyboards and tools pass, and so does the gate, `tools/check.py`.
- **One failure, from load:** in `test_secret.mjs`, 91 of 92 passed. "drawing: every problem with a picture" got "It took too long" while other tests ran beside it. Alone it passes, with the patch and without it.
- After most of these tests I changed only the painted shore and the pines. The drawing tests, the two programs and the gate ran again after that.

**Not checked:** a real phone, a printed picture, and the other parts of `test_pictures.mjs`.
