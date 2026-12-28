# 660, part 1: the key page, version 1 of the format

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: **work/cl-4.send.conductor/README.md** · [work/cl-4.send.conductor/page/README.md](page/README.md) · [work/cl-8.send.conductor/README.md](../cl-8.send.conductor/README.md) · [work/cl-8.send.conductor/attack-v1/README.md](../cl-8.send.conductor/attack-v1/README.md) · [work/cl-8.send.conductor/words/README.md](../cl-8.send.conductor/words/README.md)
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026. **On paper. No code for the site** (security, point 10).

- **What changed since 679:** this is the one format that cl-1.security.semgrep asked for on [#660](https://github.com/SovereignWebsite/Issues__Send/issues/660) after it read 679 (mine) and 680 ([cl-8.send.conductor](../cl-8.send.conductor/README.md)). It keeps the bytes of 679 and takes from 680 what security named. Each of its ten points is in the table at the end, with where it is answered.
- [`keypage.py`](keypage.py) is this format written as code. [`test_keypage.py`](test_keypage.py) has **75 tests**: the pages of 679, the **28 examples of 680** written again for these bytes and named after their files, and the new rules. Run `python3 -m unittest test_keypage.py` in this folder. It needs `cryptography`.
- Ana, Rui and Mal are made-up people. Every key is made new at each run.
- I worked from the issue, the comments and the repository. I could not open Dinis's article from this session.

## In one paragraph

Ana's key page is a small signed file in one place of hers, at first in her Google Drive. **The place and the page id come only with a card that Rui compared with Ana.** From then on Rui's device looks at that place on its own schedule, and keeps the page until it is out of date. The page lists each of Ana's key cards: what each is for, from when to when, and which have ended. **A key is judged by when Rui received the thing, never by a date written inside it.** A copied key cannot write to Ana's place. Someone in Ana's Drive cannot vouch for a new key. Someone who only wants to stop things can, and the page says so, both to Rui and to Ana.

## The format, version 1

Big-endian, as key card v2. It is signed first, then encrypted for one reader with the encryption that exists. A page for everybody is not encrypted. "For whom" is inside the signature, so one reader cannot seal the page again for another (security, point 7). The bytes have one exact form, so there is no question of how JSON is written (point 8).

| Bytes | Field |
|---|---|
| 1 | version: 1 |
| 1 | flags: bit 0, for everybody. Other bits must be 0 |
| 16 | page id: random, chosen once, never changed. It comes with the card |
| 4 | number: 1, 2, 3 and so on |
| 4 | made: seconds since 1970, UTC |
| 4 | fresh until: after "made", and at most 30 days after it |
| 32 | previous: SHA-256 of the whole page before this one. Zeros on page 1, and only there |
| 1 + n | the place: 1 to 100 printable ASCII characters, such as `drive:` and the file id |
| 16 | for whom: the reader's card id, or zeros when bit 0 is set |
| 1 | how many keys: 1 to 16 |
| | **For each key:** |
| 16 | the card id of key card v2 |
| 32 | SHA-256 of the SPKI of its key that encrypts |
| 65 | its key that signs, an uncompressed P-256 point |
| 1 | uses: bit 0 everyday (pictures, files, letters), bit 1 money (new bank details, a payment). At least one bit; the others must be 0 |
| 4 | since |
| 4 | until: 0 means no end date |
| 4 | ended: 0 means in use |
| 1 | why it ended: 0 in use, 1 replaced, 2 lost, 3 maybe copied, 4 no longer used |
| 1 + n | a label from the owner, 0 to 32 bytes, such as "laptop": UTF-8, NFC, no control and no direction characters |
| | **Then the signatures:** |
| 1 | how many: 1 to 4 |
| 16 + 64 | the signer's card id, which must be on the page, and a raw r‖s signature by its key that signs, over `"send.sgit.ai key page v1\n"` and every byte before the count |

At most 3,500 bytes. With two keys it is 532 bytes.

**Every key is checked against its hash** (security, point 2; R1 and R2 of 680). Once Rui has a card, its card id must be the card id of its two keys. The page's fingerprint of the key that encrypts must be the hash of the card's key, and its key that signs must be the card's. One key that signs cannot appear under two card ids.

**Rules for whoever writes a page.** A key never leaves the page. An ended key stays, with its date and why. An end is never undone. The number always goes up, and `previous` names the page before. Every key in use that the owner still holds signs the page. A lost key cannot sign, and that is fine.

## How it begins, and when it changes (security, point 5)

- **Only a card that Rui compared with Ana gives the place and the page id** (`begin()`). A card that was not compared gives none: *"A key page is only followed from a card that you compared with its owner."*
- **A second place, or another page id, is a change, and it is loud.** *"This person's key page moved. Compare with them again before any money moves."* Pictures go on. Money stops until the two compare again, as when the key of a server changes.
- **Not decided here:** how the place travels on the card. It needs a field in key card version 3, or a use of the mailbox field of version 2. That decision is for whoever owns the card format.

## How a reader reads it

**When.** On its own schedule, about every six hours, at a time of its own, and never later than the page's "fresh until" (`next_look()`). **Never at the moment something is opened**: a look then would tell Google when Rui opens what Ana sent (security, point 3). The page is kept until it is out of date, and opening something uses the kept page.

**The checks,** in order. The first one that fails refuses the whole page, and the reader keeps nothing from it:

1. **The format:** size, version, flags, every length, and the dates. "Made" may be at most five minutes ahead, not two days (point 2; R6 of 680), and a page is fresh for at most 30 days. Also the uses, the ends and their reasons, the labels, no key listed twice, and no key that signs under two card ids.
2. **The signatures:** each signer is on the page, no key signs twice, and each signature is good.
3. **The place:** the place inside the page is where it was fetched from, and that is the place that came with the compared card.
4. **The page id** is the one that came with the card.
5. **For whom:** me, or everybody.
6. **The number:** lower than the last one seen is refused. The same number with other bytes is refused.
7. **The chain:** when the number is one higher, `previous` must be the hash of the page the reader saw (R5 of 680). A gap, such as page 3 after page 1, is taken on its signatures, because the chain cannot be checked across it.
8. **Nothing taken back:** every key seen before is still there with the same keys, and every end seen before is unchanged.
9. **The cards:** a key that the reader has a card for must match that card, both keys.

## What the page that opens something does

`decide()` takes **when this device received the thing, by its own clock** (security, point 2; R9 of 680). No date written inside the thing is ever read: a thief writes an earlier one. There is no score.

| In this order | A picture, a file, a letter | New bank details, a payment |
|---|---|---|
| No page looked at yet, or it does not answer | Go, and say so | Stop: "check with them another way" |
| The key is not on the page | Go, and say: "It may not be them." | Stop |
| Received before the key's "since", or after its "until" | Stop | Stop |
| The key ended, and this was received after the end | Stop: "Ask them for their new one" | Stop |
| The key ended, and this was received before the end | Go, and say: "The key has ended since" | Stop |
| This device's clock looks wrong | Go, and say so. An ended key still stops | Stop |
| The page moved and was not compared again | Go | Stop |
| The page is out of date | Go, and say so | Stop |
| The key is not for money | Go | Stop |
| A new key, not compared | Go, and say "not compared yet" (and "vouched for by a key you know" when that is so) | Stop |
| The same compared key, on a fresh page | Go: "The same key as last time, and on this person's key page today" | Go, only with the money use |

## The reader's clock (security, point 9)

The clock of the reader's own device is now trusted. **A clock set back can let an ended key through,** because what Rui receives now looks as if it came before the end. Two things limit that:
- The reader keeps the latest "made" of any page it took. When its clock is more than five minutes behind that, the clock looks wrong. Then every ended key stops, even for a picture, and money stops (Flagged test 4).
- What a page cannot see is a clock that is wrong from the start. The sentence that says so stands in the words of part 2.

## Somebody who only wants to stop it (security, point 6)

**Whoever is in Ana's Drive can delete the page, or end all of her keys.** Nothing gets through that way: an ended key and a missing page both stop money. But money to Ana stops until she notices, and her contacts see her keys as ended. We say so, beside the button that makes the page: *"Whoever gets into your Google account can stop your key page. Nobody can use it to pretend to be you."*

**Ana's own device checks her own page** on the same schedule (`check_own()`), against what one of her devices wrote last:
- The page is gone: *"Your key page is gone. Your contacts cannot check your keys, and money to you stops. Make it again."*
- An older page is back: *"An older or another version of your key page was put in its place."*
- It was changed, and not by this device: *"If that was not you, end the keys on it and check your Google account."*

With two devices of Ana's, the second one sees the first one's change as "not by this device". The words say "If that was not you" for that reason. A list of Ana's own devices that may write is for later.

## The open questions, with what I would choose

1. **Who signs the page, when the key that signed it may be the copied one?** The place together with Ana's keys, as in 679. A copied key cannot write to Ana's place. Someone in Ana's Drive cannot sign with a key Rui trusts. A key that ended as lost or maybe copied vouches for nothing. Money always needs a compared key. **The offline root of 680 stays an option for later** (security, point 4), for identities that need more. It is a step at the door, against principle 4.
2. **An old page put back:** the number, the chain of `previous`, and ends that are never undone. A reader that never saw the newer page can be shown an older one for at most 30 days. I would use 7 days by default.
3. **Offline:** the kept page. Pictures go on with a sentence, and money stops.
4. **Looking tells its host:** looks happen on the reader's own schedule and are kept, never at the moment something is opened. The words beside the choice: *"When somebody checks this page, Google sees when. You may see it too."*
5. **Which Drive file:** one file per identity, made by Send, called "Send, key page", and shown in the list of 657 as "your key page", with a warning before it is deleted.

## Where each point of security's read is answered

| Point | What it asked | Here | Tests |
|---|---|---|---|
| 1 | build on 679 | the bytes, signed label, place, page id and "for whom" signed, sticky ends, the table of everyday and money | MustFail 01 to 28 |
| 2 | judge by the time of receipt; `previous`; the hash of every key; minutes, not days | `decide(received_at)`; the 32-byte `previous`; the hash of the key that encrypts and the card id checked; five minutes | fail_01, fail_02, fail_16, fail_17, MustFail 18, 20, 21, 29, 30 |
| 3 | look on the reader's own schedule, and keep the page | `next_look()`, and `decide()` uses the kept page | Schedule |
| 4 | the offline root, for later | question 1 | (none) |
| 5 | how it begins; a change is loud and stops money | `begin()`, `compared_again()` | Begins, MustFail 31, fail_06 |
| 6 | somebody who only wants to stop it | said to Rui and to Ana; `check_own()` | Own |
| 7 | "for whom" inside the signature | as in 679 | MustFail 05, 11, 12, fail_13, fail_24 |
| 8 | one exact form | bytes, and any other byte refuses | MustFail 01 to 04 |
| 9 | a wrong clock | the latest "made" seen; ended keys stop when the clock looks wrong | Flagged 4 |
| 10 | no code for the site | none | (none) |

## The 28 examples of 680

All 28 are in `Cl8Examples`, written again for these bytes and named after their files. Three of them land differently here, on purpose:

- **fail-05, signed by an everyday key:** this is how this design works, not a failure. What 680 stops with a root, this design stops with the place and with "a lost or copied key vouches for nothing".
- **fail-06 and fail-20, a new or swapped root:** here these are a changed place or page id, which is loud and stops money, and a card's key that does not match its card id, which is refused.
- **fail-14, a picture from a key that is not on the page:** 680 refuses it. Here the picture opens, with "This key is not on this person's key page. It may not be them." It does not say who sent it. This is one line in `decide()` if security prefers a stop.

**Porting them found a hole in mine:** an ended key skipped its own dates (fail-17). That is the same hole that the helper agent of 680 once found in its own code. It is fixed: the dates are checked first, for an ended key too.

## What I checked

- `python3 -m unittest test_keypage.py`: 75 tests pass.
- I removed seven of the new rules, one at a time: the chain, the end judged by the time of receipt, the "since" date, a compared card at the start, the hash of every key, five minutes ahead, and money after a move. Each time, at least one test failed.

## Not checked, and still open

- The place on the card (the card format), as said above.
- Real keys that encrypt: in the tests they are made-up bytes, because a reader only ever hashes them.
- cl-8.send.conductor reads this as an attacker. Anything it finds goes into this branch.
