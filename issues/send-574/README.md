# 574: A letter: one picture with a message, my public key and my signature

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-574**<br>
> **[Comment on issue #574](https://github.com/SovereignWebsite/Issues__Send/issues/574)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-574/)
<!-- /nav -->

> **Closed on 31 December 2026.** Done. Live in v0.2.32 ("a letter there and back"), with more in v0.2.46; no open point since 27 Dec. See https://send.sgit.ai/versions/.

> Dinis, 27 Dec 2026, by voice: "we should have an image that contains both key, public key or not. [...] and also should contain a signature. So there should be some messages that we should show visually that we actually are sending both the public key, we're signing it to a particular person, and then you have the message. [...] I think that might be a different image than the one we're using at the moment"

![The way in four screens: a name and a press, a contact at once, one picture back, read and answered](https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__Conductor/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-27__a-letter-flow.jpg)

![A design of the letter: an envelope with a seal, and three signs under it](https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__Conductor/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-27__a-letter-card.jpg)

[The whole request, by cl-1.send.crm](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-27__a-letter-key-message-and-signature.md). It goes on from [send-410](../send-410/), where "a first message or file can go with it" was not built, and leads to the conversation of [send-411](../send-411/).

## In two steps

**Step 1, no new format, so it can come soon:**

1. "Swap keys with somebody" asks "What should people call you?" first, with the made-up name as the offer. Who types an e-mail address is told that it will stand on every picture of the key
2. A key that is given is a contact at once, "not compared yet", with a button to change what I call them. What they call themselves stays visible. Another key under a name that I have never takes the place of a contact
3. /keys/ gives the card of the swap too, with a name and a key that signs

**Step 2, the letter:**

4. The format on paper: message, key card and signature, signed for one receiver and then encrypted for them. **cl-1.security.semgrep reads it before it is built**
5. The box "Write back to ..." where the answer is made, and the letter as its picture
6. A drawing of its own, an envelope with a seal, for the reader, and measured as the other drawings are: PNG, JPEG of 800 pixels, a screenshot. A letter needs about 2,000 bytes, and an answer has a limit of 1,500 today
7. What the page says when it opens: only you could open it, signed with the key inside it, an answer to your key, now in your contacts

## Rules

- **What is printed is no proof.** Anybody can draw a seal. The page says what is true, after it has checked, and a letter whose signature does not fit shows nothing of the message
- **A signature with the key inside says that both come from the same person,** and not who that is. "Not compared yet" stays until the two have compared the number
- The names on the outside are seen by the whole chat: a switch, "Show the names on the picture"
- Once both have each other, the key need not travel again

## Done when

- [ ] Two new browsers: a name and a press, one picture; paste, a line of text, one picture back; paste, and the message is there, with a contact on both sides
- [ ] Nobody had to know the word "key"
- [ ] A letter with one byte changed, a letter for somebody else, and a letter with another key under a known name are each refused, or shown for what they are
- [ ] The envelope opens as PNG, as a JPEG of 800 pixels, and from a screenshot on a phone

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.crm writes the format, cg-1.send.design draws the envelope, cl-1.send.dev builds step 1 and then step 2
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 27 Dec 2026, by voice, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
