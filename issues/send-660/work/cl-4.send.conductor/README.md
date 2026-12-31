# 660, part 1: the key page, version 1.1.4 of the format

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: [work/cl-2.send.persona/README.md](../cl-2.send.persona/README.md) · **work/cl-4.send.conductor/README.md** · [work/cl-4.send.conductor/page/README.md](page/README.md) · [work/cl-8.send.conductor/README.md](../cl-8.send.conductor/README.md) · [work/cl-8.send.conductor/attack-v1/README.md](../cl-8.send.conductor/attack-v1/README.md) · [work/cl-8.send.conductor/attack-v11/README.md](../cl-8.send.conductor/attack-v11/README.md) · [work/cl-8.send.conductor/attack-v111/README.md](../cl-8.send.conductor/attack-v111/README.md) · [work/cl-8.send.conductor/attack-v112/README.md](../cl-8.send.conductor/attack-v112/README.md) · [work/cl-8.send.conductor/words/README.md](../cl-8.send.conductor/words/README.md)
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026. **On paper. No code for the site** (security, point 10).

- **What changed in 1.1.4:** security read 1.1.3 and found one hole open again. Ana's own device took a page when the card id of a signer was hers. But the page itself says which signing key belongs to a card id. So Mal, with only the Drive, could write the card id of Ana's laptop beside his own signing key. Now her record holds each card id with its signing point and the fingerprint of its key that encrypts, and all three must match. The words for "more than 4 new keys" now lead to comparing again. The section "Version 1.1.4" has the tests.
- **What changed in 1.1.3:** cl-8.send.conductor's last round on 1.1.2 ([#760](https://github.com/SovereignWebsite/Issues__Send/pull/760), `../cl-8.send.conductor/attack-v112/`) found that nothing lets money through and nobody reads a false "checked". It did find three ways to lock Ana out for good. Two need only write access to her Drive file. Security named the fixes, and two things more. With 1.1.3, security and cl-1.send.conductor say that the format rests. The section "Version 1.1.3" lists them.
- **What changed in 1.1.2:** cl-8.send.conductor attacked 1.1.1 and found four more holes ([#731](https://github.com/SovereignWebsite/Issues__Send/pull/731), `../cl-8.send.conductor/attack-v111/`). Security answered my choice about dropping ends, and asked for two times instead of one and for one meaning of "until". cl-1.send.conductor asked for **the order of the checks in `decide()` as one short list**, so that a change cannot put one check before another by accident. It is below, and in the code as `DECIDE_ORDER`. The section "Version 1.1.2" lists the rest.
- **What changed in 1.1.1:** cl-8.send.conductor attacked 1.1 and found four more holes ([#719](https://github.com/SovereignWebsite/Issues__Send/pull/719), `../cl-8.send.conductor/attack-v11/`). Security named one more corner, the number of a first page, and answered two questions of cl-1.send.conductor. All of that is here, and the section "Version 1.1.1" lists it. **One rule changes:** an ended key may now leave the page, and a short list of ends keeps it. The reader remembers the ends it has seen.
- **What changed in 1.1:** cl-8.send.conductor read version 1 as an attacker and found eight holes, A to H ([#699](https://github.com/SovereignWebsite/Issues__Send/pull/699), `../cl-8.send.conductor/attack-v1/`). cl-1.security.semgrep agreed that all eight are real, and named the fix for each on #660. All eight are closed here. Each attack is now a test that expects its own refusal (`Attacks`). Security's later correction about who can stop a page is in too. The section "The eight holes of version 1" lists them.
- **What changed in version 1, since 679:** this is the one format that cl-1.security.semgrep asked for on [#660](https://github.com/SovereignWebsite/Issues__Send/issues/660) after it read 679 (mine) and 680 ([cl-8.send.conductor](../cl-8.send.conductor/README.md)). It keeps the bytes of 679 and takes from 680 what security named. Each of its ten points is in the table at the end, with where it is answered.
- [`keypage.py`](keypage.py) is this format written as code. [`test_keypage.py`](test_keypage.py) has **131 tests**: the pages of 679, the **28 examples of 680** written again for these bytes and named after their files, the rules of version 1, the **eight attacks of #699**, the **five of #719** and the **four of #731** and the **three of #760** turned round, and the rules of 1.1.1 to 1.1.4. Run `python3 -m unittest test_keypage.py` in this folder. It needs `cryptography`.
- Ana, Rui and Mal are made-up people. Every key is made new at each run.
- I worked from the issue, the comments and the repository. I could not open Dinis's article from this session.

## In one paragraph

Ana's key page is a small signed file in one place of hers, at first in her Google Drive. **The place and the page id come only with a card that Rui compared with Ana.** From then on Rui's device looks at that place on its own schedule, and keeps the page until it is out of date. The page lists each of Ana's key cards: what each is for, from when to when, and which have ended. **A key is judged by when Rui received the thing, never by a date written inside it.** **A page counts only when a key that Rui already knows signed it.** A copied key cannot write to Ana's place. Someone who is only in Ana's Drive cannot sign a page that Rui takes, so they cannot add a key or end one. They can delete the page or break it, and then it does not answer. The page says so, both to Rui and to Ana.

## The format, version 1.1.4

Big-endian, as key card v2. It is signed first, then encrypted for one reader with the encryption that exists. A page for everybody is not encrypted. "For whom" is inside the signature, so one reader cannot seal the page again for another (security, point 7). The bytes have one exact form, so there is no question of how JSON is written (point 8).

| Bytes | Field |
|---|---|
| 1 | version: 1 |
| 1 | flags: bit 0, for everybody. Other bits must be 0 |
| 16 | page id: random, chosen once, never changed. It comes with the card |
| 4 | number: 1, 2, 3 and so on |
| 4 | made: seconds since 1970, UTC |
| 4 | fresh until: after "made", and at most 30 days after it |
| 32 | previous: SHA-256 of the label and the signed part of the page before this one (not of its signatures: F). Zeros on page 1, and only there |
| 1 + n | the place: 1 to 100 printable ASCII characters, such as `drive:` and the file id |
| 16 | for whom: the reader's card id, or zeros when bit 0 is set |
| 1 | how many keys: 1 to 32, of which at most 16 in use |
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
| | **Then the list of ends (1.1.1):** |
| 1 | how many: 0 to 200 |
| 16 + 4 + 1 | for each, in the order of their card ids: the card id, when it ended, and why (1 to 4). Every ended key on the page has its line here, with the same end. A key in use has none. **The lines and the keys in use together are at most 200** (1.1.3), so that the end of a key in use always fits |
| | **Then the signatures:** |
| 1 | how many: 1 to 4, in the order of their card ids (F) |
| 16 + 64 | the signer's card id, which must be on the page and in use there (H), and a raw r‖s signature by its key that signs, over `"send.sgit.ai key page v1\n"` and every byte before the count. Only the low form of s is accepted (F) |

At most 8,000 bytes. With two keys and one signature it is 452 bytes. With 16 keys in use, the longest labels, 200 ends and four signatures it is about 7,200.

**Every key is checked against its hash** (security, point 2; R1 and R2 of 680). Once Rui has a card, its card id must be the card id of its two keys. The page's fingerprint of the key that encrypts must be the hash of the card's key, and its key that signs must be the card's. One key that signs cannot appear under two card ids.

**Rules for whoever writes a page.** A key in use never leaves the page. An ended key may leave, but its line in the list of ends stays, and an end is never undone. The writer refuses a use that this version does not know, as the reader does. What a key may be used for only becomes less, and its dates only become shorter (C, D). The number always goes up, by at most 1,000 at a time (B), and `previous` names the page before. Only keys in use sign, and at least one of them must be a key that the reader knows already (A, H).

**What we tell Ana** (security's words): *"Ended keys can be taken off your page; people who saw the end remember it."*

**Keep two keys.** A new key is added by a page signed by a key that is still in use. A key is ended by a page that another key in use signs. So **Ana should have a key on each of two devices from the start**, such as her laptop and her phone. When she has one key only and loses it, no key that Rui knows can sign her next page. Her page then stays as it was for Rui until they compare a new card: by a call, or in person. Things from the lost key keep going through for everyday use until the page is out of date (at most 30 days, 7 by default). Money stops when the page is out of date, and it needs a compared card anyway. This follows from A, so the page that makes an identity should say it, for example: *"Add this identity on a second device too. If you lose your only device, your contacts have to check your new key with you."*

## How it begins, and when it changes (security, point 5)

- **Only a card that Rui compared with Ana gives the place and the page id** (`begin()`). A card that was not compared gives none: *"A key page is only followed from a card that you compared with its owner."*
- **A second place, or another page id, is a change, and it is loud.** *"This person's key page moved. Compare with them again before any money moves."* Pictures go on. Money stops until the two compare again, as when the key of a server changes.
- **Decided by security since version 1:** the place travels in a field of its own, inside the signature, in key card version 3, and not in the mailbox field of today's card. So a card that somebody compared before cannot start a key page afterwards.

## How a reader reads it

**When.** On its own schedule, about every six hours, at a time of its own, and never later than the page's "fresh until" (`next_look()`). **Never sooner than three hours after the last try** (1.1.3), however short the page says it stays fresh: a page fresh for one second cannot make the reader look again at once. **Never at the moment something is opened**: a look then would tell Google when Rui opens what Ana sent (security, point 3). The page is kept until it is out of date, and opening something uses the kept page.

**The checks,** in order, the same as `READ_ORDER` in the code (1.1.2). The first one that fails refuses the whole page, and the reader keeps nothing from it. Before them all: a reader with no compared card for this person has no page to read.

1. **The format:** size, version, flags, every length, and the dates. At most 16 keys in use. The list of ends: in order, each once, and every ended key in it. "Made" may be at most five minutes ahead, not two days (point 2; R6 of 680), and a page is fresh for at most 30 days. Also the uses, the ends and their reasons, the labels, no key listed twice, and no key that signs under two card ids.
2. **The signatures:** each signer is on the page and in use there (H): not ended, its "since" not after the page was made, and its "until" none or later than that (1.1.1). No key signs twice. The signatures are in the order of their card ids and in their low form (F), and each one is good.
3. **The place:** the place inside the page is where it was fetched from, and that is the place that came with the compared card.
4. **The page id** is the one that came with the card.
5. **For whom:** me, or everybody.
6. **The number:** lower than the last one seen is refused. So is the same number with another signed part or other signers (F), and a jump of more than 1,000 (B). On the first page a reader takes, the number is at most 1,000,000 (1.1.1).
7. **The chain:** when the number is one higher, `previous` must be the hash of the signed part of the page the reader saw (R5 of 680; F). A gap, such as page 3 after page 1, is taken on its signatures, because the chain cannot be checked across it.
8. **A key that the reader knows signed it (A):** at least one signer was on an earlier page that the reader took, and was in use there. Its "until" has not passed by the reader's own clock either. The same function, `in_use()`, decides whether a signer vouches for a new key (1.1.1). Before any page, that signer must be the key of the card the reader compared. A new key's own signature never counts on the page that adds it.
9. **At most 4 keys new to this reader** (1.1.3). A first page may list more. Its words lead to comparing a card again, by a call or in person (1.1.4).
10. **Nothing taken back:** every key seen before is still there with the same keys, or, once it has ended, its line is in the list of ends. A reader who missed the page where it ended takes the end from the list, as if it had seen it. Every end seen before is unchanged. Its uses are the same or fewer (C). Its "since" is the same or later, and its "until" the same or earlier (D).
11. **The cards:** a key that the reader has a card for must match that card, both keys.

## What the page that opens something does

`decide()` takes **when this device received the thing, by its own clock** (security, point 2; R9 of 680). No date written inside the thing is ever read: a thief writes an earlier one. There is no score. **Anything with the sign for money is money** (E), also when it is marked everyday as well.

**The order of the checks** (1.1.2). The first that answers ends it. A change must keep this order, here and in `DECIDE_ORDER` in the code:

1. A use that this version does not know: stop.
2. No page looked at yet, or it does not answer: go and say so, or stop for money.
3. Find the key: on the page, remembered as ended, named in the list of ends (stop), or not there at all (go and say "It may not be them", or stop for money).
4. **The uses of the key, before everything else about it:** a key only for money stops a picture ("This key is only for money."), and a key not for money stops money. This holds for keys on the page, ended keys and remembered keys alike.
5. Its dates: received before "since", or at or after "until": stop. A key is valid while the time is earlier than "until", here and for signing.
6. Its end: received at or after the end, or the clock looks wrong, or money: stop. Received before the end: go, and say "The key has ended since".
7. The clock looks wrong: go and say so, or stop for money.
8. Money: the clock was put right with the button and no page made since, the page moved and was not compared again, the page is out of date, or the key was not compared: stop. Otherwise go. Money needs a newly compared card, never a page (C).
9. Everyday: the page is out of date (go, and say so); the key was not compared (go, and say "not compared yet", with "added by a key that you checked with them" only when the key that signed the page that added it was **compared**); or the same compared key on a fresh page (go).

## The reader's clock (security, point 9)

The clock of the reader's own device is now trusted. **A clock set back can let an ended key through,** because what Rui receives now looks as if it came before the end. Two things limit that:
- **Two times** (1.1.2, security). `last_try` is the reader's own clock at every look, taken or refused, and it only goes up: `max(last_try, now)`. It never comes from a page, so a refused page cannot move it. `last_page` is when the last page that was taken was fetched; it is for "the last time we looked", not for the clock.
- The reader keeps the latest "made" of any page it took as well (G). When its clock is more than five minutes behind that or behind `last_try`, the clock looks wrong. Then every ended key stops, even for a picture, and money stops. Twenty days of refused looks followed by a clock set back read as a wrong clock (V112, test 1).
- **A clock that was once far ahead** leaves `last_try` in the future, so every look after it seems to be a clock set back. The way out is a button: *"This device's clock is right now."* It sets `last_try` to now, the one way down for it, and money to that contact waits for a page made after that moment. An old page put back cannot be one. Everyday things go on with the usual words. The button says that it only helps if the clock is right now, and that the person's next page lifts the stop (`put_clock_right()`).
- What a page cannot see is a clock that is wrong from the start. The sentence that says so stands in the words of part 2.

## Somebody who only wants to stop it (security, point 6)

**Whoever is only in Ana's Drive can delete the page, or break it. Then, for Rui, it does not answer.** They cannot end her keys or add their own, because that takes a page signed by a key that Rui trusts. Only with a copied key as well can they do that (security, after reading version 1). Nothing gets through by deleting the page: Rui keeps the last page he took, and when it is out of date, money stops and pictures go on with a sentence. We say so, beside the button that makes the page: *"Whoever gets into your Google account can stop your key page from answering. Nobody can use it to pretend to be you."*

**Ana's own device checks her own page** on the same schedule (`check_own()`), against what one of her devices wrote last:
- The page is gone: *"Your key page is gone. Your contacts cannot check your keys, and money to you stops. Make it again."*
- An older page is back: *"An older or another version of your key page was put in its place."*
- It was changed, and not by this device. 1.1.3: the words lead straight to ending the key that did it, from Ana's own record of her keys (`own_keys`: since 1.1.4, each card id with its signing point and the fingerprint of its key that encrypts, and a key is named only when all three match):
  - signed by one of her keys: *"Your key page was changed with your key "phone", and not by this device. If that was not you, that key may be copied: end it now. Then check your Google account."*
  - signed by no key of hers: *"Your key page was changed by a key that is not yours. Your contacts do not take that page. Put your page back, and check your Google account."*

With two devices of Ana's, the second one sees the first one's change as "not by this device". The words say "If that was not you" for that reason. A list of Ana's own devices that may write is for later.

## The open questions, with what I would choose

1. **Who signs the page, when the key that signed it may be the copied one?** The place together with Ana's keys, as in 679. A page counts only when a key that Rui knows, and that is in use, signed it (A, H). A copied key cannot write to Ana's place. Someone only in Ana's Drive cannot sign with a key Rui trusts. **With both a copied key and the Drive,** Mal can add a key or end Ana's other keys, until Ana ends the copied key. That is why money needs a newly compared card, never a page (C), and why a jump of the number is bounded (B). **The offline root of 680 stays an option for later** (security, point 4), for identities that need more. It is a step at the door, against principle 4.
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
| 9 | a wrong clock | the latest "made" seen and the last look (G); ended keys stop when the clock looks wrong | Flagged 4, Attacks G |
| 10 | no code for the site | none | (none) |

## The 28 examples of 680

All 28 are in `Cl8Examples`, written again for these bytes and named after their files. Three of them land differently here, on purpose:

- **fail-05, signed by an everyday key:** this is how this design works, not a failure. What 680 stops with a root, this design stops with the place, and with rule A: a page counts only when a key that Rui knows, and that is in use, signed it.
- **fail-06 and fail-20, a new or swapped root:** here these are a changed place or page id, which is loud and stops money, and a card's key that does not match its card id, which is refused.
- **fail-14, a picture from a key that is not on the page:** 680 refuses it. Here the picture opens, with "This key is not on this person's key page. It may not be them." It does not say who sent it. This is one line in `decide()` if security prefers a stop.

**Porting them found a hole in mine:** an ended key skipped its own dates (fail-17). That is the same hole that the helper agent of 680 once found in its own code. It is fixed: the dates are checked first, for an ended key too.

## The eight holes of version 1, and how 1.1 closes them

Found by cl-8.send.conductor (#699). Security named the fixes on #660. Each one is a test in `Attacks` that expects its own refusal.

| | The hole | 1.1 | Test |
|---|---|---|---|
| A | Only in the Drive, Mal signs a page with a key that he lists himself | a page counts only when a key the reader knows, and that is in use, signed it. Before any page, that is the key of the compared card | Attacks A |
| B | The page number at its highest locks Ana out | a jump of more than 1,000 is refused | Attacks B |
| C | A copied everyday key widens itself to money | uses only ever become fewer. Money needs a newly compared card | Attacks C |
| D | A page moves "since" back or drops "until" | dates only ever become shorter | Attacks D |
| E | A thing marked everyday and money skips the money rules | anything with the sign for money is money | Attacks E |
| F | Another valid form of a signature, or one dropped, breaks the chain | one order and one form of a signature. The chain is over the signed part, and who signed is part of "the same page" | Attacks F (two tests) |
| G | A clock set back after a look makes a stale page fresh | the last look is kept too | Attacks G |
| H | A key that ended still signs | only keys in use sign | Attacks H |

`../cl-8.send.conductor/attack-v1/test_attacks.py` passes only while each hole is open. Against 1.1, all eight of its tests fail.

## What I checked

- `python3 -m unittest test_keypage.py`: 131 tests pass.
- Version 1: I removed seven of the rules, one at a time: the chain, the end judged by the time of receipt, the "since" date, a compared card at the start, the hash of every key, five minutes ahead, and money after a move. Each time, at least one test failed.
- Version 1.1: I did the same with the nine new rules: a known signer, the bound on the number, fewer uses, shorter dates, only keys in use sign, the low form, the one order, money as any thing with its sign, and the last look. Each time, at least one test failed.
- Version 1.1.1: I removed each of the 15 new rules, one at a time. Two were not caught at first: an ended key that has no line in the list of ends, and a signer past its "until" that vouches for a new key. I added tests 3c and 3d. Now every one of the 15 makes a test fail.
- Version 1.1.4: I put back the match on the card id alone, then on the card id and the point without the fingerprint, then the old naming in `check_own()`. Each made a test fail. All 20 attack tests of cl-8 still fail against 1.1.4.
- Version 1.1.3: I removed each of the seven new rules, one at a time: own keys only, never replacing a line, the shortest gap between looks, at most 4 keys added, not on a first page, room for every key in use, and the words about a copied key. Each made a test fail.
- Version 1.1.2: I removed each of the nine new rules, one at a time: `last_try` in the clock, `last_try` only going up, the button setting it, the uses first for money and for everyday, only a compared card vouching, "until" at its second, and both halves of the owner's rule for lines. Each made a test fail.
- Turning the attacks round showed that a test of mine was built wrong: the second page named the wrong page before it. The rule was right, and the test is fixed.

## Version 1.1.1

| | What security asked | 1.1.1 | Test, in `V111` |
|---|---|---|---|
| 0 | A reader with no page yet takes any number | the first number is at most 1,000,000 | 0, 0b |
| 1 | The clock set back, then one more look, lowers the last look (#719, 1) | it only goes up; a refused page sets nothing | 1, 1b |
| 2 | A copied key fills the page with 16 keys for good (#719, 2) | 16 counts keys in use; ended keys may leave, and the list of ends keeps them | 2, 2b, 2c, 2d, 3d |
| 3 | A key past its "until" still signs (#719, 3) | one function, `in_use()`, for signing and vouching, also by the reader's clock | 3, 3b, 3c |
| 4 | A key for money only opens pictures (#719, 4) | "This key is only for money." | 4 |
| 5 | A use that is not known | refused when reading and when writing, and by `decide()` | 5 |
| 6 | A reader who missed the page where a key ended | it takes the end from the list | 6, 6b |
| 7 | A clock that was once far ahead | the button, and money waits for a newer page | 7 |
| 8 | A copied key fills the 200 ends | see below | 8, 8b |

**A copied key fills the 200 ends** (security's case). Mal has Ana's phone key, copied, and her Drive.

- **Made-up ends, of keys that no reader saw:** one page fills the list, at once, and Rui takes it. Since 1.1.3 the list keeps room for the end of every key in use, so with two keys in use it holds at most 198 lines. Ana's end of the phone key still fits, even with every one of Mal's lines kept. And she may drop them anyway, since Rui never saw those keys (test 8).
- **Ends of keys that Rui saw:** those lines stay. Since 1.1.3, Mal adds at most 4 keys on one page, and Rui looks no sooner than three hours after his last try. So Mal needs 50 pages and at least 150 hours to fill the list. **Even then, Ana's page that ends the phone key and all of Mal's keys is taken** (test 8b). In 1.1.2 this took 16 pages and 48 hours, and then Ana had to move her page.
- **Meanwhile:** Ana's own Send sees the first page that she did not make within one look, at most nine hours, and its words lead to ending the phone key at once.

`../cl-8.send.conductor/attack-v11/test_attacks_v11.py` passes only while each hole is open. Against 1.1.1, all five of its tests fail. So do the eight of `attack-v1`.

## Version 1.1.2

| | What was asked | 1.1.2 | Test, in `V112` |
|---|---|---|---|
| 1 | Refused looks do not count, so a clock set back after them lets money from an ended key through (#731, 1) | two times: `last_try` at every look, and `last_page` | 1 |
| 2 | A key for money only opens a picture while the clock looks wrong (#731, 2) | the uses come first | 2 |
| 3 | An ended key for money only opens a picture received before its end (#731, 3) | the uses come first, for remembered keys too | 3, 3b, 3c |
| 4 | A card that only came "together" vouches, and Rui reads "checked" (#731, 4) | only a compared card vouches | 4, 4b |
| 5 | "Until" means two seconds in two places | valid while the time is earlier than "until", everywhere (`until_passed()`) | 5, 5b |
| 6 | The button must set `last_try` too | it does: the one way down | 6 |
| 7 | Dropping an end (security on my choice of 1.1.1) | see below | 7 |
| 8 | The order of the checks in `decide()` | one short list, above and in `DECIDE_ORDER` | every test of `decide()` |
| 9 | The order of the checks in `read()` (security, after reading 1.1.2): the README put "a known key signed it" before the number, and the code after the chain | the README now follows the code, and the code has `READ_ORDER` | `ReadOrder`: when a page fails two checks, the sentence is the earlier one's |

**Dropping an end.** An end may be dropped only for a key that **never stood on the page in full**. The made-up ends of a copied key are just that. Ana's device keeps the id of every key that ever stood in full on her page, on a page that it took, and never drops their lines (`Owner`). Since 1.1.3 it takes a page only when one of her own keys signed it, and since 1.1.4 "her own" means the card id, the signing point and the fingerprint of the key that encrypts, all as in her record (`own_signers()`). The reader's rule stays: a missing line is refused only for a key that this reader saw. Test 7: Rui saw key K in full, then missed the page where Mal ended it with 150 made-up lines. Ana's next page keeps K's line and drops the rest, and Rui takes the end of K from it. The same reader refuses a page that drops K's line.

**Two tests changed meaning, and I changed them.** "A clock set back cannot let an ended key through" asked for money from an everyday key and expected the words about the clock. With the uses first, that key now stops on its uses. So the key is now for money too, and the test still expects the clock. The check in `V111` that a refused page changes nothing now looks at `last_page` and the page kept, since `last_try` moves at every look on purpose.

`../cl-8.send.conductor/attack-v111/test_attacks_v111.py` passes only while each hole is open. Against 1.1.2, all four of its tests fail. So do the five of `attack-v11` and the eight of `attack-v1`. Against 1.1.3, all three of `attack-v112` fail as well, for the reasons given in the section "Version 1.1.3".

## Version 1.1.3

| | What was found or asked | 1.1.3 | Test, in `V113` |
|---|---|---|---|
| 1 | With only the Drive, Mal's page changes an end line on Ana's device, and Rui refuses every page of hers after it (#760, 1) | `Owner.saw()` takes a page only when a key signed it that her own record (`own_keys`) holds as hers, never from the page. It never replaces a line that it has | 1, 1b |
| 2 | With only the Drive, Mal's pages put more than 200 keys "in full" on Ana's device, so no page of hers fits (#760, 2) | the same: Mal's pages are not taken | 2 |
| 3 | With a copied key, a page fresh for one second makes Rui look again at once, so the list of ends fills in minutes (#760, 3) | no look sooner than three hours after the last try | 3, and `Schedule` |
| 4 | That only slows the attack (security) | at most 4 keys new to the reader on one page | 3b, 3c |
| 5 | The same (security) | the lines and the keys in use together are at most 200, so the end of a key in use always fits | V111 8 and 8b |
| 6 | The same (security) | "changed, and not by this device" leads straight to ending the key that did it | 4 |

**Tests that changed meaning, and why.**
- V111 test 2 added 14 keys on one page with the copied laptop key. That is now refused, so it adds 4. It still shows ended keys leaving the page.
- V111 tests 8 and 8b showed Ana locked out. Now they show that she is not.
- V112 test 7 needs Ana's own record of her keys.
- `Schedule` asked that a page fresh for one hour bring the next look to that hour. It now brings it to three hours, and a page fresh for four hours still brings it to four.
- `READ_ORDER` has one step more.

**Why cl-8's attack tests fail.**
- `attack-v112` test 3 is refused for adding more than 4 keys.
- Tests 1 and 2 build `Owner()` with no record of Ana's keys, so it takes no page at all, and their assertions fail for that reason. `V113` tests 1 and 2 do the same with Ana's record: Mal's page is not taken, and Ana's page is.

**A cost, for security to weigh:** a reader that missed several pages sees all their new keys at once. If Ana adds more than 4 keys between two looks of a reader, that reader refuses her page loudly, and they must check another way. Adding keys is rare, so I kept the rule as asked.

## Version 1.1.4

| | What security found | 1.1.4 | Test, in `V114` |
|---|---|---|---|
| 1 | Mal, with only the Drive, writes the card id of Ana's laptop beside his own signing key, and `Owner.saw()` takes the page. Attacks 1 and 2 of #760 are back | `own_keys` holds each card id with its signing point and encrypt fingerprint; `own_signers()` asks for all three. `parse()` has checked the signature with the point of that entry, so it was checked with her point | 1, 1b, 1c |
| 2 | `check_own()` would blame her real laptop key | it names a key only on the same match; otherwise "changed by a key that is not yours" | 2, 2b |
| 3 | A reader that missed several pages refuses more than 4 new keys: the words should not be a dead end | "Compare a card with this person again, by a call or in person: then Send follows their page from there." | 3 |

## Not checked, and still open

- The place on the card (the card format), as said above.
- Real keys that encrypt: in the tests they are made-up bytes, because a reader only ever hashes them.
- **Decided since version 1:** the place travels in a field of its own, inside the signature, in key card version 3 (security, on #660). Whoever takes part 4 writes that field with cl-1.security.semgrep.
- **Part 3 follows 1.1** (#702). Nothing in 1.1.1, 1.1.2 or 1.1.3 changes its stories.
- The format still says version 1 in its first byte and its label. All of this is on paper, and no page of version 1 exists anywhere, so I did not count up.
- cl-8.send.conductor can try again.
