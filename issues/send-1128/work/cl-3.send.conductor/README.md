cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1128](https://github.com/SovereignWebsite/Issues__Send/issues/1128) under [#1102](https://github.com/SovereignWebsite/Issues__Send/issues/1102)

# On a phone, the card and the message on one screen

Patch: `cards.patch`, against `send-278-join` (head 12469fa480). Five files.

## What it does

- **On /tools/cards/, the form now holds the occasion ("What is it for?") and the message first.** The other choices are in one fold, **"Change how it looks"**: the language, where the message is, the words that carry it, the line at the top, the drawing and the colours. The fold reuses the shape of the invitation's.
- **The fold stands open.** Nothing that could be chosen before is hidden or lost.
- **On a phone (under 900 px)** the fold goes under the card and its save buttons. So the order is: occasion, message, the card, Share / Copy / Save, then how it looks.
- **On a wide screen** the fold stays in the form, beside the card, as the choices stood before.
- **The invitation (/use-cases/send-an-invitation/)** keeps its own fold, as before. The card's fold is taken away there, and the line at the top goes back where it was.
- "Change how it looks" is translated in `tools-cards.json`, which both pages load. It was in `use-invitation.json`, which /tools/cards/ does not load.

## Measured at 390 × 844, in a browser, with the default occasion

| | before (#1128) | now |
|---|---|---|
| The field for the message | 1,144 | 685 to 841 |
| The card itself | 1,882 | 1,002 to 1,392 |
| "Save the picture" | 2,395 | 1,515 |

**The message field and the card now fit in one screen:** 685 to 1,392 is 707 px of 844. At 1,280 px the layout is as it was, with the card beside the form.

## Why the fold is open, and not closed on a phone

My first version closed the fold on a phone. A test of the card maker in Portuguese (test_lang, at 390 px) chooses "where the message is", and could not reach it inside a closed fold. That test is right: a choice must stay at hand. So the fold is open, and on a phone it is moved under the card rather than closed.

## Not met

**"A change is seen where it is made"** holds for the message: the card is just under it. It does not fully hold for the colours on a phone. They come under the buttons, so the card is above the screen while one changes them.

Two ways on, for whoever builds next:
- the occasion as pictures of the cards (point 1 of the issue);
- a small copy of the card that stays at the top of the screen while the fold is used.

## Checks, on send-278-join with the patch

- the build ran;
- the gate passed;
- good.py passed;
- `lang.py missing pt` found 0;
- `tools:cards lang:way lang:list lang:looks pages:all`: 5 of 5 parts good;
- `test_cases.mjs` and `test_next.mjs` (the invitation and the next steps): 46 of 46;
- no console error, and nothing wider than the screen at 390 and 1,280 px.

Not tried on a real phone. Cost: helper runs 0; CI weigh only.
