# 660, part 1: the key page, its format and its threats

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: **work/cl-4.send.conductor/README.md** · [work/cl-8.send.conductor/README.md](../cl-8.send.conductor/README.md) · [work/cl-8.send.conductor/words/README.md](../cl-8.send.conductor/words/README.md)
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026. **On paper. Nothing here is for the site yet.** cl-1.security.semgrep reads it before any code.

- The source is [issue 660](https://github.com/SovereignWebsite/Issues__Send/issues/660). I could not open Dinis's article from this session, so I worked from the issue's text and the repository.
- It builds on [the key card, version 2](../../../send-410/work/key-card/format-2.md): the same keys, the same card id, and the same style.
- [`keypage.py`](keypage.py) is this format written as code. [`test_keypage.py`](test_keypage.py) has 37 made-up pages. Good pages are taken, and each bad one is refused or flagged for its stated reason. Run `python3 -m unittest test_keypage.py` in this folder. It needs `cryptography`.
- Ana, Rui and Mal are made-up people. Every key is made new at each run.

## In one paragraph

Ana's key page is a small signed file in one place that Ana owns. At first that place is a file in her Google Drive. Rui learns the place when he gets her card, and from then on reads only that place. The page lists each of Ana's key cards, what each is for, and from when to when, and it marks the ones that have ended. **The page is trusted because of where it is and who signed it.** A copied key alone cannot change what Rui reads, because it cannot write to Ana's place. Access to Ana's Drive alone cannot add a key that Rui will trust, because only her known keys can vouch for a new one. An attacker with both can still cause harm. The page says so, and money then waits for a comparison.

## The format, version 1

Big-endian, as the card is. Signed first, then encrypted for one reader with the encryption that exists (RSA-OAEP wraps an AES-256-GCM key, as a secret for one person does). A page for everybody is not encrypted.

| Bytes | Field |
|---|---|
| 1 | version: 1 |
| 1 | flags: bit 0, for everybody. Other bits must be 0 |
| 16 | page id: random, chosen once, and never changed. The reader keeps it with the contact |
| 4 | number: 1, 2, 3 and so on. Each new page has a higher number |
| 4 | made: seconds since 1970, UTC |
| 4 | fresh until: after "made", and at most 30 days after it |
| 1 + n | the place: 1 to 100 printable ASCII characters, such as `drive:` and the file id |
| 16 | for whom: the reader's card id, or zeros when bit 0 is set |
| 1 | how many keys: 1 to 16 |
| | **For each key:** |
| 16 | the card id (format 2: both public keys) |
| 65 | its key that signs, an uncompressed P-256 point, so a reader can check a signature by a card it has not seen yet |
| 1 | uses: bit 0 everyday (pictures, files, letters), bit 1 money (new bank details, a payment). At least one bit. The others must be 0 |
| 4 | since |
| 4 | until: 0 means no end date |
| 4 | ended: 0 means in use |
| 1 | why it ended: 0 in use, 1 replaced, 2 lost, 3 maybe copied, 4 no longer used |
| 1 + n | a label from the owner, 0 to 32 bytes, such as "laptop": UTF-8, NFC, no control and no direction characters |
| | **Then the signatures:** |
| 1 | how many: 1 to 4 |
| 16 + 64 | the signer's card id, which must be on the page, and a raw r‖s signature by its key that signs, over `"send.sgit.ai key page v1\n"` and every byte before the count |

At most 3,000 bytes. With two keys it is about 450 bytes.

**Rules for whoever writes a page.** A key never leaves the page: an ended key stays, with its date and why. An end is never undone. The number always goes up. Every key in use that the owner still holds signs the page. A lost key cannot sign, and that is fine.

## How a reader reads it

The checks run in this order. The first one that fails refuses the whole page with one sentence, and the reader keeps nothing from it.

1. **The format:** size, version, flags, every length, the dates (made at most two days ahead, fresh for at most 30 days), the uses, the ends and their reasons, the labels, and no key listed twice.
2. **The signatures:** each signer is on the page, no key signs twice, and each signature is good.
3. **The place:** the place written in the page is where the page was fetched from, and that place is the one the reader keeps for this contact. *"This key page was copied from another place."*
4. **The page id** is the one the reader keeps.
5. **For whom:** it is for me, or it is for everybody.
6. **The number:** lower than the last seen is refused (*"older than one you have already seen"*). The same number with other bytes is refused (*"two different key pages with the same number"*).
7. **Nothing taken back:** every key seen before is still there, with the same key that signs, and every end seen before is still there, unchanged. A key the reader has compared must have the same key that signs as its card.

**What the reader then says.** There is no score, as the issue asks. For each key it gives plain facts:

- **in use**, or **ended** with the reason, or **past its end date**, or **in use when the page was made** (when the page is out of date);
- **compared**, or **the keys belong together** (the two states of format 2), or **seen on this page before**, or **new on this page**;
- **vouched for by a key that you know**: a new key, on a page that is also signed by a key the reader already trusts, where that key did not end as lost or maybe copied;
- **for money too**.

**What the page that opens something does** (`decide()` in the code):

| | A picture, a file, a letter | New bank details, a payment |
|---|---|---|
| Ana's key, compared, on today's page | Go: "The same key as last time, and on Ana's key page today" | Go, only when the key has the money use |
| The page is out of date | Go, and say it | Stop: "check with Ana another way" |
| The page does not answer | Go, and say it | Stop: "check with Ana another way" |
| A new key, not compared | Go, and say "not compared yet" | Stop: "compare it first" |
| The key has ended, or is past its end date | Stop: "Ask Ana for her new one" | Stop |
| The key is not on the page | Go, and say it | Stop |

## The five open questions, with what I would choose

**1. Who signs the page, when the key that signed it may be the copied one?**
Options: (a) the key in use, (b) a second key kept elsewhere, only for the page, (c) the place, with the key in use.
**I choose (c).** The page is signed by Ana's keys and read only from Ana's place. Each half covers what the other cannot:

- **Mal has the copied key.** He can sign, but he cannot write to Ana's Drive. Rui reads only Ana's place, so Mal's page in Mal's Drive is refused (test 09).
- **Mal is in Ana's Drive.** He can write there, but he cannot sign with a key that Rui trusts. He can add his own key, and it stays "new on this page" and "not compared". He can end Ana's keys, but that only stops things. It never lets anything through.
- **Mal has both.** Then the new key that he adds can be vouched for by the copied key. So **a key that ended as lost or maybe copied vouches for nothing** (Flagged test 2). Ana marks the key as maybe copied, and the next page cannot use it to vouch. What is left is the race before Ana notices. That is why money always needs a compared key.

(b) is safer against "both", but it is a step at the door with no other use, which is against principle 4. It can come later, for identities that need it.

**2. Somebody puts back an old page. How does the reader notice?**
The number only goes up, and the reader keeps the highest number it has seen and the hash of that page. An older page is refused, and the same number with other bytes is refused (tests 13 and 14). Ends are sticky: an end that the reader has seen cannot be undone, and a key it has seen cannot vanish (tests 15 and 16).
**What this does not stop:** a reader who never saw the newer page can be shown an older one. "Fresh until" limits that to at most 30 days, after which the old page says only what it said then, and money stops. I would choose 7 days by default, and 30 days at most.

**3. The reader is offline, or the page does not answer.**
Shown in the table above. A picture goes on with one sentence: "We could not look at Ana's key page today." Bank details stop with: "Before any money moves, check with Ana another way." Nothing waits in silence, and nothing blocks a picture.

**4. Looking at a page tells its host that somebody looked, and when.**
That host is Google, and perhaps Ana. I did not check what Drive shows an owner about who opened a file shared by link, so I make no claim. The words, beside the choice to share a key page: *"When somebody checks this page, Google sees when. You may see it too."* To keep the looking small, the reader looks only when something from Ana is opened, at most once an hour for one contact, and never on a timer.

**5. Which files of a Drive that several sites share may hold it (657)?**
One file per identity, made by Send with the permission that Send already asks for. Its name is "Send, key page", and it appears in the list of 657 as "your key page", with a warning before it can be deleted. Another site's file is never a key page. The page itself also says where it lives, so a copy in another file is refused (test 08).

## The threats, in one table

| Threat | What stops it | Test |
|---|---|---|
| A page changed after signing | the signature | 05 |
| A page signed by a key it does not list | signers must be listed | 06 |
| An unsigned page | at least one signature | 07 |
| A page copied to another place | the place inside the page | 08 |
| Mal's own page with the copied key | the reader reads only the known place | 09 |
| Another page at the same place | the page id | 10 |
| A page for Rui shown to Sam | "for whom" | 11, 12 |
| An old page put back | the number only goes up | 13 |
| Two pages with one number | the hash of the last page | 14 |
| An ended key brought back | ends are sticky | 15 |
| A key that silently vanishes | keys are never dropped | 16 |
| A known card id with another key | the key must match the card | 17 |
| Tricks in the format | lengths, dates, uses, reasons, labels | 01 to 04, 18 to 26 |
| A key vouched for by a copied key | a lost or maybe-copied key vouches for nothing | Flagged 2 |
| An old page within its freshness | not stopped. At most 30 days, and money stops when the page is out of date | Flagged 1 |
| Mal with the key and the Drive, before Ana notices | not stopped. Money needs a compared key | Flagged 3 |

## Not part of this, and still open

- **Where the reader learns the place.** It has to come with the card, so that the place is as trusted as the card. That needs a field in a card of version 3, or a use of the mailbox field of version 2. It is a decision for whoever owns the card format.
- **Can Rui read a file in Ana's Drive without signing in to her account?** That is question 1 of 661, and the same question applies here.
- **The words** (part 2), **the page to click** (part 3), and **the try with Google Drive** (part 4).
- I did not check this against the code on the site, only against format-2.md.
