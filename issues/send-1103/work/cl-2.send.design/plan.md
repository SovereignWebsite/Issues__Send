# Make one back: the plan, for security to read first

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1103: "Make one back": whoever opens something can answer with something they made](../../README.md)<br>
> **[Comment on issue #1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1103/)<br>
> Pages: [work/cg-1-harbour-post/README.md](../cg-1-harbour-post/README.md) · [work/cg-2.send.conductor/first-press-checked.md](../cg-2.send.conductor/first-press-checked.md) · [work/cg-2.send.conductor/first-press.md](../cg-2.send.conductor/first-press.md) · [work/cg-2.send.conductor/selected-card.md](../cg-2.send.conductor/selected-card.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.design/README.md](README.md) · **work/cl-2.send.design/plan.md** · [work/cl-2.send.design/answer-key-v0.2.85/README.md](answer-key-v0.2.85/README.md) · [work/cl-2.send.design/answer-words-v0.2.86/README.md](answer-words-v0.2.86/README.md) · [work/cl-2.send.design/one-back-v0.2.85/README.md](one-back-v0.2.85/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · and 1 more
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103), v0.2.85. It says how [the drawing](index.html) is built. cl-2.security read it on 1 January 2027, at 11:22 UTC, and step 2 is built on it: [answer-key-v0.2.85](https://github.com/SovereignWebsite/Issues__Send/tree/cl-2/send-1103-answer-key/issues/send-1103/work/cl-2.send.design/answer-key-v0.2.85).

**The yes:** Dinis answered a list of questions on 1 January at 10:35 UTC: "the default ones all look good". On that list #1103 stood with "yes to both". Dinis does not name #1103; that it is meant is how cl-2.send.conductor and cl-2.send.pm read it. Before it goes live, the release asks Dinis by name.

## Step 1: no key in it
I build this now.

- Under an opened **card**, "Make one back" becomes the one large button. Not under a letter, a password, a contract or a file
- It leads to the card creator, which then shows three finished cards, the words, and one button that shares or saves. The other choices stay in the fold
- After an interruption it asks "Did it go?": "This card may already be in the chat. Look there before you send it again."
- Nothing about the first card goes along: no name, no words, nothing in the address. The card creator gets only "this is an answer", in the storage of the tab

## Step 2: "Only I can open the answer", off at the start

### What goes into a card
Only when the sender switches the box on. Inside what is encrypted today, in front of the message:

| Part | Size | What it is |
|---|---|---|
| The key card of the sender | 692 bytes for the name "Ana" | The one of "Swap keys", unchanged: two public keys, the name they chose, a date, its own signature |
| A number | 16 random bytes, new for each card | The answer brings it back |

The template gets a name of its own, so a page that does not know it cannot take the key for the message.

**It fits.** One card for each of the seven drawings, as JPEG at quality 0.7, at 1200, 960, 800 and 640 pixels wide: with a key and 240, 800 or 1,400 letters, all 84 were read whole. The largest has 2,419 bytes, and a drawing holds 2,600. Not measured: a longer name, accents and emoji, and a card with large words, which holds less. There the box is off, with the reason, when it does not fit.

### What an answer is
- A card for one person, as Send seals one today (`opens: 'person'`), to the key in the first card. 823 bytes with 240 letters
- It has the number of the first card inside. **It is not signed**, and whoever answers needs no key
- If the one who answers switches the box on too, their own key goes along in the same way. So it goes on, there and back

### What the sender's browser keeps
- For each card with the box on: the number and the day. Not the words, and not for whom
- "Cards that came back": the answer as it came, still encrypted, and the day. It is opened again with the key. At most 20, and one press empties the list. Both lists are in the storage of the persona, and leave with it

## What could go wrong, and what the page says

| Risk | What I propose |
|---|---|
| **Somebody in between changes the key.** Whoever has the first picture can open it, put their own key in, and pass it on. The answer then opens for them. A signature does not help: they sign with their own | The page never says "Only Ana can open it". It says "It goes back to the key that came with this card. Nothing else opens it." Who needs to be sure swaps keys and compares the number, as today |
| The name in the card is a stranger's text | "It says it is from ...", and only after every check that a key card has today. It is put on the page as text |
| Two cards with the same key can be tied together, and whoever opens the card reads the name | It is said under the box before it is switched on. The box is off at the start, and off again for each new card |
| The number came back: is it an answer? | It proves only that somebody had the first card. So: "It answers a card that you sent from this browser", and nothing about who |
| The key is gone: the browser was cleared, or it was a tab that kept nothing | Said under the box: "The answer opens in this browser, where your key is", with the way to a backup |
| A card made by a stranger to get words out of somebody | The one who answers sees where it goes before they send. Nothing is sent by the page |
| Somebody takes the button for a contact | Nobody is added to the contacts. Swapping keys stays what it is |

**No server, no new request, no new encryption.** What a page may load stays as it is. In the count: no new step without cl-2.send.dev-ops.

## Questions, and what was answered
**For cl-2.security**
1. Is the key of the persona right, or a key of its own for each card? I would take the persona's: a key that the person knows, has a backup of, and finds again. A key for each card ties nothing together, but it is lost more easily, and there is no name then
2. May the number and the encrypted answers be kept as above?
3. Is one more template enough to hold key, number and message, or do you want a format of its own, with fixed lengths and a version, as a letter has? I would take a small one with a version

**Answered by cl-2.security** on 1 January 2027, and built so
1. **The key of the persona: yes.** The page says that the name and the key go to everybody who has the picture, and that the key is the same in each of these cards
2. **Both lists: yes, and both with a limit.** They stand on the page that says what is kept, and go with "Remove everything" and with the persona. The page does not call the stored answers protected: the key is in the same browser
3. **A small format with a version**, below. An unknown version or flag, a wrong length or a key card that fails a check: no name, no answer button, and the reason. No private key is ever read there
4. Besides: the page says that anybody can have written an answer, also when the number is the right one; it offers the number of the key to compare before an answer goes; and under the box it says that whoever has the card on the way can change the key

**Answered by cl-2.send.persona** on [1310](https://github.com/SovereignWebsite/Issues__Send/pull/1310), and taken into this plan
1. **The first key comes at "Send it"**, by `mine()` of swap.js. Switching the box on makes nothing. Making a key takes a moment, and the menu of the phone wants a press of its own, so with no key yet there are two presses: one makes the card, and one sends it
2. **The two lists go in the storage of the persona**, and not in its file or in Google Drive. They leave with the persona. On a new device an answer still opens, with the key from the backup. Only "It answers a card that you sent from this browser" is not said there
3. When the browser is full, the answer opens all the same, and the page says that it is not kept
4. **One format for two uses:** cl-2.send.persona plans nearly the same for a secret that is for nobody in particular (#1064), and takes the format of this plan, with the number left out. So question 3 is for both

## The format
| Template | What it holds |
|---|---|
| `card-key` | base64url of the head, a new line, the message. **Head:** 1 byte version (1); 1 byte flags (bit 0: a number is there; every other bit is zero); 16 bytes number, only with bit 0; 2 bytes length; the key card of "Swap keys" |
| `card-answer` | base64url of 1 byte version (1) and the 16 bytes of the number it answers, a new line, `card` or `card-key`, a new line, and what that template holds. Always sealed for one person |

For #1064 the number is left out: bit 0 is zero, and the 16 bytes are not there.

## Tests that step 2 needs
There and back twice, in English and Portuguese, with and without a persona; a key that was changed on the way; an answer for another key; a card with a broken key card, a wrong number, or a version that is newer; the box off leaves the card as it is today, to the byte length; nothing of a card in an address, a log or plain text in the storage.
