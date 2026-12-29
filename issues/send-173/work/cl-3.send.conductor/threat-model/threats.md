# The threat model of Send: pictures and letters

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../../send-164/README.md) / [send-173: Check that it is safe before anyone uses it for something real](../../../README.md)<br>
> **[Comment on issue #173](https://github.com/SovereignWebsite/Issues__Send/issues/173)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-173/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/threat-model/README.md](README.md) · **work/cl-3.send.conductor/threat-model/threats.md**
<!-- /nav -->

For Issues__Send #173, its second box ("The threat model, #134, has a part about pictures"). #134 is closed into #124, so this is the part that covers secrets as pictures, and letters. It is **one part of the threat model**, not all of it: files kept on a server, vaults and accounts have parts of their own.

- **Version read:** the site at v0.2.44 (branch `send-244-join`, tools/version.json), with the Send API release that tools/api.json pins, v0.1.3, served from website/static/api/v0.1.3/.
- **How:** reading code and tests. A control names its file, function and test only where they were found.
- **Not an approval.** The pages no longer carry a warning about real secrets (Dinis, 24 December 2026).
- **Sources:** #177 (the label), the two reviews of #173, and #522.

Paths: `api/` is website/static/api/v0.1.3/send/, `secret/` is website/assets/secret/, `app/` is website/assets/app/, tests are in tests/.

## 1. Scope: the kinds

| Kind | What is sent | Who can open it | Label byte 0 |
|---|---|---|---|
| **A. A picture with nothing** | one picture that holds the key and the sealed secret | whoever has the picture | `11` (open) |
| **B. A picture with a passphrase** | one picture, and words told another way | whoever has the picture and the words | `12` (passphrase) |
| **C. A picture for one person** | one picture, its key locked to their public key (RSA-OAEP 4096) | only the holder of that private key | `13` (person) |
| **D. A picture in two halves** | a data picture and a key picture (#522, way 1), sent two ways | whoever has both | data half holds an open secret without its key |
| **E. A letter** | one picture, encrypted for one key, signed by the writer's card | only the reader's key; the signature says which card wrote it | its own format, `letter.` |

B is going away with #522; what was made with words still opens. A to D share the format of #177: 5 public label bytes, what opens it, an IV, the sealed part, the tag, a 2-byte checksum.

## 2. Assets

1. **The content of the secret or letter**, and the template name inside the seal.
2. **Who it is for** (kind C and E): only that key opens it.
3. **That it was not changed:** the content, and the label (type, end date, openings), so a changed picture does not open.
4. **The sender's identity, where signed** (kind E, and a signed secret): which card wrote it, and whether the reader compared that card.
5. **The reader's private key**, which opens kind C and E.
6. **The page itself:** that a picture or letter cannot make our page run code, show markup, or send the reader somewhere.

## 3. Adversaries

| Who | What they have | What they want |
|---|---|---|
| **Whoever holds the picture** | a copy: a chat service, a mail provider, a backup, a shared album, someone who sees the screen | to read the secret |
| **Someone in between** | the picture on its way | to swap it, change it, or change the key that a contact has |
| **A page that is not ours** | a look-alike site, or our page inside their frame | to take the secret or the words |
| **A crafted picture** | a file made to cause trouble | to hang the page, crash a reader, run code, or show false text |
| **Someone with the device** | the browser, unlocked | to open what that browser's key opens |
| **A server** | for files kept there: the encrypted file and its id. For pictures and letters: nothing, no server is in the path | to read what it stores |

## 4. Facts that are public and true for every kind

- **The label is authenticated.** The 5 bytes are the additional authenticated data of AES-GCM; for kind C the fingerprint and the locked key are too. The checksum finds accidents only.
- **Rounds are fixed by version.** PBKDF2-HMAC-SHA256, 600,000 rounds, set by version 1 and never read from the picture, so a picture cannot ask for fewer, or for so many that the page hangs.
- **Text goes into the page only as text.** The policies refuse HTML strings in the browser itself.
- **Reading has limits** of size and time, checked before work.
- **The end date is a help, bound to the device's clock.** Our page refuses after it. Other software, or a clock set back, does not. The code, the design and the card say so.
- **The length shows.** Anyone with the picture sees the exact length of the secret and its template name (#177). A letter does not: every letter is 2,469 bytes.
- **For kind C and E, 8 bytes of the reader's key fingerprint show**, so two pictures for the same person can be linked.
- **Six suggested words give about 2^50 choices** (six from a list of 320). The earlier review says that is enough for now, and eight words for anything meant to last; key backups use eight.
- **Nothing proves who sent a picture with nothing** (or with a passphrase). Whoever can open it can make a new one. The pages say "Not sure who sent you this? Call them first."
- **Open it at an address you already know.** Anybody can draw a picture that looks like ours. No picture of ours carries a link.

## 5. Controls for every kind (the page and the reader)

| Threat | Control | Where | Test that shows it |
|---|---|---|---|
| A picture sends the reader to a bad site | The QR code holds the text form `s.` and base64url, never a link; nothing in a secret becomes a link | secret/kinds/qr.mjs `draw`; secret/templates.mjs | test_secret.mjs "the code holds the text form and no link, and the card says only what the template says"; test_pictures.mjs "the code of the pages has nothing that puts a secret after a #" |
| An old link with a host in it moves the reader | `fromText` keeps only what follows `#`; pasted links must start with `https://send.sgit.ai/` | api/send-secret.js `fromText`; app/send.js `LINK` | test_secret.mjs "an old block of text and an old link open: typed, or pasted anywhere on the page" |
| Text in a secret runs as code or markup | Text goes in with `textContent`; policies `require-trusted-types-for 'script'` | secret/secret.mjs `reveal`; tools/sitekit.py `policy()` | test_secret.mjs "a secret that holds HTML is shown as text, and gets no link" |
| Dropped or pasted HTML becomes markup or fetches a stranger's address | Only the address of a picture is taken, with one bounded pattern; only `data:`, this origin's `blob:` or the site's own files are fetched | secret/given.mjs `given`, `fromData` | test_secret.mjs "HTML from a stranger never becomes a part of the page, and the address of a server in it is never asked for" |
| A huge picture hangs the page | Size from the header before unpacking; over 40 MB or 64 million pixels refused | secret/picture.mjs `loadPicture` (`MAX_FILE`, `MAX_PIXELS`) | test_secret.mjs "${kind}: every problem with a picture says what it is and what to do next" (a 41 MB file is called too large) |
| A crafted strip or drawing makes a reader loop | Strip: 50 million pixels, 2 seconds, 400 marks, 30,000 cells. Drawing: 4 seconds, 300 corners | secret/strip.mjs `LIMITS`; secret/drawn/engine.mjs `LIMITS`, `reading` | test_secret.mjs "a strip that is newer, or that takes too long, gets its own message"; "out of time is what it says, also when the QR reader sees corners or a QR code, or another size is damaged"; test_drawn.mjs "noise, a wall of corner marks, a card that is painted over, a tiny one and an empty one: never bytes, never an error of the code" |
| Crafted bytes break the parser | `inspect` checks checksum, version, type, openings and every length before any work; `open` decodes with a fatal UTF-8 decoder and refuses a template name over 32 bytes | api/send-secret.js `inspect`, `open` | test_secret.mjs "newer versions and other types are refused with what to do" |
| A picture asks for a count this page cannot keep | A non-zero "most openings" byte is refused | api/send-secret.js `inspect` (`ESERVER`) | none found in this repository |
| A page that is not ours frames our page | Inside another page, /secret/ shows only a message | secret/secret.mjs (`window.top !== window.self`) | test_secret.mjs "inside another page it shows nothing but a message" |
| A changed copy of the API runs in our page | The release is pinned; a changed file does not run and the page says so | tools/api.json; secret/api.mjs; app/api.js | test_policy.mjs "a changed file of the API is refused: the first one, one that it imports, one of the vault library, and on /secret/" |
| The page talks to others while a secret is made or opened | /secret/ has no `connect-src`; other pages talk only to the hosts they need | tools/sitekit.py `policy()` | test_policy.mjs "each page talks only to the hosts it needs, and only to the server that this browser is set to"; test_secret.mjs "a draft is only on the page: nothing is sent or kept while somebody types..." |
| A secret is left on /secret/ | It is cleared when the page is left, and after ten minutes | secret/secret.mjs | test_secret.mjs "leaving the page clears it, and coming back shows nothing"; "ten minutes later it is gone, before anything is shown, and the page says so" |
| Notes between pages leak the secret in an address | Notes go through sessionStorage of the same tab, read once, for at most a minute | secret/pass-on.mjs `leaveNote`, `takeNote`, `sweep` | test_pictures.mjs "a note that /secret/ never read goes at the next visit to /open/, and a note that is not ours opens nothing" |
| Two pictures of the same secret can be linked | Salt and IV are fresh each time | api/send-secret.js `seal` | test_secret.mjs "two pictures of the same text, words and choices differ in every random part: the salt and the IV" |
| A changed end date opens after its time | The end date is in the label (authenticated) and checked before anything is asked | api/send-secret.js `inspect`, `open` (`EENDED`) | test_secret.mjs "the end date is respected, with a moved clock, for 1, 7 and 30 days"; "a picture that ended, was changed or needs something else is refused like a link" |

**What code cannot stop:** a look-alike picture or site. The answer is the rule of #173: open at an address you already know.

## 6. A. A picture with nothing

| Threat | Control | Where | Test |
|---|---|---|---|
| Whoever has the picture reads it | **None, by design.** The key is next to the secret. The sender page, the card and the opened page all say so | secret/secret.mjs `drawLock` | test_secret.mjs "with the passphrase off, it opens without one, and both people read who else can" |
| Someone changes the content or the label | AES-256-GCM, label as additional data | api/send-crypto.js `gcm`, `decryptBytes` | test_secret.mjs "a changed type, date or byte does not open" |
| Someone claims to be the sender | **None.** Nothing proves who sent it (public, #177) | the cards and pages say so | none needed |

## 7. B. A picture with a passphrase (going away with #522)

| Threat | Control | Where | Test |
|---|---|---|---|
| Whoever has the picture guesses the words, with no limit and also after the end date | PBKDF2-SHA256, 600,000 rounds fixed by version; a fresh 16-byte salt; the suggested words are six from 320 (about 2^50), drawn with rejection sampling from the browser's random source | api/send-secret.js `ITERATIONS`, `keyFor`; api/send-friendly.js `randomWords` | test_secret.mjs "1: the suggested words open with a capital, commas or hyphens; one try is enough to type" |
| A picture asks for weaker settings | Rounds are never read from the label | api/send-secret.js `ITERATIONS` | as in section 5 |
| The key made from the words leaves the browser | It is made non-extractable | api/send-crypto.js `deriveKeyPbkdf2` (`extractable = false`) | none found in this repository |
| A wrong passphrase shows something | AES-GCM refuses; nothing is shown; it can be tried again | api/send-secret.js `open` (`EOPEN`) | test_secret.mjs "a wrong passphrase gives the message, never a secret, and can be tried again" |
| The words are sent with the picture | The message that goes with the picture never holds the words | secret/secret.mjs | test_secret.mjs "the picture is copied, the message is plain and never has the words, and the step with the words has neither the picture nor the secret" |
| The label is changed from passphrase to open | Authenticated label | api/send-crypto.js `gcm` | test_secret.mjs "a changed type, date or byte does not open" |
| Someone claims to be the sender | **None** (public) | | |

Public and open for the three reviews and Dinis: whether six words and 600,000 rounds are enough when someone can try for ever. The earlier review: enough for now, eight words for anything meant to last. #522 removes the words.

## 8. C. A picture for one person

| Threat | Control | Where | Test |
|---|---|---|---|
| Whoever has the picture reads it | The content key is random and locked to the reader's RSA-OAEP 4096 public key; only their private key opens it | api/send-secret.js `lockTo`, `open`; api/send-crypto.js `wrapBytes`, `unwrapBytes`, `isPersonKey` | test_pictures.mjs "a wrong passphrase, another person's key and a past end date say so, for a picture on /open/" |
| A page without the key is given it | It says whose key it needs and opens nothing | api/send-secret.js `open` (`EPERSON`) | test_secret.mjs "a secret for one person is not opened here: the page says so, and leads to /open/. ..." |
| Someone swaps the fingerprint or locked key | Both are in the additional data | api/send-secret.js `guarded` | test_secret.mjs "a changed type, date or byte does not open" (the type byte) |
| Someone in between gives the sender a false public key | Keys are swapped as cards; both sides get one text to compare, and a person in the middle gives two different texts | secret/key-card.mjs; app/swap.js | test_key_card.mjs "both sides get the same text, in either order; a person in the middle gives two different ones"; "a changed letter anywhere is refused"; test_swap.mjs "compared belongs to a card: another card with the same key that encrypts never says compared, never takes its place unasked, as a card or as an answer" |
| A card with a look-alike or unsafe name | Names are NFC, at most 64 bytes, no control, line or direction characters | secret/name-rule.mjs `nameOk`, `fits` | test_key_card.mjs "cut, too long, a newer version, a date in the future, and an unsafe name are refused" |
| Someone with the device takes the private key out | Outside an identity, a kept private key cannot be taken out; inside an identity, keys are in a keyring opened by its words or a passkey | app/keystore.js; secret/keyring.mjs | test_keyring.mjs "the data key cannot be taken out of a session" |
| An onlooker links pictures for the same person | **None, by design.** 8 bytes of the fingerprint show (public) | | |

**What code cannot stop:** someone using the unlocked browser opens what its key opens.

## 9. D. A picture in two halves

| Threat | Control | Where | Test |
|---|---|---|---|
| Whoever has one half reads it | The data half has no key (the 32 bytes are taken out); the key half holds only the key and a mark. Neither opens alone, also on an older page or the API | secret/pair.mjs `split`, `which`, `rejoin` | test_pair.mjs "neither half opens anything alone, and the key picture holds the key and the mark only"; test_secret.mjs "two halves (#522): the data and the key as two pictures, with no words; one alone opens nothing, both open it, in any order" |
| Halves of two pairs are mixed, or a wrong key claims the mark | Marks must match before anything is tried; a wrong key fails at AES-GCM; the mark is also in the sealed template | secret/pair.mjs `rejoin`, `checked` | test_pair.mjs "two halves of different pairs are told before anything is tried, and a wrong key that claims the mark fails at AES-GCM" |
| A crafted half | Strict: version 1 open kind, exact key length, a mark of four letters of the list | secret/pair.mjs `which`, `rejoin` | test_pair.mjs "strict: only version 1 of the open kind, the exact length of the key, a mark of four letters of the list; any other kind is refused" |
| The mark gives away the key | The mark is random, never made from the key, the content or a name | secret/pair.mjs `mark` | none found that tests independence directly |
| Both halves go the same way | **None in code.** Then it is the same as a picture with nothing (#522); the page says to send them two ways | | |

## 10. E. A letter

| Threat | Control | Where | Test |
|---|---|---|---|
| Whoever has the letter reads it | A random content key, locked to the reader's public key; the content is AES-GCM with a fixed label and the head as additional data | secret/letter.mjs `writeLetter`, `readLetter` | test_letter.mjs "a letter: there and back, the same size every time, and every attack of the format refused" (another person does not open it) |
| The size tells something | Every letter is filled with zeros to 2,469 bytes; the zeros are checked | secret/letter.mjs `LIMITS`, `readLetter` | test_letter.mjs, the same test ("zeros that are no zeros, and an inside of another size") |
| Someone changes the text, the card or the signature | The signature covers a fixed label, the writer's whole card and the text; a card signed by another key, another text, an older card with the same id, another purpose or a time days ahead are refused | secret/letter.mjs `readLetter`; secret/key-card.mjs `readRecord` | test_letter.mjs, the same test ("Ana's signature, with another text", "with the card of Mal", "with an older card of Ana", "Ana's card, signed by Mal", "a record that is for a secret, or for a file", "a time nine days ahead") |
| A letter to someone else is sent on to me | Signed for the reader's card id; a letter for another card is refused and accuses nobody | secret/letter.mjs `readLetter` (`notForCard`) | test_letter.mjs, the same test ("a letter from Ana to Mal, sent on by Mal to Heron") |
| An answer passed off as a letter, or the reverse | Different labels | secret/letter.mjs; secret/key-card.mjs `openAnswer` | test_letter.mjs, the same test ("an answer is not a letter, and a letter is not an answer") |
| A letter sent again | A repeat, or an older time, is noticed for a known contact | app/letter-read.js | test_letter_page.mjs "the same letter again: said so, and in the box at the top of the home page" |
| A stranger writes as somebody | The name comes only from the contact; until two people compare cards, the page names the writer as someone who calls themselves that | app/signed.js `verify`, `fromLine`; app/letter-read.js | test_swap.mjs "the one kept first is no more that person than the second: the words say so, and neither takes the place of the other" |
| A fault in the check is shown as a good letter | A failed check shows nothing | secret/letter.mjs `readLetter` (`broken`, `changed`) | test_letter.mjs "a fault in our own check is no fault of the letter: it says the page could not check it, and shows nothing" |
| A newer or broken letter | Version and exact size checked first | secret/letter.mjs `readLetter` | test_letter.mjs, the same test ("a newer version, no version, too short, too long", "one bit changed, in four places") |

## 11. Signed secrets (where a secret carries a signature)

| Threat | Control | Where | Test |
|---|---|---|---|
| A false signer | The signer is looked up among contacts by card id; ECDSA P-256, purpose, sender id, SHA-256 of template and text, and that it was for my card are all checked; "compared" only for the card that was compared | app/signed.js `verify`; secret/key-card.mjs `readRecord` | test_key_card.mjs "another content, another person, or another signing key is refused"; test_swap.mjs "compared belongs to a card: ..." |
| An unsigned picture in place of a signed one | When it cannot be signed there is no picture | app/swap.js | test_swap.mjs "when it cannot be signed there is no picture, never one unsigned in its place, and the page says so (b85f855a)" |

## 12. What stays open

All public, and listed in section 4: the strength of six words against guessing for ever (#522 removes the words), the length that shows, the end date on the device clock, no proof of who sent a picture with nothing, two halves sent one way, and linkable pictures for one person.

Weaknesses that are not fixed are not in this page; they go where #138 says.
