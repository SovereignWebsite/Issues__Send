# Kind 8: tools that make a key pair, and read a key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · **work/08-make-and-read-a-key/README.md** · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 15:27 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.43.

## The answer in five lines

1. **We were not found,** in none of five searches.
2. **The first result for "RSA key pair generator online" makes the private key on its own server,** and says so in small letters: "Generated on the DevGlan server. Private keys are returned unencrypted." **Ours never leaves your browser.**
3. The best of the others is InBrowser.App: also in the browser, a passphrase from the start, and good short advice. It makes keys for SSH, and we do not.
4. **For reading a key, people find readers of certificates.** Ours does not read those.
5. **First thing to do:** put the sentence that sets us apart at the top: "Made in your browser. The private key never leaves it."

![First screens on a phone: our two, then DevGlan, W3Schools, InBrowser.App and 8gwifi](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| RSA key pair generator online | DevGlan, Mobilefish, W3Schools, and many small ones | no |
| SSH key generator online browser | Add-ons, and small tools such as InBrowser.App | no |
| generate public and private key pair in browser without sending to server | **Mostly guides for programmers.** W3Schools is the one tool of a known name | no |
| PEM public key decoder online | Readers of certificates | no |
| what is in this key file check public key fingerprint online | Wikipedia, Amazon and standards. **No tool at all** | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google refused our program earlier the same day, and we did not try again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Tool | Where the key is made | Kinds | A passphrase on the private key | Advertisements |
|---|---|---|---|---|
| **Ours** | **your browser** | RSA 4,096, ECDSA P-256 | yes, as a backup | **no** |
| [DevGlan](https://www.devglan.com/online-tools/rsa-key-generator) | **"on the DevGlan server"** | RSA, from 512 bits | no | yes |
| [W3Schools](https://www.w3schools.com/tools/tool_keypair_generator.php) | "Runs entirely in your browser" | RSA and elliptic curves | not seen | yes |
| [InBrowser.App](https://inbrowser.app/tools/ssh-key-generator/) | "in this browser" | Ed25519, RSA, ECDSA and a post-quantum one, for SSH | **yes, on by default** | none seen |

| Reader | What it reads | If you paste a private key |
|---|---|---|
| **Ours** | PEM, DER, OpenSSH, JWK, a picture from Send | **"we take it out of the box at once and keep nothing of it"** |
| [8gwifi](https://8gwifi.org/PemParserFunctions.jsp) | certificates, requests, public and private keys | It takes it, also with its password. "never stored on our servers" |

"Not seen" means that we did not see it on the page we read, not that it is not there. All facts with address and date: [services.json](services.json). InventiveHQ and ipvoid refused our program, and we did not try again.

## Three lists

**They do better**

- Keys for SSH, and the newer kinds (InBrowser.App)
- The passphrase is on from the start (InBrowser.App)
- Certificates (8gwifi and others)
- Examples to try with one press (8gwifi)

**We do better**

- The key is made here, and nothing lies over the page
- "What is it for?" comes first, and not "which algorithm"
- We protect somebody who pastes a private key by mistake
- Compare two keys, also in two different forms

**Nobody does, as far as we saw**

- Answer "what is this key, and is it the same as that one?" on one page. **People ask it, and find only articles**

## Words

| Tool | First words | Main button |
|---|---|---|
| **Ours** | "Make a key pair", "Read a key" | Make my key pair |
| DevGlan | "RSA Key Pair Generator (Public & Private Keys)" | Generate key pair |
| W3Schools | "Key Pair Generator" | Generate Key Pair |
| InBrowser.App | "SSH Key Generator" | Generate key pair |
| 8gwifi | "PEM Parser & Certificate Decoder" | Parse & Decode PEM |

People type "RSA", "SSH", "PEM" and "generator". None of these words is in our titles. The description that a search shows has "RSA" and "PEM" already, and not "generator". The plain words are right for the page.

## Design

- **Ours are the only first screens on a phone, next to InBrowser.App, with nothing to push away.** DevGlan and 8gwifi show a large advertisement first
- W3Schools makes a pair by itself as soon as the page opens. It is quick, and nobody asked for a private key

## Lessons

1. **Say first what sets us apart. Do:** under both titles: "Made in your browser. The private key never leaves it." Today it stands at the end of "How it is made"
2. **Use their words where the search looks. Do:** begin the description with "RSA key pair generator, in your browser", and name DER and "fingerprint checker" in the one of "Read a key"
3. **SSH: say no at the top, not at the end. Do:** one line at "What is it for?": "For SSH? Use ssh-keygen on your computer. It is there already." We would not build it: the key belongs on the computer that uses it
4. **Read the key in a certificate. Do:** take the public key out of a PEM certificate, and show it as any other. Most people who look for this have a certificate in their hand
5. **Let people try it. Do:** a button "Try it with our key" on "Read a key", with a public key of a test agent

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, nothing installed, nothing typed there, no key made there by us, no cookie accepted
- Whether the others send a key anywhere, we did not measure. For DevGlan it is their own sentence
- **In the pictures,** people in advertisements, a name, and the private key that W3Schools made by itself are covered
