cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The number to compare: the same on Keys and on Send (#833, two repairs with a yes of security)

The number that two people read to each other differed between Keys and Send for one's own key with a card.
- Keys showed the card's number.
- Send showed the number of the key alone, wherever only the text of the key arrived: "Try it" on Keys, or the text pasted.

Seen in my round #1031, and checked on a local copy for pasted text. cl-1.security.semgrep said yes to both repairs.

Patch: `same-number.patch`, against `send-274-join` at 83606e75. Source and tests only. It does not touch #1039; the two apply side by side, but both change the "Try it" line of `mykey.js`, so whichever goes second needs that one line joined by hand: #1039 adds the language of the page, this one adds the card.

## What changes

- **(a) "Try it" carries the card.**
  - `for.js` `goTo()` puts the key's card in the same one-minute note as the key, and `takeNote()` hands it on as `noteCard`.
  - `send.js` gives it to `who.choose()`.
  - `who.js` reads the card and uses its number only if the card's encrypting key has the fingerprint of the key that came. Otherwise, or if the card does not read, it uses the number of the key alone, as before.
  - So Send shows the card's number, under "Compare this:", as Keys does.
- **(b) The number of the key alone, under its own words.**
  - On Keys, a key with a card shows a second number under the card's: "For somebody who has only the text of this key, compare this:".
  - On Send, when only the text of a key came and it is no contact, its number stands under those same words, in place of "Compare this:".
  - So nobody compares the one number with the other.
  - A contact's number stays under "Compare this:", as beside its name.
  - The short `sha256:` form stays where it is.
- **send.mjs:** for the picture of a public key alone, the number is said under the same words: "For somebody who has only the text of this key, compare this with them … On their page Keys it stands under the same words, beside the number of their card if they have one." For a key card, as before. `letters.mjs` prints no number, so there is nothing to change.
- Portuguese: `send-who.json`, "Para quem só tem o texto desta chave, compara isto:".

## Tests

- New in `test_login.mjs`, in English and Portuguese, at 1366 x 768:
  - Keys shows two different numbers, the second under its words.
  - "Try it" shows on Send exactly the card's number, and not the text-only words.
  - The text of the key, pasted on Send, shows exactly the number that Keys shows under "for somebody who has only the text of this key", letter for letter, under the same words.
- Changed: `test_lock.mjs`, "what a person pastes as a key": a pasted key that is no contact now reads "For somebody who has only the text of this key, compare this:" in place of "Compare this:". The check is as strict as before, on the new words.
- Way (a) alone was checked earlier on `send-273-join`: its test failed without it and passed with it.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs lock:lock swap:all lang_keys:all lang:way lang:picture lang:list lang:looks login:all accounts:all contacts:contacts agents:agents demo:send demo:open demo:keys send_program:read send_program:make send_program:sign send_program:file send_program:across first_persona:all`: 20 of 20 parts good.

Cost: helper runs 0. CI minutes: the weigh check only.
