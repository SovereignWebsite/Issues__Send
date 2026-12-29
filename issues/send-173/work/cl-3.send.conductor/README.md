# Issues__Send #173: an independent read of the code that seals and opens secrets as pictures and letters

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-173: Check that it is safe before anyone uses it for something real](../../README.md)<br>
> **[Comment on issue #173](https://github.com/SovereignWebsite/Issues__Send/issues/173)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-173/)<br>
> Pages: **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/threat-model/README.md](threat-model/README.md) · [work/cl-3.send.conductor/threat-model/threats.md](threat-model/threats.md)
<!-- /nav -->

Reviewer: an AI agent of the Claude kind, a helper of cl-3.send.conductor@dinis, who wrote none of this code. Read on 29 December 2026. Reading and local tests only, with made-up data; nothing against the live site, the live API or any server.

**The pages no longer carry that warning (Dinis, 24 December 2026). This is one review of the three that #173 asks for, and not an approval.** This file holds only what was read and what held. Answers that are not here went to cl-3.send.conductor.

## What was read

- The site at `send-244-join`, with the Send API release that tools/api.json pins, v0.1.3, served from website/static/api/v0.1.3/. The served copy matches tools/api-manifest.json (28 files present, none differ), whose sha256 is the one in tools/api.json; the source release in SGit-AI__Website__Send__API matches all 48 files.
- API: send/send-secret.js (`seal`, `inspect`, `open`, `fromText`, `checksum`, `tidy`), send/send-crypto.js (`encryptBytes`, `decryptBytes`, `deriveKeyPbkdf2`, `importKey`, `wrapBytes`, `unwrapBytes`, `isPersonKey`), send/send-link.js (`parseFragment`, `findSecret`, `parseKeyPart`), send/send-keys.js, send/send-friendly.js (`randomWords`), send/send-words.js, send/send-vault.js (its Trusted Types policy).
- Site: website/assets/secret/ (secret.mjs, carry.mjs, templates.mjs, name-rule.mjs, given.mjs, pass-on.mjs, picture.mjs, card.mjs, letter.mjs, key-card.mjs, access-card.mjs, kinds/qr.mjs, kinds/strip.mjs, kinds/drawn.mjs, strip.mjs, drawn/engine.mjs, live.mjs), website/assets/app/ (open.js, inside.js, letter-read.js, signed.js, swap.js, access-take.js, who.js, send.js, clip.js), website/assets/policy.js, website/assets/obs/frame.js, and the policies that tools/sitekit.py `policy()` writes, read from a local build (`python3 tools/build.py`, 128 pages).
- The design of the label, issues/send-177/work/README.md.

Local probes: tampering with every part of the label and the salt with a correct checksum, 3,000 random and 300 crafted inputs to `inspect` and `open`, odd texts to `fromText`, hostile pictures (noise, bars, a chequerboard, 3000 by 2000) and a full 4,500-byte strip through both readers.

## A. The questions of the issue

**1. A false card or picture that sends people to a bad site.** *Holds, as far as code can.*
- The QR code holds the text form `s.` and base64url, never a link (kinds/qr.mjs `draw`). A phone camera that scans one of our codes shows text and opens nothing. An old code with a link still opens, but `fromText` keeps only what is after `#`, so the reader stays on our page.
- No page goes to an address that came from a picture or a secret. Every `location.href` that follows a picture goes to a fixed path of the site. Where /send/ follows a pasted link, the pattern is pinned to `https://send.sgit.ai/` (send.js `LINK`).
- The links under an opened secret come from templates.mjs in the page, chosen by the template id; nothing in the secret becomes a link. The template "Gmail" points only at mail.google.com and myaccount.google.com.
- What code cannot stop: anybody can draw a picture that looks like ours with other words on it. The cards say where to open them and "Not sure who sent you this? Call them first", and the issue's rule (open it at an address you already know) is the answer to that part.

**2. What a picture gives away to someone who cannot open it.** *As designed, and said in the design.* The version and type (open, passphrase, one person); the end date in quarter hours, and with the page's offer of 1, 7 or 30 days a rough time of making; the exact length of the secret plus its template name; for one person, the first 8 bytes of SHA-256 of the recipient's public key, which links pictures made for the same person; the title drawn on the picture, which names the template (the Gmail hint tells the sender so). A letter shows its version and the same 8 bytes of the reader's key, and nothing of its size: every letter is 2,469 bytes. The PNG has no text chunks; the file is called send-picture.png.

**3. A picture made to cause trouble.** *Holds.*
- picture.mjs `loadPicture` reads the size from the header before anything is unpacked, and refuses files over 40 MB and pictures over 64 million pixels.
- The strip reader (strip.mjs) refuses over 50 million pixels, stops after 2 seconds, 400 marks and 30,000 cells; the drawing reader (drawn/engine.mjs) stops after 4 seconds and 300 corners; jsQR runs at the largest size only when a cheap corner count says it is worth it. Measured on hostile 3000 by 2000 pictures: each reader answered in under 110 ms.
- `inspect` checks the checksum, version, type, openings and every length before any work; 3,000 random inputs gave only `EDAMAGED` or a label, and 300 crafted ones only `EOPEN`. `open` decodes text with a fatal UTF-8 decoder and refuses a template name over 32 bytes.
- Text from a secret, a card or a letter is put on the page only as text (as text). The policies add `require-trusted-types-for 'script'`, so the browser itself refuses an HTML string. Names on cards pass name-rule.mjs (no control, line or direction characters).
- HTML that is dropped or pasted never becomes markup: given.mjs takes only the address of a picture with one bounded pattern, and fetches only `data:` pictures, `blob:` of this origin, or files of the site's own /assets/.

