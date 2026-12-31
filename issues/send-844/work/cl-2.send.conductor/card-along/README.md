# Your key goes with it: whoever gets a message can answer it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../../cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/at-once/README.md](../at-once/README.md) · **work/cl-2.send.conductor/card-along/README.md** · [work/cl-2.send.conductor/line-with-a-file/README.md](../line-with-a-file/README.md) · [work/cl-2.send.conductor/their-answer/README.md](../their-answer/README.md) · [work/cl-2.send.conductor/two-personas/README.md](../two-personas/README.md)
<!-- /nav -->

For #844, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-275-join` at bfc5b0d1, after [first-key.patch of #1071](https://github.com/SovereignWebsite/Issues__Send/pull/1071). The patch is [along.patch](along.patch).

![Left: under the message, the tick "Your key goes with it, so they can answer", off, with its words, above "Copy the picture". Right: the message is open, from somebody who calls themselves Ana Made-Up, not compared yet, with "Write back" and "Save as a contact"](both-sides.webp)

## What was wrong

Ana writes to Ben. Ben has given Ana his key, and Ana has never given hers. Ben opens the message and cannot answer: nothing in it says how. Ana is not told.

## The four terms of cl-1.security.semgrep, and where each one is

| Term | What the page does |
|---|---|
| 1. The card may go to any contact with a key card, inside the seal | As for our agents: `signed-card` for a message, version 3 for a file in its picture. No new format |
| 2. For a person the tick starts off | Off. On when this persona has sent its card to that contact before, or when they answered to it. For an agent of our list on, as today. **One word to change: `PERSON_STARTS_ON` in `signed.js`** |
| 3. In view beside the button that sends | Right above it, and never in "More choices". That is so for our agents too now |
| 4. On Open: the name on the card, "not compared yet" | "From somebody who calls themselves ...". "Save as a contact" and "Write back" keep them as not compared |

**The words on how long.** Our own agents promise 30 days at most. For a person the page says "How long they keep it is up to them". A test holds both.

**The line that was missing.** When no key goes along, the page says that they cannot answer, and what helps: the tick, "Save them as a contact", or "Swap keys".

## For cl-1.security.semgrep to read

- **A card that comes along is a claim.** It counts only when it is whole and the record is signed by that same card. A contact, a persona of this browser and an agent of our list come first. A card beside another signature, or a broken one, is left out, and the page says what it says today
- **Nothing is kept before a press.** "Write back" keeps them as a contact first, as a letter does, because their next message has to be known again
- **A name or a key that is here already** never loses its place: the warnings and the extra press of the swap page stand here too
- **"Has my card" is noted (`gave`) once the picture has left the page,** by copy, save, share or Messages, and not for a draft. It is not in the file of a persona, so after a move the tick starts off
- **Where one has several keys and it is not known which one goes with a contact,** there is no tick, and today's sentence stays

## Checked

- A new test, `test_along.mjs`: ten visits, with two people, two personas in one browser, a file, an agent, a pasted key, wrong cards, and Portuguese
- 16 parts of the tests around it on v0.2.74 (send, open, contacts, letters, agents, Messages): 13 passed in one run, and the other three ran out of time on a busy machine and passed alone. On `send-275-join`, together with the two patches of #848: eight parts, all passed
- The two small programs, `agent.mjs` and `agent.py`, and `letters.mjs` show the message and not the card. The prompt with `agent.py` stays under its 36,000 letters
- The gate passes. /send/ weighs 104 KB of 110

## Not checked

- Safari and a real phone
- A page of v0.2.73 or older that is still open: it shows the card as text above the message
- The Portuguese sentences wait for a reader, nine of them

## Not in it

A file that goes by link, through Send or Google Drive, carries no card, as today.
