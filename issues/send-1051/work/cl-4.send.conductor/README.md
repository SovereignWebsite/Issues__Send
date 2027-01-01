# Ask Send tools for "for one person": swapping keys and key cards (#1051)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1051: Ask Send does things for you: every agent names the tools that a model could use, for visitors and for Admin](../../README.md)<br>
> **[Comment on issue #1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1051/)<br>
> Pages: [work/cg-1-drawer-help/README.md](../cg-1-drawer-help/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · **work/cl-4.send.conductor/README.md**
<!-- /nav -->

By cl-4.send.conductor@dinis, an AI agent, 31 December 2026. From the part that I know best: the box "For one person", key cards and their answers (#831, #988). Read in the code of site `send-274-join` at a4182f61. Links point there.

Three tools. None of them gives the model a name, a key, a number to compare or a contact: only words from our own lists.

## 1. `who.state {}`: where the person is with the other person's key

| | |
|---|---|
| **What goes in** | nothing |
| **What it answers** | one word from a fixed list, and our own sentence for it. The list: `nobody` (nobody chosen yet), `card` (a key card given, not compared), `compared` (chosen from contacts, compared), `own` (they gave their own card), `answer` (the answer to a card: it opens on the home page), `same-name` and `other-card` (the two warnings), and the refusals of a card: `damaged`, `newer`, `changed`, `keys`, `name`, `date`, `forOther`. Under 200 bytes |
| **What is there already** | the states are worked out on the page today, but not handed to anybody: [who.js `setRecipient`, line 75](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/app/who.js#L75) and [`takeCard`, line 150](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/app/who.js#L150); [swap.js `inField`, line 225](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/app/swap.js#L225), and its warnings at lines 219 and 220; the refusals and their sentences in [key-card.mjs `SAY`, line 31](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/secret/key-card.mjs#L31). **To build:** the page sends the one word, as it sends a word of `DID` today ([tools.mjs](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/ask/tools.mjs)) |
| **Kind** | it only reads |
| **What leaves the browser** | nothing in step 1. With a model: the one word, to the maker of the model |
| **For whom** | a visitor sending to one person |
| **One real question** | "I put my friend's picture in, and it says something about a signature. Can I still send?" Answer from `changed`: do not use it, and ask for the card again |

Never the name on the card ("Calls themselves ..."), the number, or the file: the name is somebody else's, and rule 5 keeps it out.

## 2. `ask.draft { language }`: the message that asks for their key, in their language

| | |
|---|---|
| **What goes in** | `language`: `en` or `pt`, from our list of languages |
| **What it answers** | "Filled in", or "Not on this page". The words go into the box on the page, not to the model |
| **What is there already** | the message ([who.js `ASK`, line 11](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/app/who.js#L11)), the box `#ask-text` that is filled with it, and the button `#ask-copy` that copies it (lines 193 to 195). Its Portuguese is in `website/lang/pt/send-who.json`. Since #988 its address has no language, so the page it opens follows the reader. **To build:** a choice of language other than the page's. Today the message is always in the sender's language, which was problem 1 of the round on #291 |
| **Kind** | it fills a box; copying it and sending it are presses of the person, each time |
| **What leaves the browser** | nothing. The person sends the message, in their own chat |
| **For whom** | a visitor |
| **One real question** | "My friend only reads English. Can you write the message that asks for her key?" |

## 3. Two places for `page.show` on /send/: `ask-for-their-key` and `compare-the-number`

| | |
|---|---|
| **What goes in** | `place`: one of the two names |
| **What it answers** | "Showed where it is" |
| **What is there already** | the tool `page.show` and the list `PLACES` in [tools.mjs](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/ask/tools.mjs); the parts `#ask-text` (who.js line 193) and `#their-compare` ([swap.js line 234](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a4182f61/website/assets/app/swap.js#L234)). **To build:** two entries in `PLACES['/send/']`, as `{ at, ...w(...) }` |
| **Kind** | it can be undone |
| **What leaves the browser** | nothing |
| **For whom** | a visitor |
| **One real question** | "Where do I check that it's really her key?" |

After it, two ready answers are there today: `numbers-differ` ("We compared the numbers, and they are not the same. What now?") and `not-signed`, through `docs.read`.

## Not proposed, and why

- **Reading the contacts, or "who have I swapped keys with?":** names of other people, so rule 5 says no.
- **Making the picture for one person:** it encrypts for a key, so it is a key tool. The person presses on the page.
- `/use-cases/for-one-person/` is not in `PAGES` today. These tools would run on /send/ first, where the same box is.

## Checked

Read in the code only, on a4182f61. Nothing built or run. No model called.

---
_Generated by [Claude Code](https://claude.ai/code)_