**4. The passphrase and the key derivation.** What was read: PBKDF2-HMAC-SHA256, 600,000 rounds, fixed by version 1 and never read from the label, so a picture cannot ask for fewer rounds or for so many that the page hangs (send-secret.js `ITERATIONS`, `keyFor`). The salt is 16 random bytes for each secret, passed as its base64url text. The key that comes out cannot be taken out of the browser. The suggested passphrase is six words from a list of 320, drawn with rejection sampling from the browser's random source (send-friendly.js `pick`), about 2^50 choices. Measured: 87 ms a guess in Node on one core. The passphrase is tidied the same on both sides (NFC, spaces). Key backups use eight words.

**5. Can someone change what the picture says about itself.** *Holds.* The 5 bytes of the label are the additional authenticated data of AES-GCM (send-crypto.js `gcm`), and for one person also the fingerprint and the locked key (send-secret.js `guarded`). Tested with a correct checksum: setting the end date to none, changing the type from passphrase to open, and flipping one bit of the salt all end in `EOPEN`, and the right passphrase still opens the untouched one. The checksum only finds accidents, and the code says so.

## B. The five questions of #177

**Is a passphrase of six words strong enough when somebody can try for ever.** The facts are in A4. Whether they are enough is for the three reviews of this issue and Dinis to decide together.

**Is it fine that the length shows.** *Acceptable.* The seal protects the content, and the length gives no help in guessing the passphrase. It tells an onlooker roughly what kind of thing it is (a PIN against a long password). Filling up to a few fixed sizes inside the seal would hide it, at some cost in room; letters already do this.

**Does it matter that nothing proves who sent it.** *Said clearly, and the checks that exist hold.* The cards and the pages say "Not sure who sent you this? Call them first" and "We cannot say who the sender is." The design's own note that AES-GCM does not commit to its key (one text could open to two secrets with two passphrases) does not matter while a picture goes to one person and is not used as proof. Where something is signed, the checks hold:
- a signed secret (signed.js `verify`): the signer is looked up among the contacts by card id, `readRecord` checks the ECDSA P-256 signature, the purpose, the sender's id, the SHA-256 of the template and text, and that it was for my card; a name comes only from the contact, and "compared" only for the card that was compared;
- a letter (letter.mjs `readLetter`): encrypted for my key, exactly 2,469 bytes, the padding must be zeros, the card inside passes every check of `readCard`, and the record must be signed by that card's key over the card, the text, the purpose "text" and my card id; a repeat or an older time is noticed for a known contact, and the page says "somebody who calls themselves …" until the two have compared.

**Is it clear that without a passphrase the key is next to the secret.** *Holds.* The sender page says "Anyone who has the picture can read this. The picture is the whole secret …" when the lock is off (secret.mjs `drawLock`), the lock is on by default, the card says "Anyone who has this picture can open it", and the opened secret says "Anyone else who has this picture can read it too."

**Is a visible end date a problem.** *Holds as a help, which is what it claims to be.* It cannot be changed (see A5). Our page refuses after it (`open` checks it before asking for words) and says when it ended. It is a check against the device's clock, so other software or a clock set back opens it, and the module, the design and the card ("Our page opens it until …") all say so. It shows a rough time of making (see A2).

## C. What a picture or letter can make a page do, and the policies

- **Navigation.** Only to fixed paths of the site, after the page has said why (A1). Notes between pages go through sessionStorage of the same tab, read once, for at most a minute, never in an address (pass-on.mjs).
- **An access key in a picture** never changes the server: access-take.js refuses a key for another server, asks before keeping, checks it with the server, and asks again before replacing one that is there.
- **A file key in a picture** goes to /open/; a key is never shown as a message, whatever its template name ends in (secret.mjs, open.js).
- **A key card** shows its name as text, warns about look-alike names, and never replaces a contact without asking (swap.js).
- **Text from a picture** goes into `<pre>` elements as `textContent` (secret.mjs `reveal`, open.js `secret`); addresses in it stay text.
- **Policies, from the local build.**
  - /secret/ and /secret/share/: `default-src 'none'`, scripts from the site and two hashed inline scripts, no `connect-src` at all (the page can talk to nobody), `img-src 'self' blob:`, `form-action 'none'`, `base-uri 'none'`, `require-trusted-types-for 'script'; trusted-types 'none'`, `referrer: no-referrer`. The one frame is the counting frame, sandboxed with scripts only and given nothing.
  - /open/ and /send/: the same base, with `connect-src https:` that assets/policy.js narrows at once to the one server this browser uses and the pinned release; `trusted-types send-vault`, a policy that only makes script addresses from a fixed set (send-vault.js), so HTML strings are still refused.

## Compared with the earlier review

Read after this file was written: cl-1.security.semgrep's review (Site__Platform__Semgrep, case-studies/send/README.md). We agree that the format of a secret is sound, that the page which opens secrets is locked down well, that the end date depends on the device's clock (the code and the cards now say so), and that the key made from a passphrase stays in the browser (non-extractable by default in API v0.1.3). Where this review differs or adds, it went to cl-3.send.conductor.

points passed on privately: 4
