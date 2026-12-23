# What a sealed secret says about itself

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-177: Decide what the picture says about itself: its type, how it opens, its colours and a checksum](../README.md)<br>
> **[Comment on issue #177](https://github.com/SovereignWebsite/Issues__Send/issues/177)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-177/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For issue 177. **A design for review, not a security approval.** Nobody but its author has checked it. No real secrets until 173 is done.

**In one line:** 5 public bytes say how the secret opens, until when, and how often. The encryption protects them, so nobody can change them and still open the secret.

## Every byte

| Bytes | What | Seen by | Protected by |
|---|---|---|---|
| **0** | Version (high 4 bits, now 1) and how it opens (low 4): 1 open, 2 passphrase, 3 one person | Everyone | The tag |
| **1 to 3** | End date: quarter hours since 1970, UTC. 0 means none. Lasts until 2448 | Everyone | The tag |
| **4** | Most openings. 0 means no limit | Everyone | The tag |
| next 32 or 16 | Open: the key itself. Passphrase: a random salt | Everyone | A change gives another key |
| next 12 | A random IV | Everyone | The tag |
| next | **Sealed:** 1 byte with the length of the template name (0 is plain), the name, the secret in UTF-8 | Whoever can open it | The tag |
| next 16 | The AES-GCM tag | Everyone | |
| last 2 | Checksum of all before it (CRC-16/CCITT-FALSE) | Everyone | Nothing. It finds accidents only |

Bytes 0 to 4 are **the label**. All of it, passphrase type: 52 bytes plus the secret and template name. Open type: 68.

**Also public: the length of the secret,** and roughly when it was made, if the page always offers 1, 7 or 30 days.

## An example for each type

The secret is `tulip-ladder-42`, made up. It ends on 29 December 2026, 14:00 UTC. The tests open the first two.

| Type | Label | What the page asks for |
|---|---|---|
| Open | `11 1e7e38 00` | Nothing. "Anyone who has this can read it" |
| Passphrase | `12 1e7e38 00` | The passphrase |
| One person | `13 1e7e38 00` | Their key. Today: "This page cannot open that type yet" |

```
s.ER5-OACYAlT4qQLh6vfCrVAF0yXrCTX8u_LzYR-58Ct5xGu5dkHMer5BfSCGa1HL8VbayPHy6WppAbSG34oxwKD4ypdMdoCahFg-BJldOl5k31o
s.Eh5-OACGIPWOo99othTJS4BxTFwkNkvo2Eom9AMquSm68vtFIgiZoRL4PaGOFgEie-26ZoVKrhSvQAMAfcGBxYB0PA
passphrase for the second: maple otter lemon ridge cobalt wind
```

The rest of type 3 is not designed here, see 170.

## How a page reads it

It stops at the first "no", and never guesses.

1. **Checksum wrong:** "damaged or incomplete, copy it again".
2. **Another version, or an unknown type:** "load the page again, or ask for a new one".
3. **Openings is not 0:** this page cannot count, so it does not open it.
4. **End date passed:** says when, before it asks for a passphrase.
5. **Asks for what the type needs, then opens.** If the tag fails: "check each word, or it was changed". AES-GCM cannot tell which.

Until step 5 works, the label is only a claim. Two things stay the same in every future version: the first 4 bits are the version, the last 2 bytes are this checksum. So an old page can tell "newer" from "damaged".

**The end date is a help, not a lock.** Our page refuses. Other software, or a changed clock, does not. With a server later, the link names a stored file, and the server refuses by the same date and keeps the count for byte 4.

## The same bytes everywhere

| Carrier | How |
|---|---|
| Link | `https://send.sgit.ai/secret/#s.` and the bytes in base64url. The part after # is not sent to servers |
| QR code | That link, so a phone camera opens the page |
| Block of text | `s.` and the same text. Spaces and line breaks are ignored |
| Strip | The raw bytes. The strip adds its own length, checksum and error correction, so the label is covered too |

The drawing in 165 has `#s1.`. Here it is `#s.`, so the version is in one place only.

## Why

- **AES-256-GCM, with the label as additional authenticated data.** It is a standard use of what Send has.
- **PBKDF2-SHA256, 600,000 rounds, fixed by the version.** Send uses this today. A label cannot ask for a weaker setting, or for one that hangs the page.
- **The date in quarter hours,** rounded up: 3 bytes in place of 4, and it hides the exact minute.
- **2 bytes of checksum:** the page can say "damaged" before anyone types. It misses about 1 random fault in 65,536, and then the tag still refuses.
- **Passphrases are tidied:** extra spaces go, accents get one form (NFC). Capitals count, so the page should switch off automatic capitals.

## Measured

On 22 December 2026, with the QR code of Send API v0.1.1 and the page address drawn in 165.

| | Open | Passphrase |
|---|---|---|
| Link for a 20 character secret | 149 characters | 127 characters |
| Its QR code, at Send's normal setting (M) | version 8 | version 8 |
| Longest plain secret in a QR code, M | 1,657 bytes | 1,673 bytes |
| Longest, lowest error correction (L) | 2,123 bytes | 2,139 bytes |

- **Bytes, not characters:** an accent or an emoji takes more. The longest are version 40, the largest there is.
- **The strip:** open type, 20 characters came back 50 times of 60, and 4,000 characters 60 of 60. Never wrong. The gap is the known fault in 166.
- **Tests:** 18 of 18 pass in Node. A short check in one desktop Chromium passed too.

**Guesses, not measured:** a phone may not read a version 40 code. A 300 character secret makes version 17 or 18, which looks like a safer limit. We tried no phone, no chat app and no slow device. With RSA-4096 keys, type 3 would add 512 bytes.

## What the Send API needs

A new release, since a release is never edited. **The change is two functions in `send/send-crypto.js`:**

- `encryptBytes(key, plaintext, label = null)` and `decryptBytes(key, payload, label = null)`
- When a label is given, add `additionalData: toBytes(label)` to the AES-GCM settings. Without one, nothing changes.

We tried this on a copy in memory. It opened a secret from `label.mjs`, and the other way round. Without a label it still matched v0.1.1.

**Used as they are:** `randomBytes`, `bytesToBase64url`, `base64urlToBytes`, `importKey`, `deriveKeyPbkdf2` (with the salt as base64url), and `modules` or `toSvg` for the QR code. We checked that both key functions give the keys `label.mjs` uses.

Then, for 68: `label.mjs` becomes `send/send-secret.js`, and `send-api.js` exports it. `parseFragment` in `send-link.js` learns `s.`. Today it answers "unknown", which is safe.

## What a reviewer should question first

1. **Is the passphrase strong enough for ever?** Whoever has the link can try passphrases with no limit, also after the end date. Six words from 320 give about 10^15. Are 600,000 rounds and six words enough?
2. **Is it fine to show the length?** Hiding it costs space in the QR code. Filling up to a fixed size could be added inside the seal.
3. **Nothing proves who sent it.** Whoever has an open secret can read it and make a new one. A sender can also craft one text that opens differently with two passphrases, because AES-GCM allows that. Does it matter here?
4. **In the open type, the key is next to the secret.** It hides it from a glance only. The page must say so.
5. **Is a visible end date a problem?**

Code: `label.mjs`. Tests: `node --test label.test.mjs`.
