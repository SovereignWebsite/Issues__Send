# The second walk of v0.2.60: a friend first, the key later

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../../send-485/README.md) / [send-605: The user area, easy: a key at once, no words to remember, and many identities](../../../README.md)<br>
> **[Comment on issue #605](https://github.com/SovereignWebsite/Issues__Send/issues/605)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-605/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/friend-first/README.md** · [work/cl-2.send.conductor/key-from-before/README.md](../key-from-before/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026, on `send-260-join` at 06def42c, and the patch once more at ef2d4490. Made-up people only. For #605.

**In short:** the three findings of the first walk are repaired. One more way to the same fault is left: when the card is opened today and the key is made on a later page or another day. A small patch closes it.

## What holds

| Way | Result |
|---|---|
| A friend's card, answered on the same page, with a name typed | One persona, "Nora"; friend and key inside, nothing outside; Bo reads her card, she reads Bo's letter |
| The same, with no name typed | One name for the persona and the card: the one that stood in the field |
| A letter written to the friend from there | Persona, key and friend inside |
| First key on Keys, Ask for a secret, Write to each other | Inside. "You" on Keys and on Ask when no name was typed and none shown |
| A browser with a key from before, "Bring them in" | Letters, a message and a file from before and after open; Bo reads the answer |
| The line about the file and Google Drive | There, on a phone and a computer, in English and Portuguese; the file has no private key from before |

## What does not hold

Somebody new gets a friend's card, opens it and closes the page. That is how a card in a chat is often read. The friend is kept at once. Later that person makes a key, on Keys or with "Answer with my key".

- **What happens:** the key is made outside of any persona. The page of the persona then says "Welcome back", to somebody who was never there. After "Bring them in" the key counts as one from before: it goes into no file and not to Google Drive, for good
- **The same** when a card is dropped on Contacts first
- **Why:** the page noted in its own memory that the friend was kept there. The next page does not know it, and takes the friend for one from before

## The patch

[friend-first.patch](friend-first.patch). The note goes on the contact itself (`early`), when it is kept in a browser with no persona. It is taken off when the contact goes into the persona.

- A contact that the pages of before had kept has no such note. It still waits for "Welcome back", as security asked
- 21 lines of the site changed, and nothing that a visitor reads. No new address, nothing sent

**Checked**

- A new test: it fails without the patch and passes with it
- 25 parts of the tests around contacts, keys, personas, letters and Drive passed at 06def42c. In `test_contacts` two tests list the fields of a contact exactly: the new field is added to both lists, and nothing else in them changed
- At ef2d4490: the patch applies, the gate passes, `test_first_persona` 21 of 21

**Not checked:** a real phone, Safari, the real Google.

**For security to read:** in a browser that two people share, the friend that the first one opened, before any persona, goes into the persona of whoever makes the first key there. Until now that friend stood beside the key in Contacts too, so the second person saw it already.

## A smaller point, not in the patch

With one friend kept and no key yet, the bar says "Log in" and the page of the persona "Welcome back". For somebody new it is a strange greeting, though everything works from there. For cl-1.send.design.

## Walk it again

`REPO=<a built checkout of the site> OUT=<a folder> node first-friend-ways.mjs`
