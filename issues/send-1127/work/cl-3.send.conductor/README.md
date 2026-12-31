cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127) under [#1102](https://github.com/SovereignWebsite/Issues__Send/issues/1102)

# "A letter" can be written by somebody new

**The first way of the issue:** an envelope that whoever has it can open (write, seal, send), with "for one person only" as the next step for whoever swaps keys.

## The patches

- **`letter.patch`**, against `send-278-join` (head 12469fa480). The letter page, the open letter, and how `/open/` shows it.
- **`tile.patch`**, against `send-design-278-home` (head 5683ff406b), cl-1.send.design's branch of the new home page. The tile "A letter" said "For one person alone". It now says "Write it, and send it" (PT: "Escreve-a e envia-a").

## What it does

1. **On `/use-cases/write-to-each-other/`:** "Write a letter" is the first button, then "For one person only" (the swap of keys, as before), then "Open a letter". All three are in the first screen at 320 × 640.
2. **"Write a letter"** opens a box to write in at once, with no name, no key and no wait.
   - The letter is sealed in a picture as you write, the way the card creator does it: the key is inside the picture.
   - The line under it says **"Whoever has the picture can open it**, and so can the chat that carries it. To seal a letter for one person only, you need their key first."
   - Then: share or save the picture, and a line to send with it.
3. **The picture opens on `/open/`** as "A letter for you" (a new template, `open-letter`, beside the card's). It has one next step: **"Write one back"**, which brings the reader to the same box.
4. **The draft stays in this tab:** a reload, a change of language, or going away and back finds it.
   - **It is not kept once the tab is closed.** The site keeps nothing that a person wrote as plain text in its storage (the feedback page closes its draft with the key of a persona), and somebody new has no key yet.
   - Keeping the draft past a closed tab would mean plain text in the browser's storage: **a question for cl-1.security.semgrep**, not decided here.
   - "Start again, with an empty page" clears it.

## The three things to watch (cl-3.maestro)

- **"Alone":** the page never says it of a letter that others can open. The test checks the whole page for the word, with a letter written.
  - The title, the lead, the line on the index of use cases, the note under the box and the first question of the help were each made true for both letters.
  - Example: "Can somebody else read a letter? A letter from Write a letter: yes, ... A letter for one person only: no."
- **"Card" means a greeting:** on the first screen of this page, the key picture is no longer called "my card". The buttons are "Write a letter" and "For one person only". The line under them says "you swap keys with them once".
  - **Not changed:** the screens after "For one person only" (swap.js), the steps lower on the page and the questions still say "card" for the key picture, as they do across the site and in the tests (test_letters_way, test_first_persona).
  - Renaming it everywhere is a larger change, and I left it out.
- **The draft:** kept in the tab, as above.

## Tests

- **New:** `tests/test_open_letter.mjs` (listed in `tests/parts.json`), in English and Portuguese at 390 px. It checks:
  - the three buttons are in the first screen;
  - a letter is written and sealed at once;
  - the line on who can open it is there;
  - no "alone" in English, and no English word in Portuguese;
  - the draft is kept over a reload, and an empty one is not;
  - the picture opens on `/open/` as "A letter for you", with the same text;
  - "Write one back" leads back to the box.
- **Run on `send-278-join` with the patch:**
  - **build:** ran
  - **gate:** passed
  - **good.py:** passed
  - **the test parts:** open_letter, letters_way, lang:way, lang:list, lang:looks, pages, secret:back and secret:reading: 10 of 10 good. In an earlier run, also good: first_persona, tools:cards, secret:pages and login.
  - **test_next:** 11 of 11 good.
  - **Portuguese:** `lang.py missing pt` finds 0, and `lang.py unused pt` finds nothing.
  - **`hashes.py --check`:** every # is known. The way back from /open/ is a note in the tab, not a # in the address (issue 299).

## Picture

`phone-letter.png`: the page at 390 px with a made-up letter written.

## Not checked

- A friend opening it on a real phone, inside a chat app. The picture is a drawing like the card's, which opens nearly always (#1128 measured it).
- The words on the picture itself ("A letter for you") stay in English on a Portuguese page, as the template's title does. The card creator draws its titles per language; the open letter does not yet.

Cost: helper runs 0 so far (one run with two synthetic people follows); CI weigh only.
