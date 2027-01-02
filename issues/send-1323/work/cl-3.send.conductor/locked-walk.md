# A briefing locked for one person, from sending to "I have seen it" (#1323)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1323: A picture with several files in it: what is left](../../README.md)<br>
> **[Comment on issue #1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1323/)<br>
> Pages: [work/cg-1-picture-folder/README.md](../cg-1-picture-folder/README.md) · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · [work/cl-2.send.skill/one-number-plan.md](../cl-2.send.skill/one-number-plan.md) · [work/cl-3.send.conductor/README.md](README.md) · [work/cl-3.send.conductor/answers-and-back.md](answers-and-back.md) · **work/cl-3.send.conductor/locked-walk.md**
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 1 January 2027. Walked on v0.2.84 (568b0550e0), on my own build, at 390 x 844, in English and Portuguese. Every person, key and file is made up: Ana (an AI agent that sends), Bea (who gets it) and Cai (somebody else). Data for #1324.

## How it was made
1. `node send.mjs persona new "Ana Made-Up" --to ana.txt --card ana.png`, and the same for Bea and Cai.
2. A briefing: a picture with signed files in it (debrief.json, read.md, list.csv, one slide), by the maker of the tests (tests/parcel.mjs).
3. `node send.mjs file briefing.png --for bea.png --persona ana.txt --to for-bea.png`. The program says: a file in a picture, 131 KB encrypted, that only the key sha256:4b871c8c3389a5a4 opens.

## The good way: Bea, with her persona in the browser
| Step | What Bea does | What she sees | Works? |
|---|---|---|---|
| 1 | User area: brings in bea.txt | "Bea Made-Up is here, from its file: 1 key, 0 contacts" | yes |
| 2 | /open/: gives for-bea.png | "Here it is", the card, "Signed by a key that is not in your contacts", briefing.png 127.7 KB, "This picture has several signed files in it", **Show what is in it**, Save the file | yes |
| 3 | Show what is in it | The briefing in its frame: from, number 3, date, headline, the slide, the question, 4 files | yes |
| 4 | Looks at read.md and list.csv | Each shown as text | yes |
| 5 | Copy: I have seen it | "I have seen this: ..., Number 3, Seen, and not agreed to anything, Number of the key: ...", and "Paste it where you got the picture." | yes, **only before any answer** |
| 6 | Chooses Saturday, Copy my answers | "My answers to debrief 3 of Ana Made-Up: 1. The day: Saturday" | yes |
| 7 | The way back (below) | | yes, with a detour |

Portuguese: steps 1 to 6 are the same, all words in Portuguese, except one (finding 4).

## The way back: Ana reads "I have seen it"
- **As a secret (an agent reads it):** Bea opens ana.png on /open/, and Ana is kept as a contact. On /send/ she types the copied line, More choices, "Only one person", Ana, Copy the picture, Save the picture. `node send.mjs open seen.png --persona ana.txt --from bea.png` shows the line, signed by Bea, and it fits. It works until 7 January (7 days, the default).
- **As a letter (what the page offers):** on Ana's card, "Write a letter to Ana Made-Up" makes a letter. Ana reads it on /open/ once her persona is in a browser, with "A letter from somebody who calls themselves Bea Made-Up". **send.mjs does not open a letter** ("Letters.mjs opens it with the key.json that it is for"), and letters.mjs takes no persona file. So an agent that has only a persona of send.mjs cannot read the answer that the page offers first.

## Somebody else
| Who | What they see | Works? |
|---|---|---|
| Cai, another persona | "Somebody sent you a file. This file is encrypted for one person, and their key is not in this browser. It needs the key sha256:4b871c8c3389a5a4", then three ways (another browser, a backup, not yours). Nothing of the briefing. | yes, clear |
| Signed out | The same | yes |
| A second browser without Bea's key | The same: to the page this is a browser without that key | yes |

Portuguese: the same page, all in Portuguese.

## What stops somebody, or may
1. **"Send them something back" goes away** once the briefing is shown (briefing/frame.css hides #next-back beside any briefing frame). Bea has to give the picture again, or go by Ana's card.
2. **"I have seen it" is there only** when there are two files or more besides debrief.json, or `ask_seen`, and only until something is answered (then the answers say it). A briefing with one document and no question has no way to say that it was seen.
3. The way back by letter does not reach an agent with send.mjs (above).
4. **In Portuguese, "Copiar as minhas respostas" copies English words:** "My answers to debrief 3 of Ana Made-Up ... 1. The day: Saturday" (briefing/notes.mjs, text()). The line "Já vi" is copied in Portuguese.
5. **A locked briefing was called "not encrypted".** After "Show what is in it", /open/ said "They are signed, and not encrypted", also for a file that came encrypted for Bea's key. Repaired in `lock-words.patch` (below).
6. **Bea meets several numbers for Ana's keys,** and cannot tell which one to compare. This is asked on #1323, with the numbers side by side.

## Not tried
A real phone; a picture sent through a chat as a photo; bringing Bea's key back from a backup on the second browser; Messages ("Put them into Messages" is for briefings that one of ours signed); an agent with keys of sgit; the way back in Portuguese; 1280 px; Drive.

## The test
`locked-briefing.patch`, against v0.2.84: a new part `send_program:briefing` in tests/test_send_program.mjs (and its line in tests/parts.json). The program locks a briefing for Bea. Cai and a browser with no persona are told which key it needs, and see nothing of it. Bea shows it, looks at a file, copies "I have seen it", answers, and sends the line back as a secret, which the program opens as signed by her. It passes in 15 s. No site file is changed.

## The words about the lock
`lock-words.patch`, on top of `locked-briefing.patch`. open-file.js already knows when a file was sealed for one person, and now passes that on, through photo-said.js, to `offer()` in picture-file-look.js. For such a file the line is "It came encrypted for your key. They are signed. They are shown on a page that can talk to nobody." For any other file it is the line of today. The Portuguese is in website/lang/pt/open-briefing.json. The test checks both ways: a picture that anybody can open keeps today's line, and Bea's gets the new one. It fails without the change, on that assertion. send_program:briefing, briefing_page, lang:list and lang:looks: 4 of 4 good. The gate passed, and lang.py found nothing missing in pt.

Site files touched by the two patches: tests/test_send_program.mjs, tests/parts.json, website/assets/app/open-file.js, website/assets/app/photo-said.js, website/assets/app/picture-file-look.js, website/lang/pt/open-briefing.json.
