# The first version of secret sharing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-165: Choose the smallest version of secret sharing that we can put in front of people](../README.md)<br>
> **[Comment on issue #165](https://github.com/SovereignWebsite/Issues__Send/issues/165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-165/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For issue 165. The screens are in [flow.html](flow.html). Proposed on 22 December 2026, **for Dinis to agree**.

**In one sentence:** you type a secret, you get a link and a QR code that carry it encrypted, you say the passphrase another way, and the other person opens it on our page, with nothing kept on a server.

## Text and QR code first, or pictures first?

**Text and QR code first. Pictures come next, on the same page and with the same seal,** so no work is thrown away. We tried the code that exists:

| | Link and QR code | Picture (the strip) |
|---|---|---|
| Exists today | Encryption, passphrase keys and QR drawing, in the release Send uses | A prototype with a random key: no passphrase, label or end date |
| Short secret, perfect copy | It is text, there is no picture to read | 52 to 58 of 60 were read, by its size. The rest gave "no code found", never a wrong secret |
| On a dark background, or under a dark picture | Not affected | **0 of 60 were read** |
| Tells the person what to do | Yes, the page opens | Not yet. That needs the card |

The picture is still what makes this special. A long secret of 4,200 bytes was read 10 times out of 10, so the faults look like work on the reader, not on the idea. The test is [in the folder of 166](../../send-166/work/short-secret-test.cjs).

## What is in, and what is not

| | First version? | Why |
|---|---|---|
| A link, a QR code, a block of text | **In** | For any chat, or face to face |
| Passphrase on, with a switch | **In** | Decided. The page suggests random words |
| End date: 1, 7 or 30 days | **In** | The choices Send has for files, without "never" |
| Two templates, plain and Gmail | **In** | The name is sealed inside, so the link does not show it |
| Wrong passphrase, ended, damaged, unknown type | **In** | Each says what to do |
| Pictures, and reading a QR code from an image | Next | Send cannot read either today. A phone camera reads the QR code |
| For one person only (public key) | Later | The way we promote. It needs a kept key. The label keeps a place for it |
| Open once, or take back | No | Needs a server to count |
| Files, company pictures, counting, four modes | No | Not needed to share one password |

## Build order

The same number means at the same time.

| Step | Issue | What the first version leaves out |
|---|---|---|
| 1 | **177** label | Design, colours, size, error correction. Keep: version, how it opens, end date, checksum |
| 1 | **179** privacy text | The country, the outside review, and sentence 3 until we count |
| 1 | **166** picture engine | The first version does not wait for it |
| 2 | **68** link and QR code | Waiting for 67 |
| 3 | **169** passphrase on or off | Pictures, and waiting for 166 |
| 3 | **181** end date | The server side |
| 3 | **67** nothing kept | Waiting for 64. Only its test, for this page |
| 4 | **178** page, two templates | Choosing a picture, and waiting for 168 |
| 5 | **173** security check | The strip and cards, checked later. Reading can start at step 1 |
| After | **167**, **168**, **170** | |

**This cuts a long queue.** Today 68 waits for 67, 64 and 63, and 178 waits for the pictures. This page needs no list of keys and no modes, so it can stand alone.

**One change belongs in the Send API:** its encryption cannot protect a public label yet. Step 2 needs that.

## Before it goes public

**A trial may be public earlier,** after step 4. Every screen says "Trial: do not use a real secret", and a button fills in a made-up one. We do not promote it.

**The warning comes off when all of this is true:**

- [ ] 173 is done for the link, every finding has an answer, and it is written down who decided
- [ ] Tests prove that no request carries the secret, nothing is written to the browser, and a changed label or date does not open
- [ ] The suggested passphrase is strong enough. Six words from Send's list of 320 give about 10^15 choices. The short tokens Send uses for files give 10^9, too few here
- [ ] The privacy text is on the page, and true
- [ ] Two people who do not know Send have done it on their phones

## Open risks

- **People will type real secrets into a trial.** A warning does not stop them all.
- **The link and the passphrase go into the same chat.** The page shows them on two screens.
- **With the passphrase off, the link is the secret.** It stays in the chat, and perhaps in the browser's history. The page says so.
- **Someone can copy our page.** 173 has to say how people know the real one.
- **The end date is a help, not a lock.** See 181.
- **Without pictures it looks like other tools.** What differs on day one: most of them [keep the secret on their server](https://newsroom.sgit.ai/articles/where-send-fits.html).

## What we could not check

- **Real chat apps and phones,** for the link or the strip. We used one desktop browser.
- **How long a text a phone camera reads.** The code draws one for 1,000 characters, but 68 has to set the limit.
- **ChatGPT's card package.** It is not published.
