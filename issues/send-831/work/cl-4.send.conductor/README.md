# 831: the field for their public key takes a key card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-831: The field for a public key takes a key card too, and does not send the person away](../../README.md)<br>
> **[Comment on issue #831](https://github.com/SovereignWebsite/Issues__Send/issues/831)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-831/)<br>
> Pages: **work/cl-4.send.conductor/README.md**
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
