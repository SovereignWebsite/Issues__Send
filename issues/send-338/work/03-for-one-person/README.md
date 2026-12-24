# Kind 3: a file or message for one person, with public keys

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · **work/03-for-one-person/README.md** · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 09:15 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.32.

## The answer in five lines

1. **We were not found.** Five searches, and we were in none of the lists.
2. **Nobody owns this place.** What comes up is help for programmers, old mailing lists and extensions for browsers. There is no known service that a person can use at once.
3. **They are better at finding the key:** at Keybase you type a name, and FlowCrypt finds it by the e-mail address. With us the other person has to send it first.
4. **We are better at the first minute:** nothing to install, no account for either side, and no block of letters. A key is a picture of an open lock.
5. **First thing to do:** a page with the words that people search, "Encrypt a message with somebody's public key, in your browser".

![First screens on a phone: ours, then DevGlan, Keybase, FlowCrypt, SendSafely and age](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| encrypt a message with someone's public key online | The manual of PHP five times, DevGlan, the EFF, and pieces of code | no |
| send an encrypted file only one person can open | Dropbox, SendSafely, Blindsend, blogs | no |
| PGP encrypt online in browser without installing | **Nine of ten are extensions,** which have to be installed, or mails from 2015 | no |
| easy alternative to PGP for sending files public key | A blog about age, code on GitHub, a blog about alternatives | no |
| share my public key so people can send me encrypted messages | Help pages of GNOME, FlowCrypt, universities, the EFF | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google had refused our program a minute before, for kind 4, so we did not ask again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

**Why these five:** DevGlan, FlowCrypt and SendSafely came up. Keybase and age are the ones that people name when they want PGP to be easy. Blindsend came up too, and is gone: see [kind 4](../04-ask-for-a-secret/README.md).

## The table

| Service | Install | Account | How you get their key | How you check it |
|---|---|---|---|---|
| **Ours** | no | no | **They give you a picture** or a text | A short text, read out on a call |
| [DevGlan](https://www.devglan.com/online-tools/pgp-encryption-decryption) | no | no | You paste a PGP block | A fingerprint |
| [Keybase](https://keybase.io/encrypt) | not to lock | the receiver has one | **You type their name** | They link other accounts to it |
| [FlowCrypt](https://flowcrypt.com/docs/consumer-and-small-business/manage-public-keys.html) | yes, for Gmail | your Gmail | **By itself,** from the e-mail address | A fingerprint, on the phone |
| [SendSafely](https://explore.sendsafely.com/howitworks/) | no | the sender has one | No key of the person. The link has half of the key after a # | A code to their e-mail or phone |
| [age](https://github.com/FiloSottile/age) | yes, a command line | no | A line of text | not seen |

| Service | What it takes | Kind of key | Price |
|---|---|---|---|
| **Ours** | 1,500 bytes of text. A file under 4 MB, with an access key | RSA, 4,096 bits | free |
| DevGlan | text. It has another page for files | PGP | free, with advertisements |
| Keybase | text on this page | PGP | not seen |
| FlowCrypt | e-mail | PGP | [free](https://flowcrypt.com/docs/business/pricing.html) for companies with fewer than 100 users |
| SendSafely | files | OpenPGP in the browser | [from $120 a month](https://explore.sendsafely.com/pricing/) |
| age | files of any kind | **post-quantum by default** since v1.4.0 | open source |

"Not seen" means that we did not see it on the pages we read, not that it is not there. **We tried none of the others.** All facts with address and date: [services.json](services.json).

## Three lists

**They do better**

- You need only a name or an e-mail address (Keybase, FlowCrypt)
- Large files (SendSafely, age)
- The key is in a form that other programs know (PGP). Ours opens only with our own code
- age has moved to a new kind of key, made for the time of quantum computers, and warns when somebody uses an older kind. Our pages do not speak about this at all

**We do better**

- Both sides can start at once, with no account and no installation
- A key that a person recognises: an open lock, and not 30 lines of letters
- What comes out is a picture for any chat, and not a block that starts with "BEGIN PGP MESSAGE"
- The page explains the check: read a short text to each other

**Nobody does, as far as we saw**

- Lock a file for one person, in the browser, with no account for either side. **We nearly do:** the sender still needs an access key, unless they use their own Google Drive, which is not live for everybody

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Send a secret that only one person can open" | Lock it and make the picture |
| DevGlan | "PGP Encryption & Decryption Online" | Encrypt Message |
| Keybase | "Recipient", "Message to encrypt" | Encrypt |
| FlowCrypt | "Gmail encryption in 60 seconds" | Get Chrome Extension |
| SendSafely | "Cryptographically verifiable end-to-end encryption" | Request Demo |
| age | "A simple, modern and secure encryption tool" | none, a page on GitHub |

**"In 60 seconds" is the best sentence.** It answers the fear that this is hard. Ours is the only title that says what it is good for.

## Design

- **Keybase shows how little it can be:** two boxes and a button. "Recipient" stands first. With us the secret stands first, and the question "for whom?" comes below it
- DevGlan covered its page on the computer with a window that asks to watch an advertisement. It is a page where people paste a private key
- **Our page explains more than all others,** and a person who only wants to lock something has to scroll past none of it. That is right

## Lessons

1. **Take the place that nobody has. Do:** a page or a heading with the words that people search: "Encrypt a message with somebody's public key, in your browser". Point it at the test agents, so that anyone can try it without a second person
2. **Ask first for whom. Do:** try the open lock before the secret on [the page for one person](https://send.sgit.ai/use-cases/for-one-person/), and look at both on a phone. After #299 step 2 the place for the picture is large enough to stand first
3. **Say how long it takes, if it is true. Do:** measure with five synthetic users how long the first locked message takes, and put the number in the title
4. **Speak about the time of quantum computers. Do:** cl-1.security.semgrep says what our security page should write, because other tools speak about it now, and people will ask
5. **Do not make a list of names and keys.** Keybase and FlowCrypt can find a person because a server knows everybody. We know nobody, and that is worth more. A contact that is kept in the browser is enough

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, no trial, nothing typed there, no cookie accepted
- Keygaen, a page for PGP in the browser, came up too. Its code was put away in July 2024, and we did not reach its page
- **In the pictures,** names and portraits of people are covered
- Nobody outside has reviewed our security yet, and our page says so
