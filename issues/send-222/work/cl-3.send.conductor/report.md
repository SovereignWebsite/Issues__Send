# Security and privacy claims on send.sgit.ai, checked against the code (#222)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../cg-1.send.design/access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../cg-1.send.design/feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../cg-1.send.design/file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../cg-1.send.design/learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../cg-1.send.design/original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../cg-1.send.design/price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../cg-1.send.design/qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../cg-1.send.design/sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/report.md**
<!-- /nav -->

- **Live version:** `{"version": "v0.2.44", "date": "2026-12-28"}` from https://send.sgit.ai/version.json, 29 Dec 2026.
- **Code read:** SGit-AI__Website__Send, branch `send-244-join` at b863947 (v0.2.44).
- **Pages**: /learn/security/, /about/privacy/, the home page, and the security rows of /about/reality/.
- **Method:** reading only. Tests named, not run. Only the pages were loaded from the live site.
- **Verdicts:** TRUE (the code or a test shows it), NOT EXACT (better words proposed, never stronger than the code), NOT CHECKABLE (server, Google or a process; what would check it is said).

Paths are in that repository: `app/`, `obs/`, `secret/`, `tools-js/` are under website/assets/; `api/` is website/static/api/v0.1.3/send/; test_*.mjs files are in tests/, and `tools/` is at the top. A test is named by its file and the start of its title.

## 1. /learn/security/

