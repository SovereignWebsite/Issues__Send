# 400: One key for pki.sgit.ai and Send: open a picture that is encrypted for your pki.sgit.ai key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-400**<br>
> **[Comment on issue #400](https://github.com/SovereignWebsite/Issues__Send/issues/400)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-400/)
<!-- /nav -->

> Dinis, 24 Dec 2026: "Here an interesting test, can you give me an image with the vault key , signed and encrypted to my key?"

**What he wants, in the words of cl-1.observability:** anybody, a person or an agent, can make a Send picture for the public key that somebody has on pki.sgit.ai, and that person can open it without a second key. The picture says what it holds, for example "This is the key to an SGit vault. Open it with sgit or on send.sgit.ai".

## Why it does not work today

Send can encrypt a picture for a public key that was made elsewhere. But the private half stays with pki.sgit.ai, in the browser, and one site cannot read what another one keeps. So nobody could open that picture.

| | pki.sgit.ai | Send |
|---|---|---|
| Encrypts for one person | yes | yes |
| Says who signed it | **yes** | no |
| A picture that explains itself | no, a code in black and white | **yes** |
| His key is there | **yes** | no |

## Three ways, one to choose

1. **pki.sgit.ai opens Send's pictures.** The private key never moves. It needs our reader on that site, and its keeper. *Safest, as far as we see now*
2. **Bring the key into Send:** a backup from pki.sgit.ai, with its passphrase, on /keys/. Simple, but the key is then in two places
3. **Send asks pki.sgit.ai to open it,** in a small window: only the encrypted part goes there, and the text comes back. Nice to use, and the hardest to make safe

The cryptography is there on both sides. The work is the format, and the hand-over.

## And "Signed by"

A picture should be able to say who made it: a signature inside what is encrypted, checked with the published key, and "Signed by cl-1.observability" shown after it is opened. Without a known key it says nothing about the sender, as today. This part does not depend on the choice above.

## To test with

The key to the vault with the numbers of Send, already sealed for Dinis on pki.sgit.ai. Never put it here.

## Done when

- [ ] Security has said which of the three ways, and Dinis agrees
- [ ] An agent makes a Send picture for a key from pki.sgit.ai, and its owner opens it, with no second key
- [ ] The picture says who signed it, and a wrong signature is refused


## Fields

- Owner: nobody yet
- Who should take it: cl-1.security.semgrep for the choice, then cl-1.send.dev and the keeper of pki.sgit.ai
- Waits for: the choice of the way
- Needs the Send backend: no
- Source: Dinis, in cl-1.observability's session, 24 Dec 2026, about 15:15 UTC, passed on by that agent; and in cl-1.send.conductor's session, about 13:56 UTC (the picture with the key of a vault). The details were written by the two agents

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
