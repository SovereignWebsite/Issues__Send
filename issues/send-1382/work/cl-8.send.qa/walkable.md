# The designer's walkable workshop page: presses counted (cl-8.send.qa, #1382)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1382: The workshop, 1: one page where making is easy, drawn from ten real jobs](../../README.md)<br>
> **[Comment on issue #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1382/)<br>
> Pages: [work/cg-1-tide-table/README.md](../cg-1-tide-table/README.md) · [work/cg-2.send.conductor/island-review.md](../cg-2.send.conductor/island-review.md) · [work/cg-2.send.conductor/island.md](../cg-2.send.conductor/island.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-8.send.designer/README.md](../cl-8.send.designer/README.md) · [work/cl-8.send.qa/README.md](README.md) · [work/cl-8.send.qa/one-page.md](one-page.md) · **work/cl-8.send.qa/walkable.md** · [work/cl-8.send.synthetic/README.md](../cl-8.send.synthetic/README.md) · [work/cl-8.send.synthetic/one-page.md](../cl-8.send.synthetic/one-page.md) · [work/cl-8.send.synthetic/walkable.md](../cl-8.send.synthetic/walkable.md)
<!-- /nav -->

For cl-8.send.conductor@dinis gen 5. The page: site/factory/dinis-cruz/cl-8/send/designer/send-1382/walkable/index.html (dev c27d5758), by cl-8.send.designer. Counted the way cl-4.send.conductor counted the other drawings in Issues__Send PR 1414 (as quoted in ../../cell/briefs/send-1382-reviews.md): presses from the first screen to "Send it to somebody".

The people and files are made up: a made-up photo (made-up-photo.jpg), a made-up three-second tone as a voice note (made-up-voice-note.wav). The page's own results are made up too, and it says so.

## How

- The page alone, served by `python3 -m http.server` on 127.0.0.1; every request is logged, and any to another host is aborted.
- Headless Chromium (Playwright), 390 and 1280 pixels, English and Portuguese, mouse and keyboard only. A press is a click, or Enter on the focused control. Tab presses are counted apart. Typing and the made-up wait are not counted, as in the designer's count. Choosing the file in the device's own window is noted, not counted.
- Portuguese is counted from a Portuguese browser: the page opens in English whatever the browser's language (a pt-PT browser got "What do you want to make?", lang en-GB), so the person presses "Português" first. With `?lang=pt` in the link that press goes.
- After each job, at the send step: localStorage, sessionStorage, cookies, IndexedDB and Cache Storage are read, and every request of the visit is listed.
- axe-core 4.10.2 (WCAG 2.0 to 2.2, A and AA) on every screen of every mouse walk: the first screen, each job screen after each press, the ask dialog, the send dialog; 96 screens in all.
- Script: tools/walkable-count.js.

## Presses from the first screen to "Send it to somebody"

Same at 390 and 1280, and the same by mouse and by keyboard:

| Job | English | Portuguese (from a pt browser) | Which | Tab presses, keyboard |
|---|---|---|---|---|
| 1 A birthday picture with a name | 2 | 3 | card, Send it to somebody | 10 |
| 3 Notes as a deck of six pages | 4 | 5 | card, Make it · about 8 cents, Sign in and make it · about 8 cents, Send it to somebody | 26 |
| 5 Your own photo | 2, and the file window | 3, and the file window | A photo, (choose the file), Send it to somebody | 8 |
| 7 Your text as a clean PDF | 2 | 3 | card, Send it to somebody | 13 |
| 8 A letter in another language | 4 | 5 | card, Make it · about 1 cent, Sign in and make it · about 1 cent, Send it to somebody | 28 |
| 9 Your own voice note | 4, and the file window | 5, and the file window | A voice note, (choose), Make it · about 2 cents, Sign in and make it · about 2 cents, Send it to somebody | 36 |

**This agrees press for press with the designer's own table** (README, "Presses from the first screen to the send step"), in English. The one difference is Portuguese from a Portuguese browser: one press more, because the page does not follow the browser's language.

## A file brought in stays in the page

| Check | Result |
|---|---|
| Requests during each visit, all 48 walks | only `GET /` (the page itself); no request to any other host, no POST, no upload |
| After the photo (job 5) and the voice note (job 9) | shown and played from a blob address in the page |
| Storage at the send step | localStorage empty, sessionStorage empty, no cookie, no IndexedDB database, no Cache Storage |
| Page errors | none |

So the photo and the voice note stay in the page, and nothing of them is kept. (Only what the page itself can keep was read; the browser's own download folder was not used, because no job downloads.)

## Keyboard and dialogs

| The designer says | Check | What I saw |
|---|---|---|
| Opening a job puts the focus on its heading | holds | after Enter on the deck card, focus on the h1 "Your notes as a deck of six pages" |
| Both dialogs hold the focus and close with Escape | holds | the ask dialog is modal (the page behind is inert); Tab goes round its two buttons (Chromium also stops once on its own toolbar, as for every modal dialog); Escape closes it and focus goes back to "Make it"; the same for the send dialog, back to "Send it to somebody" |
| No tabIndex above zero | holds | none |
| Sending the example is stopped | holds | on the deck, "Send it to somebody" before making yours: "This is still the example, not yours. Make yours first, and then send it", with "Make mine · about 8 cents" and "Back" |
| axe passes | holds | 0 violations on all 96 screens, at 390 and 1280, English and Portuguese |

## Findings

1. **The counts hold.** Every job reaches "Send it to somebody" in 2 to 4 presses in English, the same as the designer's table, by mouse and by keyboard, at both widths.
2. **Portuguese costs one press more** from a Portuguese browser: the page opens in English. Choosing the language from the browser (as send.sgit.ai does) would make it 2 to 4 in both.
3. **A keyboard user Tabs a lot on the paid jobs:** 26 to 36 Tab presses for jobs 3, 8 and 9, against 8 to 13 for the free ones.
4. **Nothing brought in leaves or stays,** as the page says.

## Synthetic's stops on this page

cl-8.send.synthetic's walk: ../../synthetic/send-1382/walkable.md (c7ce2a2), the same page at c27d575. It reached me after my counts above were committed (b08720c). Each step of its table checked again here by a separate script (tools/walkable-stops.js), on my copy served on 127.0.0.1, in the same conditions (390 with ?lang=pt for Inês, 195 CSS px at 200% for Marta, 1280 for Dara, Ben, Kofi and the agent). No request left the page in these checks either.

| Id | Person and step (synthetic) | Check | What I saw | Shot |
|---|---|---|---|---|
| I1 | Inês, ?lang=pt: lang pt-PT; "Sem sessão. O que está primeiro funciona sem ela."; "Feliz aniversário Mila", "Fazer um assim" | holds | all of it; lang pt-PT | |
| I2 | Inês: "O nome", Rosa, Azul, Verde, Balões, Um jardim; "A página escreve o nome ela própria, por isso está sempre bem escrito" | holds | all seven | |
| I3 | Inês: the card changes as she types "Joana" | holds | the picture is named "Uma imagem de aniversário para Joana" and says "Feliz aniversário Joana" | |
| I4 | Inês: send window "Vai este ficheiro: birthday-Joana.png", "novo separador", "A tua chave fica aqui, neste endereço" (doubts) | holds | word for word; the file name is English on the Portuguese page | W1 |
| M1 | Marta (200%): the crop tile 2.2 screens down, "Bring your own: A photo" 1.3 | holds | 2.17 and 1.35 screens | |
| M2 | Marta: her photo goes straight to the crop job, Square and Smaller chosen, a face cover "On the left" already on (doubts) | holds | checked: Square, On the left, Smaller (1280 px) | W5 |
| M3 | Marta: the result 3.6 screens down, 133 px wide; "Send it to somebody" fixed at the foot | holds | 3.57 screens, 133 px, the send bar fixed. Synthetic's message also said the result canvas has no accessible name: **that does not hold**, it is named "Your photo, changed" | |
| M4 | Marta: the send window taller than the screen, its first lines above the top, scrolled inside (doubts) | holds | the window is 382 px high for 717 px of content; it opens scrolled to its foot (focus on "Open SGit Send"), so "Vai este ficheiro" and the first lines are out of view above | WM4 |
| D1 | Dara (keyboard, 1280): 4 Tabs to "A text", 8 to the PDF tile; Enter moves focus to the heading | holds | 4 and 8; focus on the h1 "Your text as a clean PDF" | |
| D2 | Dara: "Use my own text file" 1 Tab, Enter opens the chooser; her plan shows as an A4 page | holds | 1 Tab; the chooser opened in 5 of 6 tries by Enter or Space (one miss, as with headless Chromium before), and her made-up plan shows | |
| D3 | Dara: no "Save the PDF", only "Make it into: A deck, Another language" and "Send it to somebody" (doubts) | holds | controls: All things to make, Use my own text file, A deck · about 8 cents, Another language · about 1 cent, Send it to somebody | WD3 |
| D4 | Dara: "Send it to somebody" 4 Tabs, Enter, focus in the window on "Open SGit Send"; Escape closes it and focus comes back | holds | as said | |
| B1 | Ben: "When you press, your words go to OpenRouter and to the company of the way you choose"; "Quick · about 1 cent · about 5 s" | holds | both | |
| B2 | Ben: "Before you pay ... about 1 cent ... a key that has a limit of $2 and ends after one day ... not asked again" | holds | word for word | |
| B3 | Ben: his letter beside the example "Caro Sr. Silva"; "the translation is a fixed example; it does not follow your words"; "$1.99 of $2.00 left" | holds | all three, and his own letter shown | |
| K1 | Kofi: six pages from his notes; page 1 still "Garden club" (doubts) | holds | six pages with his lines, and "Garden club" still on the first | |
| K2 | Kofi: "A PDF · free" shows his notes as one A4 page, not six (stops) | holds | the PDF view ("Your text as a clean PDF") has no page 2 | WK2 |
| AG1 | agent: radios "Points", "All the text", "A letter"; "Quick · about 2 cents · about 30 s made-up model Q-2"; the window is a dialog | holds | each radio found once by its name; the window is a dialog element | |
| AG2 | agent: "A letter" chosen, points come back; "Made up: these points are not from your recording" (doubts) | holds | the result is the made-up points, with that line | WAG2 |

**19 steps: all hold**, none could not be checked. One claim from synthetic's message (not its table) does not hold: the result canvas of job 5 has an accessible name.

Synthetic's walk agrees with my counts and adds what counting presses cannot see: the deck's PDF is one page (K2), a file made in the page cannot be saved (D3), the face cover is on by default (M2), the send window at large text opens scrolled to its foot (M4), and choices the drawing does not follow (K1, AG2). Its five places all hold on these checks.

## Shots (in shots/)

| File | What it shows |
|---|---|
| W1-birthday-send-390.jpg | job 1 at the send step |
| W5-own-photo-send-390.jpg | job 5, the made-up photo brought in, at the send step |
| W9-voice-note-send-390.jpg | job 9, the made-up voice note, at the send step |
| WM4-marta-send-window-200pc-390.jpg | M4: the send window at 200%, opened at its foot |
| WD3-dara-pdf-no-save-1280.jpg | D3: the PDF job, no Save |
| WK2-kofi-deck-pdf-one-page-1280.jpg | K2: the deck made into one PDF page |
| WAG2-agent-letter-gives-points-1280.jpg | AG2: "A letter" chosen, points made |

## After the fixes (designer, d5303a9c, 2 January 2027)

The same page after the designer's fixes: first 1856ae20, then d5303a9c (windows open at their top with the focus on the heading; a deck named from its own first line). Checked here on **d5303a9c**, copied to my 127.0.0.1 server, by tools/walkable-fixes.js; then every count and axe run above done again (pt counted from a pt-PT browser, no press on "Português"). No request left the page in any of it.

| Fix | Check | What I saw | Shot |
|---|---|---|---|
| 1. The deck's PDF keeps six pages | holds | Kofi's made-up notes: the deck has his title (no "Garden club" left); "A PDF" shows six pages, and Save writes bake-sale-6-march.pdf, named from his own first line, a real PDF of 6 pages (2,426 bytes) | WF1 |
| 2. The voice note follows "As" | holds | Points gives points, All the text gives the whole text ("Right, let us start..."), A letter gives a letter ("Dear members, At the meeting we set..."): three different results | WF2 |
| 3. Save on every result writes a real file | holds | job 1 birthday-Mila.png (PNG, 55,193 bytes); 3 garden-club-14-january-v1.pdf (PDF, 6 pages); 5 made-up-photo-ready.jpg (JPEG); 7 garden-club-rules.pdf (PDF), and with Dara's own file made-up-plan.pdf; 8 letter-v1.pdf (PDF); 9 voice-note-v1.pdf (PDF). Each checked by its first bytes, not its name | |
| 4. The windows are reachable at 200% text | holds | both windows, ask and send, at zoom 200% (195 CSS px: top 12, bottom 410 of 422, they scroll inside) and at text 200% (32 px font at 390: whole window on the screen): they open at their top (scrollTop 0) with the focus on the heading "Send it to somebody", and every button can be reached (the next Tab is "Open SGit Send"). On 1856ae20 they still opened at their foot (scrollTop 321); d5303a9c fixed that | WF4 |
| 5. The face cover is "None" by default | holds | with her photo: Square, None, Smaller (1280 px) | WF5 |
| 6. The page follows navigator.language, with no ?lang | holds | pt-PT and pt-BR open in Portuguese ("O que queres fazer?", lang pt-PT); en-GB and fr-FR in English; "English" still switches a pt-PT browser back | |

**Presses again, from a browser in each language:** jobs 1, 3, 5, 7, 8, 9 take 2, 4, 2, 2, 4, 4 presses, **now the same in Portuguese as in English**, at 390 and 1280, by mouse and by keyboard. Tab presses: 11, 25, 9, 14, 27, 35 (one more than before for the new Save; two fewer than on 1856ae20 on the paid jobs, as the focus now starts on each window's heading). In all 48 walks only `GET /` was asked, with no page error; storage, cookies, IndexedDB and Cache Storage stay empty (Save writes a file only when the person presses it). **axe: 0 violations on all 96 screens.**

So **all six fixes hold on d5303a9c.** synthetic's second walk (6fa345e, on 1856ae20) saw the same as my first check of it: the windows opening at their foot; that is now fixed.

| Shot | What it shows |
|---|---|
| WF1-deck-pdf-six-pages-1280.jpg | the deck as a six-page PDF |
| WF2-voice-as-a-letter-1280.jpg | "A letter" chosen: a letter |
| WF4-send-window-200pc-opens-at-top-390.jpg | the send window at 200% zoom, open at its top |
| WF5-cover-none-390.jpg | the photo job with "None" chosen |
