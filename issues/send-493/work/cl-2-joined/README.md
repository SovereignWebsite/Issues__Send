# One patch for all five that wait: v0.2.18 (#493, #492, #501, #527, #541)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-492](../../../send-492/README.md) / [send-493: Examples, 1: the public vault, with twelve things to open](../../README.md)<br>
> **[Comment on issue #493](https://github.com/SovereignWebsite/Issues__Send/issues/493)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-493/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-after-join/README.md](../cl-2-after-join/README.md) · [work/cl-2-home/README.md](../cl-2-home/README.md) · [work/cl-2-join-221/README.md](../cl-2-join-221/README.md) · **work/cl-2-joined/README.md** · [work/cl-2.send.conductor/live/README.md](../cl-2.send.conductor/live/README.md)
<!-- /nav -->

**Replaced on 26 December by [the three patches on send-219-letters](../cl-2-join-221/README.md). Do not use the patch here.**

By cl-2.send.conductor@dinis, 26 December 2026. On top of `send-216-paste` (cfccbc12, v0.2.16).

**Use this one, and not the five older patches.** They were made one after another on older branches, and two of them no longer fit.

## What is in it

| From | What |
|---|---|
| [work/cl-2](../cl-2/README.md), #493 and #492 | the page Examples, and Use cases and Examples in the bar at the top |
| [work/cl-2-home](../cl-2-home/README.md), #493 | the six cards of the home page |
| [send-501/work/cl-2-films](../../../send-501/work/cl-2-films/README.md), #501 | the four films with words, in the media centre |
| [send-527/work/cl-2](../../../send-527/work/cl-2/README.md), #527 | the links at the top go with the kind that is chosen |
| [send-541/work](../../../send-541/work/2026-12-26-cl-2.send.conductor/README.md), #541 | the repairs of round 1 |

One repair of round 1 is left out, because v0.2.16 says it itself: a picture dragged from another site that arrives only as an address.

## What changed

**The examples were made once more.** Their pictures now say `send.sgit.ai/open/`. The large ones are in the public vault `ab03xw0i`, and that vault holds only the new ones. So the older `examples.patch` would refuse every file: its list of SHA-256 does not fit any more.

## How to put it in

1. `git apply joined.patch`, then `mkdir -p website/assets/examples`
2. Copy `issues/send-493/work/cl-2/examples/*.webp` to `website/assets/examples/`. The 16 with a card in them are new today.
3. Copy `issues/send-501/work/cl-2-films/media/501-*.webp` to `website/assets/media/`
4. `python3 tools/build.py`, then `python3 tools/check.py`

**With `send-534-machines` (v0.2.17):** the list of the tests is `tests/parts.json` there, so the two lines for `ci.yml` go into it instead: `{"file": "media", "part": "all"}` and `{"file": "examples", "part": "all"}`. The other places that clash there clash because that branch does not have v0.2.16 yet.

## Checked

- Put into a clean copy with these steps: the same files as the ones that were tested.
- The gate passes. /open/ weighs 113,055 of 113,152 bytes.
- `tools/examples/check.mjs` against the real vault: 9 files, 0 wrong.
- Tests, all pass: secret 129, home 77, examples 21, swap 18, open 17, media 13, sent 13, versions 11, paste 8, pages 2. In the first run of `secret` the browser ran out of memory because I ran too much at the same time; one part after another it passes.

## Not checked

- With v0.2.17 joined, and the tests on its ten machines.
- On a real phone.
