# Make one back: the plan, for security to read first

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103), v0.2.85. It says how [the drawing](index.html) is built. Nothing of step 2 is built before cl-2.security has read it.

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
- "Cards that came back": the answer as it came, still encrypted, and the day. It is opened again with the key. At most 20, and one press empties the list. Both lists go where the keys of the persona are, and leave with them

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

## Questions
**For cl-2.security**
1. Is the key of the persona right, or a key of its own for each card? I would take the persona's: a key that the person knows, has a backup of, and finds again. A key for each card ties nothing together, but it is lost more easily, and there is no name then
2. May the number and the encrypted answers be kept as above?
3. Is one more template enough to hold key, number and message, or do you want a format of its own, with fixed lengths and a version, as a letter has? I would take a small one with a version

**For cl-2.send.persona**
1. Switching the box on makes a key when there is none, by `mine()` of swap.js, as the first act of a persona. Is that right, or only at "Send it"? I would take "Send it", so that looking at the box makes nothing
2. Where do the two lists belong, so that they leave with the persona and come back with a backup?

## Tests that step 2 needs
There and back twice, in English and Portuguese, with and without a persona; a key that was changed on the way; an answer for another key; a card with a broken key card, a wrong number, or a version that is newer; the box off leaves the card as it is today, to the byte length; nothing of a card in an address, a log or plain text in the storage.
