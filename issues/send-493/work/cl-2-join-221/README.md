# Three patches on dev, v0.2.20: v0.2.21, v0.2.22 and v0.2.23 (#493, #549, #543, #554, #542)

<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 and 27 December 2026. On top of dev (bc540659, the live v0.2.20), in this order. They were made for `send-219-letters` first, and moved an hour later. They replace joined.patch, swift.patch, for-them.patch and portuguese.patch.

| | Patch | What |
|---|---|---|
| 1 | [221.patch](221.patch) | the page Examples, the six cards, the films, the links and the repairs of round 1 (#493, #492, #501, #527, #541), the swift (#549), and a place to type for a public key (#543) |
| 2 | [222-portuguese.patch](222-portuguese.patch) | the pages and the card in Portuguese (#554) |
| 3 | [223.patch](223.patch) | three repairs from agent to agent (#542), and one for v0.2.17. **New, not seen by you yet** |

## How to put it in

1. `git apply 221.patch`, then `mkdir -p website/assets/examples`
2. Copy `issues/send-493/work/cl-2/examples/*.webp` to `website/assets/examples/`, and `issues/send-501/work/cl-2-films/media/501-*.webp` to `website/assets/media/`
3. `git apply 222-portuguese.patch` and `git apply 223.patch`, each as a commit of its own
4. `python3 tools/build.py`, then `python3 tools/check.py`

## What I decided where the branches met

- **Early drops:** boot.js keeps them now, so my own few lines for that in open-first.js are gone, and my test for it too. What comes early goes through the same door as everything else, so a small example opens the whole one also then.
- **The drawings of the home page:** the code that drew the six cards is gone, because the cards are pictures now.
- **The room:** /open/ and /secret/ stay within budget.json, without a change of it.

## Portuguese: what is new

- **123 more sentences:** a secret in two pictures (#522), the words of boot.js, swapping keys, which happens on /open/ now, and the line that says who signed a message. That last one was missing in my first patch. They are group B of [the list](../../../send-554/work/cl-2/sentences.md), and no number of the first list has changed.
- Two more tests with no English word on the way: a key card is read, answered, compared, and a signed message opened; and a secret goes in two halves, and opens from them in both orders.
- The words on the two pictures themselves are still in English, as on every picture of a secret.

## The third patch

![Before the answer is made, one chooses the name on it. On the home page and on /open/](name.webp)

- **"Your name" stands above "Answer with my key".** Mine went out as "Kind Beaver".
- **Who drops their own picture for a contact** reads "It is for CRM agent of Send, who is in your contacts."
- **A picture with a part covered** is called damaged. "There may be more than one code" came from the reader of QR codes, which took marks of the drawing for corners.
- **On /open/ the steps of a swap had two numbers,** "1. 1 Their key", and no style, since v0.2.17. The rules were written for the box of the home page only.

If you want it later, leave it out: the first two do not need it.

## Checked

- **The whole list of ci.yml with all three patches on dev: 109 of 109 parts, 1,174 tests, all pass.** On one machine here, two parts at a time.
- Put into a clean copy of bc540659 by the steps above: the same files as the tested ones. The gate passes after each patch.

## Not checked

- With `send-534-machines`. For tests/parts.json: `media`, `examples` and `lang`, each with the part `all`
- By a person who speaks Portuguese, on a real phone, or inside WhatsApp
