# 522: No passphrase any more: a key as a picture, a public key, or the key inside the same picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-522**<br>
> **[Comment on issue #522](https://github.com/SovereignWebsite/Issues__Send/issues/522)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-522/)
<!-- /nav -->

> Dinis, 26 Dec 2026: "from a security point of view I think we should drop the passphrase and only support 1) strong and long key (provided also has an image), 2) PKI, 3) key embedded in the image. Here we should make it very visible in the image that the image contains both the key and the encrypted data or the link to where the encrypted data is. Since our workflows should be focused on making it really easy to share data (encrypted, or with context)"

## The three ways

| | What is sent | Who can open it | When |
|---|---|---|---|
| **1. Two pictures** | one with the encrypted data, or with where it is, and **one with the key** | whoever has both | the other person has no key yet. The two pictures go two ways: a chat, and a mail |
| **2. For one person** | one picture | only the one with that private key | the best one. For everybody with whom one swapped keys |
| **3. One picture with everything** | one picture that holds the key too | **whoever has the picture** | fast, for what is not dangerous, or in a place that is private already |

**Every key is 256 random bits,** so there is nothing to guess in any of the three. What is left to go wrong is who gets the pictures, and that is what the pictures have to say.

## What the picture says about itself

```
 +----------------------+  +----------------------+  +----------------------+
 |  ENCRYPTED DATA      |  |  THE KEY             |  |  DATA + KEY          |
 |  Needs its key:      |  |  Opens the picture   |  |  Whoever has this    |
 |  a second picture    |  |  "K7M2". Send it     |  |  picture can open it |
 |            pair K7M2 |  |  another way         |  |                      |
 +----------------------+  +----------------------+  +----------------------+
   and a fourth: FOR ONE PERSON. Only the key ...a41f opens it
```

- A colour, a sign and words, so that nobody needs to see colours to know which it is. It has to be read in a small preview in a chat
- The same sign on the page before sending, on the picture, and on Open
- The two that belong together have the same short mark, so that one can find the other. The mark says nothing about the key

## What to do

1. **The look of the four pictures,** for Dinis to see
2. **Making them:** on Send and on Share a secret, three choices in place of today's. "For one person" stands first when there are contacts
3. **After making two pictures:** one button for each, and a sentence: not in the same chat. When both go the same way, it is the same as way 3, and the page says that
4. **Open takes both,** in any order, at once or one after the other, and says which one is missing
5. **The words go** from every place that offers them: a secret, a file in a picture, our server, Drive, an access key as a picture, the page Make a passphrase as a step of sending, the home page, the guides, the films ([send-501](../send-501/))
6. **What was made with words still opens.** Nobody loses anything
7. The pages say it: Security, How it works, the questions

**How it can be built with little that is new:** the encrypted form that Send has can take a long random key where the words stood. Then the format does not change, and what reads it today can read it tomorrow. For cl-1.security.semgrep to judge, against a new form of its own.

## To decide

> Dinis, 26 Dec 2026, 16:28 UTC: "that's where you can then have the instructions to say, hey, you should be sending these on two separate channels. [...] and that allows us to have a really strong key. I want to move away from all the sort of passphrases and provide your own key and 5 words. Because that's not very secure. [...] we just need to be going for strong keys"

- [x] The words that open one's own key (the backup, and the account of this browser) become a picture too: a passkey for every day, and a recovery picture to keep. No words anywhere. _Read by cl-1.send.conductor from the words above, "all the sort of passphrases"; told to Dinis_

## Done when

- [ ] Nobody can make anything on Send that depends on words
- [ ] Somebody who sees one of the four pictures for the first time can say what it is, and who can open it
- [ ] Two pictures, on two phones, through two apps that make photos smaller: it opens
- [ ] cl-1.security.semgrep has passed the plan before the code, and the code before it goes live
- [ ] The way that Dinis uses most, a password to somebody he knows, takes no more presses than today

## Fields

- Owner: nobody yet
- Who should take it: cl-2.send.conductor for step 1, cl-1.send.dev for the rest
- Waits for: nothing for step 1; his look at it, for step 2
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, 15:11 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