| Claim (exact words) | Verdict | Evidence, or better words |
|---|---|---|
| "With a passphrase they need the words too, and for one ..." | TRUE | app/lock.js lockKey(), openerOf(); api/send-secret.js; test_lock.mjs; test_secret.mjs "with the passphrase off, it ..." |
| The photo paragraphs: hidden data off by default in every way a file goes, "not one dot changes", "Send it as it is", photo.jpg offered not forced, HEIC only what it knows, a given zip not opened, documents not cleaned | TRUE | secret/photo-heic.mjs; test_photo.mjs, tests "by default: the line says ...", "'Send it as it is': one press ...", "a name that holds the date", "a zip that was given is said ..." |
| Server "can see: The ciphertext, and its size (the plaintext ..." | TRUE (client side) | api/send-crypto.js OVERHEAD = IV_BYTES 12 + TAG_BYTES 16. The plaintext here is the envelope (name and file), so it is the file plus the envelope plus 28 bytes |
| "The file name: it is inside the ciphertext" | TRUE | api/send-envelope.js header ("never reaches the server"); app/send.js sendTransfer() sends only locked.payload |
| "The decryption key: it is in the link's fragment" | TRUE | api/send-link.js; send.js builds transferLink with the key after # |
| "What the sender put into content_type_hint" | NOT EXACT | This site never sets it: send.js sendTransfer() calls api.create() without contentTypeHint, so api/send-transfers.js sends its default "application/octet-stream". Better: "A file type field, which this site always sets to application/octet-stream, so it says nothing about the file" |
| "When it was uploaded, and how many times it was ..." / "A hash of the sender's IP, salted daily" / "Your access key, hashed" / "it stores a hash of the write key and compares" | NOT CHECKABLE | Server side. Would check: the server code of the pinned SG/Send release and its storage, or a statement from its owners. Client side, send.js sends only the SHA-256 of the delete secret (deleteAuthHash) |
| "it never holds a raw key. A full compromise of it yields ciphertext and hashes" | NOT EXACT | The access key reaches the server raw in a header on every upload (api/send-transfers.js TOKEN_HEADER 'x-sgraph-access-token'), so the server does hold it for the request. Better: "it never stores a raw key: it keeps hashes, and compares the access key that each upload sends with its hash." What is stored needs the server code to check |
| "This site is static files on GitHub Pages: it has no ..." | NOT CHECKABLE | Hosting fact. Would check: the repository's Pages settings and DNS for send.sgit.ai |
| "This site serves a copy of it, byte for byte, at ..." | TRUE | tools/sitekit.py policy() writes the import map with the sha256 of each module from tools/api-manifest.json; test_policy.mjs "a changed file of the API is ..." |
| "The pages that hold keys also have a strict policy: ..." | TRUE | tools/sitekit.py policy(); policy.js narrows connect-src to the chosen server; test_policy.mjs "each page talks only to the ...". On /keys/ the list also holds every server in the keyring, to stop transfers there (policy.js data-keyring) |
| "Keys has a button that removes all of it" | NOT EXACT | app/device.js looks again and says what is left; test_device.mjs "when the browser does not let go of something, the ...". Better: "Keys has a button that removes all of it from this browser, and tells you if anything could not be removed" |
| "Share a secret stores nothing at all" | TRUE | /secret/share/ is a strict page with no connect-src (www/secret/share/index.html); test_badges.mjs "the pages that say they keep ..."; test_obs.mjs |
| "We: Nothing: no file, no name, no key, no sign-in. ..." | TRUE | app/google.js calls Google's addresses directly; test_google.mjs "the whole way" against a pretend Google |
| "Send, in your browser: One permission, to files that ..." | TRUE | google.js SCOPE = drive.file; google-return.js forgets any wider answer; test_google.mjs "sign-in that goes wrong: more ..." |
| "Google treats Send and some other sites of ours as one ..." (and the list of six sites) | NOT CHECKABLE | Lives in the Google Cloud project of the client ID. Would check: that project's list of origins |
| "It asks Google for your name, email address and photo, ..." | TRUE | google.js asks Drive /about?fields=user(displayName,emailAddress,photoLink) and keeps it in memory; test_signin.mjs "what is kept holds nothing ..." |
| "The sign-in is kept in this browser, encrypted with a ..." | TRUE | app/google-keep.mjs (RSA-OAEP key made with extractable false, HOUR); test_signin.mjs "what is kept holds nothing ..." |
| "The pages that keep secrets (Secret, Keys, Contacts, ..." | TRUE | test_signin.mjs "no closed page, and none with ..." |
| "at Google it ends by itself within the hour" | NOT CHECKABLE | Google's token lifetime (expires_in). Would check: Google's documentation for this sign-in flow |
| "Google brings it back in an address of a small page of ..." | TRUE | app/google-return.js: history.replaceState is its second statement, before any use |
| "Take it back stops the sharing first, and then puts ..." | TRUE | google.js undo(): DELETE of each 'anyone' permission, then PATCH trashed; test_google.mjs "take it back: the link stops, ..." |
| Access key: "It goes in a request header to the server you chose ..." | TRUE for the page; server logs NOT CHECKABLE | api/send-transfers.js TOKEN_HEADER; app/access-take.js header. Server logs need the server code |
| "A page takes a key from a picture only for the server ..." | TRUE | access-take.js; test_access.mjs "another server: refused, both ..." |
| "The decryption key goes in the link after # or by a ..." | TRUE | send-link.js; hand-over.js; test_obs.mjs "a note never holds anything ..." |
| "Each guess costs 600,000 PBKDF2 rounds. Six of our ..." | TRUE | api/send-secret.js ITERATIONS = 600000 (also for a file's key, through lock.js and send.secret.sealKey); api/send-words.js has 320 words, and 320^6 = 1.07 x 10^15 |
| "Outside a persona: in a form that no page can copy ..." | TRUE | secret/keyring.mjs WORDS = 8, ITERATIONS 600_000; test_backup_restore.mjs "its signing key cannot be ..." |
| "The key is RSA-OAEP with 4,096 bits" | TRUE | api/send-crypto.js RSA_BITS = 4096; secret/key-card.mjs refuses any other size |
| "The end date of a secret is checked with the clock of ..." | TRUE | test_secret.mjs "the end date is respected, ..." |
| "Your contacts are in this browser only No name and no ..." | TRUE | /contacts/ is a closed page with no connect-src (tools/sitekit.py QUIET); test_obs.mjs "the closed pages keep their ..." |
| "a secret or a file that you send that person is signed ..." | TRUE | swap.js P256; app/signed.js; test_swap.mjs "two keys of mine: with none ..." |
| "The three test agents are the one place where we ..." | TRUE | website/data/agents.json; tools/check.py refuses other private keys |
| "two words from a list of 320 and four digits: ..." | TRUE | api/send-friendly.js and send-words.js; 320 x 320 x 10,000 |
| "the Send page makes no new ones since 23 December ..." | TRUE | no caller passes friendlyToken: lock.js defaults it to null and send.js sendTransfer() does not set it; open.js still reads kind 'friendly' |
| "A link has a random 256-bit key" | TRUE | api/send-crypto.js generateKey(), KEY_BITS 256 |
| "The keyring on Keys is plaintext in your browser's ..." | TRUE | app/send.js keyring comment and entry; the "Keys encrypted at rest" row on /about/reality/ is |
| "From 22 to 25 December 2026 it read the changes of ..." | NOT CHECKABLE | Would check: the security agent's published report and its list of rounds |
| "Other agents review it too, with more than one AI ..." | NOT CHECKABLE | Would check: issue 173 and the reviews it links |
| "In use already. SG/Send has been in production for a ..." | NOT CHECKABLE | Would check: SG/Send's own release history |
| "On 23 December 2026 files went from this site through ..." | NOT CHECKABLE | Would check: issue 277 |
| "The tests at each release run against a copy of that ..." | TRUE | test_app.mjs header ("starts the SG/Send API in ...") |
| "No encryption of our own making. It is the browser's ..." | TRUE | every primitive in api/send-crypto.js and the vendored sg-vault crypto is crypto.subtle; no other crypto library in website/ |

## 2. /about/privacy/

| Claim (exact words) | Verdict | Evidence, or better words |
|---|---|---|
| "without cookies" | TRUE | no code sets a cookie; app/device.js only reads and deletes them |
| "It never counts what you send: not a file, its name, a ..." | TRUE | obs/count.js (a step name and one size band); test_obs.mjs "the four steps carry a band ..." |
| "On the pages where you handle keys, secrets or ..." | TRUE | only home.js, open.js, send.js, send-google.js and picture-file-look.js call count(); config.js counts nothing inside a frame; test_obs.mjs "a page inside a frame counts ..." |
| "The pages that can reach no server (the secret pages, Contacts, the ..." | NOT EXACT (the number) | tools/sitekit.py QUIET lists seven use cases: ask-for-a-secret, between-agents, brief-a-board, for-one-person, send-a-password, wifi-for-a-guest, write-to-each-other. The frame part is true: obs/frame.js sandbox "allow-scripts" without allow-same-origin; test_obs.mjs "a closed page keeps connect-src shut, and a sealed ...". Better: "seven use cases" |
| "it is not made when you paused the counting, or when ..." | TRUE | frame.js; test_obs.mjs |
| The list of what a note says (page, address, the site you came from by name only, campaign tag, phone, tablet or desktop, seconds, scroll, robot) | TRUE | obs/sg-obs.js common() and readNote(); test_obs.mjs "a page view sends one note, ..." (a field outside the list fails) |
| "which country, as two letters. Your browser works it ..." | TRUE | sg-obs.js time zone table and Intl; test_obs.mjs "the country is two letters ..."; never the zone itself |
| "The pages in that sealed frame do not say it" | TRUE | obs/count-config.js country false; test_obs.mjs "no country from a closed page" |
| "keeps it in this browser for up to 30 days. Then it ..." | TRUE | config.js visitor_days 30; sg-obs.js visitor(); test_obs.mjs "one number for this browser ..." |
| "It is not used on the secret pages, Contacts, the tools and six use ..." | NOT EXACT (the number) | count-config.js visitor false; test_obs.mjs "a closed page makes no number, and its frame sends none". Better: "seven use cases" |
| "when you finish on a secret page, the next page counts ..." | TRUE | obs/secret-done.js; tools/sitekit.py counted() for /secret/done/; test_obs.mjs "/secret/done/ counts a made ..." |
| "It is deleted when you pause the counting below, and ..." | TRUE | sg-obs.js; test_obs.mjs "Pause deletes the number that ..." |
| "A file was sent, with its size in one of five bands ..." | TRUE | count.js sizeBand(); send.js and send-google.js send the same step and band |
| "Something was opened on the open page: a file, or a ..." | TRUE | open.js tally('share.opened', 'file' or 'vault') |
| "One of our pictures was read, or a picture could not ..." | TRUE | home.js, open.js, send.js, picture-file-look.js; test_obs.mjs "a picture given on /open/ ..." |
| "The next step was pressed on the open page Only that ..." | TRUE | open.js tally('next.pressed') |
| "No name, email, account or internet address" | TRUE | config.js identity "off"; test_obs.mjs |
| "Each note is sealed in your browser to our key before ..." | TRUE | sg-obs.js seal(): a fresh AES-256-GCM key, wrapped with RSA-OAEP to the key in config.js |
| "dropped into a write-only box in an encrypted vault at" | TRUE for the address; "write-only" NOT CHECKABLE | config.js endpoint and /api/vault/append/write/ug9ljyzp; test_obs.mjs "a frame of /count/ made ...". Write-only needs the server code |
| "Nobody but us can open it" / "read by Dinis Cruz and the agents he names" / "Only the few who look after the counts can open it" | NOT CHECKABLE | Depends on who holds the private key of fingerprint sha256:05537fb50aa15f4d. Would check: the observability repository's key record |
| "The notes hold no internet address; the server that ..." | TRUE | no address in common(); fetch with credentials 'omit' and no referrer |
| "we keep the notes and the daily totals for as long as ..." | NOT CHECKABLE | config.js retain "forever" and retain_kept_from 2026-12-29 agree with it; the removal is an operation. Would check: the job or record that removes them |
| "Your sign-in is kept in this browser, encrypted, for ..." | TRUE | google-keep.mjs; test_signin.mjs "Remove everything takes it, ..." |
| "It has a name that Send makes up, and not the name of ..." | TRUE | test_google.mjs whole way (the name is inside the envelope) |
| "press What this page sent (it lists them for that page ..." | TRUE | sg-obs.js record() keeps a list in memory, 100 at most; api.sent() |

## 3. Home page: the questions and the blocks about safety

| Claim (exact words) | Verdict | Evidence, or better words |
|---|---|---|
| "Encrypted in your browser, before it leaves your ..." | TRUE | send.js lockFile before create and upload; test_app.mjs |
| "We get nothing and keep nothing. The chat or e-mail service that ..." (A password, inside a picture) | NOT EXACT | True with the six words, which /secret/share/ has on at the start (www/secret/share/index.html, #lock checked). With them switched off the key is in the picture, as /learn/security/ already says. Better: "... keeps it encrypted, and cannot read it without the six words. If you switch the words off, whoever has the picture can open it, the chat service too." |
| "Swap keys once, and from then on only that person can open what you ..." | NOT EXACT | Only what you send for that person; the default on /send/ is "Whoever has the picture" (website/parts/send.html). Better: "Swap keys once, and from then on you can send things that only that person can open." |
| "It is encrypted on your device before it leaves. We ..." | TRUE | send-link.js fragment; hand-over.js; picture-file.js |
| "A file on our server or in your own Google Drive: yes. ..." | TRUE | keys.js and sent.js delete with the delete secret; google.js undo(); test_sent.mjs "stop it for everybody: the ..." |
| "What our server gets" (the block of hex) | TRUE as an illustration | fixed bytes in website/pages/index.html and designs/drawn.js LETTER. "For example" would make that plain |
| "The size, the time, and how often it was fetched" / "A scrambled form of your internet address" | NOT CHECKABLE | Server side, as above |
| "The kind of file, if you choose to say it" | NOT EXACT | This site gives no such choice and always sends application/octet-stream (send.js; send-transfers.js default). Better: "A file type field, always the same, so it says nothing" |
| "No cookies, no advertising" | TRUE | no cookie is set; no script from another site (tools/sitekit.py policy) |
| "This site is on GitHub, which sees your internet ..." | NOT CHECKABLE | Hosting fact |
| "Can you read what I send? No. The key is in the ..." | TRUE | hand-over.js; test_file.mjs; test_lock.mjs |
| "Up to 20 MB inside a picture Up to 100 MB through your ..." | TRUE | secret/file-picture.mjs LIMITS.file; google.js MAX_BYTES; ui.js ETOOLARGE "under 4 MB" |
| "The code has been through several security reviews by ..." | NOT CHECKABLE | Would check: issue 173 and the security agent's report |
| "No, because we never had the key. If you sent the file, look under ..." | NOT EXACT | Keys makes the picture again only for a file for whoever has the picture; for six words or one person it cannot (app/keys-picture.js, and the /about/reality/ row says so). Better: "If you sent it for whoever has the picture, Keys in the same browser can make the picture again." |

## 4. /about/reality/ (security and privacy rows only)

| Claim (exact words, shortened with ...) | Verdict | Evidence, or better words |
|---|---|---|
| "Send one file as a transfer: envelope, encrypt here, ..." | TRUE | send.js; test_app.mjs |
| "A file of up to 20 MB inside a picture, with no ..." | TRUE | file-picture.mjs LIMITS; test_file_picture_page.mjs |
| "a link with only the address and a picture with the ..." | TRUE | hand-over.js; test_file.mjs |
| "A file for whoever has the picture and knows a ..." | TRUE | lock.js lockKey(); test_lock.mjs |
| "A file for one person: its key is encrypted to their public key and ..." | NOT EXACT | Their private key opens it, and that key can also come back from their backup (keyring.mjs; test_backup_restore.mjs). Better: "only their private key opens it" |
| "A secret on /send/ We get nothing and keep nothing; ..." | TRUE | send.js makeSecret() makes no request |
| "An access key as a picture always encrypted take a key ..." | TRUE | access-take.js refuses an open one; test_access.mjs |
| "An end date for a secret, which our page checks with ..." | TRUE | test_secret.mjs, the moved-clock test |
| "Who sent it: When this browser cannot tell which of ..." | TRUE | signed.js; test_swap.mjs |
| "Expiry (1, 7, 30 days, never) and download caps ..." | TRUE | send.js; keys.js; test_sent.mjs |
| "Send one file of up to 100 MB through your own Google ..." | TRUE | google.js; test_google.mjs |
| "Open such a picture nothing is sent and nothing is ..." | TRUE | test_badges.mjs "the pages that say they keep ..."; test_obs.mjs |
| "Contacts: in this browser only A private key is refused" | TRUE | test_contacts.mjs "a private key is refused, as ..." |
| "This device: one button on /keys/ that removes ..." | TRUE | device.js; test_device.mjs |
| "The tools work with the internet switched off; they store nothing, ..." | NOT EXACT | The page itself has no connect-src, but its sealed counting frame sends a note when it is opened and one when it is left, unless counting is paused (frame.js; tools/sitekit.py closed()). Better: "... they store nothing, and the page makes no request after it loads; a sealed counting frame sends two notes, that the page was opened and left" |
| "A strict content policy on the four pages under /use-cases/ that have ..." | NOT EXACT (out of date, and says less than is true) | www/use-cases/ has a policy on at least ten pages, the seven closed ones among them. Better: "the pages under /use-cases/ that have the product on them" |
| "For developers: one browser can load the API from ..." | TRUE | policy.js accept(); test_policy.mjs "an address that is not ours ..." |
| "Three made-up agents with their private keys published ..." | TRUE | website/data/agents.json; tools/check.py |
| "Make a password: every password that fits equally ..." | TRUE | tools-js/chance.mjs; test_tools.mjs |

## Counts

100 rows: TRUE 73, NOT EXACT 12, NOT CHECKABLE 13, and 2 true for the page but not checkable on the server (the access key in logs; "write-only").

## Most important not-exact claims, for January

1. Home, password in a picture: "cannot read it" needs "without the six words".
2. Home, "For one person only": "you can send things that only that person can open".
3. Home and /learn/security/, file type: always application/octet-stream; no choice exists.
4. /learn/security/: "never stores a raw key", not "never holds".
5. /about/reality/, tools: the counting frame sends two notes.
6. /about/privacy/: "seven use cases", not six (twice).
7. Home, lost picture: Keys remakes it only for "whoever has the picture".
8. /learn/security/: "removes all of it" plus "and tells you if anything is left".
