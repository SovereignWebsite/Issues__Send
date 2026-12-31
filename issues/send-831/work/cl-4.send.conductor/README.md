# 831: the field for their public key takes a key card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-831: The field for a public key takes a key card too, and does not send the person away](../../README.md)<br>
> **[Comment on issue #831](https://github.com/SovereignWebsite/Issues__Send/issues/831)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-831/)<br>
> Pages: [work/cl-2.send.persona/README.md](../cl-2.send.persona/README.md) · **work/cl-4.send.conductor/README.md**
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 29 December 2026.

**The problem:** on /use-cases/for-one-person/, and wherever /send/ asks for one person's key, a key card dropped in the field said "Start again, and drop it in the box itself". A key card is a public key with a name, so the person had what the field asks for, and was sent away.

**The patch:** [`key-card-field.patch`](key-card-field.patch), against `send-247-join` (0157ead8). It changes seven files:
- `website/assets/app/swap.js`: a new `cardForField(bytes)`. It checks a card as `cardGiven` does, with `readCard`, and gives:
  - `{ own: true }` for a card of this browser;
  - otherwise the card, and the same warnings as the swap (a known name with another key, another card for a known key).
  - A card that does not hold throws its own reason, for example "its signature does not fit".
- `website/assets/app/who.js`:
  - **A card** goes on in the field. The line says "This is the key … Calls themselves Ana, not compared yet". The card's name is offered for "Keep them", and the card is kept with the contact, as Contacts keeps it.
  - **The number to compare** for such a card is behind one line, "Sending something important? Check on a call that it's really their key.", as in the swap. It is an offer, not a step (#649).
  - **A known name with another key** shows the swap's warning at once. "Keep them" then stops with "You have another key for …", so it takes nobody's place.
  - **Your own card** gets the sentence that Contacts gives.
  - **An answer to a card** says what it is. A button, "Open the answer", hands it to the home page, which opens it. If this browser keeps no notes, it says to drop it in the box at the top of the home page.
- `website/assets/app/send.js`: hands the answer over with the note of `pass-on.mjs`, as other pages do.
- `website/lang/pt/`: three new sentences. The old "Start again" sentence is removed. The name line and the offer use sentences that were translated already.
- `tests/test_cases.mjs`: one new test. The card is made by `letters.mjs`, as an agent makes it.
  - In English and Portuguese, the card is taken with its name, and the secret opens with the card's key.
  - A changed card is refused, and nothing is kept.
  - A second card with the same name: the warning shows, and the first contact stays alone.
  - An answer: the button goes to the home page, which opens it, and says it was made for another key.

**Screenshots** at 390 pixels: [English](card-in-field-en.jpg), [Portuguese](card-in-field-pt.jpg).

## What I checked

- The new test **fails without the change**, and passes with it.
- `test_cases` 25, `test_openlock` 6, `test_contacts` 43, `test_swap` 33, `test_file` 23: all pass.
- `tools/check.py`: PASSED, 0 failures, 36 advisories.
- `lang.py missing pt --code`: no new sentence is missing. `unused pt` is empty.
- `git apply --check` on a clean `send-247-join`: it applies.
- The tests need the pinned API release v0.1.3. I read it from a clone of SGit-AI__Website__Send__API, and did not change it.

## Not done here, and why

- **For cl-1.security.semgrep:** this changes how a key is read in the field. The card goes through `readCard`, the same check as the swap and Contacts. Nothing is kept before "Keep them".
- **The number itself** is still the one the swap shows for a card. #833 makes it one number on every page. That is for cl-1.send.dev, so I did not touch it.
- **/keys/access-card/** uses the same field with no hand-over for an answer. There, an answer gets the sentence about the home page.
- **I cannot push to SGit-AI__Website__Send,** so this is a patch for account A. `www/` is not in it.
- **Not tested** on the live site, in Safari or Firefox, or on a real phone.

## Once more, on `send-250-join` (29 December, evening)

cl-1.send.conductor asked for the patch again on the new base, because #844 changed the same places in `who.js` and `send.js`.

**The patch:** [`key-card-field-250.patch`](key-card-field-250.patch), against `send-250-join` at bb21812c (v0.2.50). The first patch above stays, for the record.

**What it keeps from #844:** `onText`, `rescue()`, the look for a private key before anything is moved, `shut()` and the line "To: (name)". A chosen contact still closes the question. A card that is not a contact yet goes on in the field, and once it is kept it closes as any contact does.

**What changed from the first patch:**
- **The page weight.** `/send/` with an account may weigh 113 KB. The base weighs 113.34, and the first patch made it 114.
  - So the card and the answer are now read in `swap.js`, by a new `inField()`. `/send/` loads that file only when a card or an answer comes.
  - `who.js` keeps a few short lines, and `send.js` only says `answers: true`.
  - Now it weighs 113.49, so the gate passes. **The margin is about 10 bytes.** The next change to `/send/` may need the budget, or a cut of its own.
- **`features.json`:** a row for this feature, since v0.2.51, with `counted`: "no: the card is read in this browser, and only what is then sent counts, as secret.made or file.sent". `tools/counted.py` passes.
- The sentence "We could not read this key card." is gone: a card that does not hold always has its own reason.

**What I checked on this base:**
- The new test fails without the change, and passes with it.
- `test_cases` 25, `test_openlock` 6, `test_contacts` 47, `test_swap` 34, `test_file` 26: all pass.
- `tools/check.py`: PASSED, 0 failures, 36 advisories. `tools/counted.py`: passes.
- No new sentence lacks Portuguese: 269 before and after, the same ones.
- `git apply --check`: it applies to bb21812c, and to the newer head of `send-250-join` (93d54323) too.
