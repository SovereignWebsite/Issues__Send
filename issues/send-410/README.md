# 410: Two drags, and you can talk: swap keys with somebody, then send them anything

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-410**<br>
> **[Comment on issue #410](https://github.com/SovereignWebsite/Issues__Send/issues/410)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-410/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/key-card/format-2.md](work/key-card/format-2.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.50 to v0.1.53 built swapping keys with somebody. See also https://send.sgit.ai/versions/.

> Dinis, 24 Dec 2026: "I should be able to literally within 2 exchanges, no, maybe 3, have the full loop. So the first one is I should be able to send them an image and the link to say, hey, here's my public key. Can you open this up and send me your key? [...] And then my third message should be, here's the secret, here's the file. Here's something that only that you know came from me, and that is encrypted."

> "if I have 2 browsers running side by side, it should just literally be 2 quick drag and drops before I can send messages."

![Two drags, and you can talk: the three messages, the conversation after them, what we have and what is missing](https://raw.githubusercontent.com/SovereignWebsite/Issues__Send/dev/issues/send-410/work/two-drags.jpg)

## The three messages

| | You | The other person |
|---|---|---|
| **1** | Send your key card: a picture, and the address of the page. "Here is my key. Send me yours" | Drops it on Send. You are a contact. One button: **Answer with my key** |
| **2** | Drop their answer on Send. They are a contact | That press made their key, and one picture: their card, **encrypted for you already.** A first message or file can go with it |
| **3** | Type a secret, or drop a file or a folder. It is encrypted for them and signed by you | It opens at once: "From Dinis, the same key as before" |

## How far away are we

| Step | Today | Missing |
|---|---|---|
| Make a key | works, in the browser | **The wall:** eight words to write down and a file to save, before the public key can be seen |
| The key as a picture | works | A **name**, and a **second key for signing**. Today the card holds one key, which can only encrypt |
| Drop it on the home page | is recognised, and goes to Contacts | The contact is made at once, with the name from the card. Today one types a name and presses Keep |
| "Answer with my key" | nothing | The one press that does it all |
| A secret or a file for that person | works | The person is chosen already when one comes from the swap |
| "From Dinis" | nothing: Send does not sign | Sign first, then encrypt, as security described on [send-400](../send-400/) |
| Drag between two windows | works, in the next release ([send-406](../send-406/)) | |

**Counted from our pages and tests:** the same loop takes about twelve presses today, two typed names, eight words written down twice, and two files saved. **The goal is three presses and three drags.**

## What to make, in this order

1. **The card, version 2:** the key to encrypt, the key to sign, a name, the date, and optionally a mailbox (the task on conversations). Signed by itself. It fits: about 800 of the 1,500 bytes that a picture carries. Cards of version 1 keep working
2. **No wall:** the key works at once. "Save a backup" and "Keep it with Google" stand beside it, and the page says plainly that it can be lost (Dinis, on [send-407](../send-407/))
3. **"Answer with my key",** and the contact with no typing. The name on a card is what they call themselves, so the page says "calls themselves Dinis" until you have kept it
4. **Signed messages.** "From Dinis" only when the key is the one in your contacts. Another key with the same name is a warning, large, and not a new contact
5. **Side by side:** two windows, two drags, tested as one journey, and timed by a synthetic user

## How much can one trust the first swap

As much as the chat that it came through. WhatsApp or a company's email already says who is writing, and Send ties the key to that person once. From then on the key speaks for them, wherever the picture travels. Whoever could change the pictures **in that first chat** could put their own key there. So the short text to compare on a call stays, as an offer, for those who need more.

## Done when

- [x] Two browsers side by side, both new: two drags later both have each other's key, and the third message opens with "From ..."
- [x] Nobody typed a name, wrote words down or saved a file on the way
- [x] A card with a changed letter, somebody else's card with the same name, and an answer meant for another person are each refused, or shown for what they are, by tests
- [ ] A synthetic user who has never heard of keys does it in under two minutes
- [x] cl-1.security.semgrep has read the format before it is built, and the code after

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev, after the release and [send-280](../send-280/)
- Waits for: the next release, [send-407](../send-407/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 24 Dec 2026, about 17:30 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
