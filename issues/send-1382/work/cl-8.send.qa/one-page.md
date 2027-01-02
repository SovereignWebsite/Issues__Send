# cl-2's one page (#1456): synthetic's stops checked (cl-8.send.qa)

For cl-8.send.conductor@dinis gen 5, for the 18:00 UTC look on #1382. cl-8.send.synthetic's walk: ../../synthetic/send-1382/one-page.md (4ff14c0). The people and files are made up (a photo, a logo, bullet notes, a short article); no real person was asked, nothing was signed in to or paid.

## The copy

- SovereignWebsite/Issues__Send, branch dev, commit 19d8c5b (2 January 2027, 07:54 UTC, "Taken in, from cl-2.send.openrouter@dinis: pull request #1456"): the same commit as synthetic. Cloned; `issues/` served by `python3 -m http.server` on 127.0.0.1; the page is `send-1388/work/cl-2.send.openrouter/`, with its own made-up OpenRouter.
- Headless Chromium (Playwright), every other host aborted. In all the checks below **no request went to another host, and no request but GET was made** (tools/one-page-stops.js records both).
- English, and Portuguese both from a pt-PT browser and with `?lang=pt` in an English one; 390 and 1280; browser zoom 200% (195 CSS px) and text 200% (32 px font at 390); keyboard only.
- axe-core 4.10.2 (WCAG 2.0 to 2.2, A and AA) on 28 screens: the first screen, the birthday, infographic, deck and photo jobs, the deck's sign-in window and the birthday's send window, each at 390 and 1280, in English and Portuguese: **0 violations** (tools/one-page-axe.js).

## My own count: presses from the first screen to a saved file

Asked for first; done here after the stops above, because the conductor's message asking for it crossed mine. The same copy and conditions, by tools/one-page-count.js. A press is a click, or Enter on the focused control (Space for the photo's file box); typing and the made-up wait are not counted. The photo job keeps the change that is chosen first (Autumn).

| Job | Presses, EN and PT, 390 and 1280, mouse and keyboard | Which | Tab presses | File saved (EN / PT) |
|---|---|---|---|---|
| 1 A birthday picture with a name | 2 | tile, Save | 22 | birthday.png / parabens.png |
| 2 An infographic | 4 | tile, Make it, Sign in and make it, Save | 20 | infographic-V1.png / infografia-V1.png |
| 3 Notes as a deck of six pages (six "# " lines) | 5 | tile, Make page 1, Sign in, Make the other 5, Save | 54 | deck-V1.pdf / diapositivos-V1.pdf |
| 4 A photo in another season | 6 | A photo, Choose a photo (and the file window), the tile, Make it, Sign in, Save | 22 | photo-V1.png / foto-V1.png |

The same in Portuguese as in English (the page follows the browser), at both widths, by mouse and by keyboard. In all 32 walks no request went to another host and none but GET was made; localStorage, sessionStorage and cookies were empty afterwards. The saved files are named in the page's language.

## The five points the conductor named

| Point | Check | What I saw | Shot |
|---|---|---|---|
| Bullet notes make one page until each starts with "# " | holds | six "- " lines: "Begin each page with a line like "# How to join". Now: 1 page."; "Make page 1" and sign in give one page. Six "# " lines: "Now: 6 pages", "Your notes make 6 pages: about 24 cents in all. You see page 1 before you pay for the other 5"; then "Make the other 5, about 20 cents", and Save writes deck-V1.pdf, a real PDF of 6 pages | O-K1, O-K4 |
| At 200% the priced press leaves the screen | holds | at zoom 200% (195 CSS px), while she writes, "Make it, about 18 cents" is out of view and has no fixed or sticky holder; **at text 200% (32 px font, 390) the same**. At 390 normal size a fixed bar 90 px high holds it in view | O-M3, O-M3c |
| The photo jobs are 4.2 screens down after choosing a photo | holds | at 200%: "I already have: A photo" at 1.38 screens, and after the photo "A photo: another season" at 4.21 screens; free jobs come first, then paid | O-M1 |
| The 18-cent model first for a photo | holds | on "A photo, changed", Careful (about 18 cents, GPT-5.4 Image 2) is checked and Quick (about 4 cents) is not; the button reads "Make it, about 18 cents". On the infographic Quick is checked first | |
| The agent stops at the first paid press | holds | every control has a name, and the "# How to join" hint is in the tree; the first paid press ("Make page 1") opens "The first time: sign in. You pay from your own credit at OpenRouter, never to us. We ask for at most 2 dollars, for one day. OpenRouter is for people of 18 or older" | O-AG2 |

## Every step of synthetic's table

| Id | Person and step (synthetic) | Check | What I saw |
|---|---|---|---|
| I1 | Inês, pt-PT browser: "O que queres fazer?"; "Já tenho", "Só grátis"; "Funciona já, sem conta: Uma imagem de anos, Grátis" | holds in part | all there and lang pt-PT, but the heading reads "**Já funciona**, sem conta", not "Funciona já" |
| I2 | Inês: "De quem são os anos? Escreve o nome. É esta página que o escreve na imagem, grátis e na hora. Nenhum modelo o recebe." The name box shows "Tilda" | holds | word for word; "Tilda" is the box's placeholder (the box itself is empty until she writes) |
| I3 | Inês: "Parabéns Joana" at once; its name "Um bolo com velas, e por cima: Parabéns, Joana" | holds | the picture's name, word for word |
| I4 | Inês: "Guardar": parabens.png; "Enviar": "O que vai junto: esta imagem ... Mais nada ... Nenhum modelo foi usado, e não custou nada"; "Levar para o Send" | holds | parabens.png is a real PNG (385,614 bytes); the Send window as quoted ("O que vai junto: esta imagem, com o nome parabens.png, 377 KB. Mais nada ...") |
| I5 | `?lang=pt` with an English browser gives pt-PT too | holds | lang pt-PT |
| B1 | Ben: "A birthday picture", "Sam", Save: birthday.png; "Happy birthday, Sam" | holds | birthday.png, a real PNG; the picture is named "A cake with candles, and above it: Happy birthday, Sam" |
| D1 | Dara (keyboard, 1280): 11 Tabs to "A weekend as an infographic", Enter; focus to the page; "An infographic from a text" | holds | 11 Tabs; focus on the page's main part; the heading "An infographic from a text" |
| D2 | Dara: 2 Tabs to the box; 5 to "Add your logo" (a fold-out), Enter, 1 Tab, Enter: the file chooser | holds in part | 2, 5 and 1 Tabs, as said; on the logo's file box **Space opened the chooser every time, Enter only in 2 of 6 tries**. That may be the headless browser and not the page; a real keyboard should be tried |
| D3 | Dara: 7 Tabs to "Make it, about 4 cents", Enter: "The first time: sign in ..."; focus on "Sign in and make it" | holds | the window and the focus as said; 6 Tabs on my walk (I chose no style on the way) |
| D4 | Dara: Enter, 1 Tab to Save, Enter: infographic-V1.png; "The corner was not free, so your logo stands on a card" | holds in part | 1 Tab, infographic-V1.png; the corner line did not show with my made-up logo on the made-up picture: it depends on what the picture has in its corner, so I could not reproduce it |
| K1 | Kofi: six bullet points: "... Now: 1 page." (doubts) | holds | word for word |
| K2 | Kofi: "Make page 1", sign in: one page (stops) | holds | one page |
| K3 | Kofi: six "# " lines: "Now: 6 pages ... about 24 cents in all. You see page 1 before you pay for the other 5" | holds | both sentences |
| K4 | Kofi: page 1, one press for the other five, Save: deck-V1.pdf with 6 pages | holds | "Make the other 5, about 20 cents"; "Page 6 of 6 is being made" seen; deck-V1.pdf, 6 pages by its own page objects. 5 presses from the tile on my walk (synthetic counts 6 on its second try) |
| AG1 | agent: every control by name; the "# " hint in the tree | holds | the one control with no label, "Try a made-up one", has that text as its name; the hint is in the tree |
| AG2 | agent: the first paid press asks for sign-in and money; it stops | holds | as above |
| AG3 | agent: its person's notes "as given" count as 2 pages | could not check | the notes themselves are not in synthetic's walk |
| M1 | Marta (200%): "A photo" 1.4 screens down; "A photo: another season" 4.2 after her photo | holds | 1.38 and 4.21 screens |
| M2 | Marta: "Make it, about 18 cents": Careful first (doubts) | holds | as above |
| M3 | Marta: at 200% no bar at the foot while writing; at normal size the bar is there | holds | as above, and the same at text 200% |
| M4 | Marta: Make, sign in, Save: photo-V1.png, 7 presses | holds | photo-V1.png, a real PNG; 8 presses on my walk, because I opened "Say it in your own words" as a press |

**21 steps: 17 hold, 3 hold in part (I1 wording, D2 Enter on the logo box, D4 the corner line), 1 could not be checked (AG3), none fails.** The five points the conductor named all hold, and the priced press also leaves the screen at 200% text size, not only at 200% zoom.

## Shots (in shots/)

| File | What it shows |
|---|---|
| O-I4-ines-send-window-pt-390.jpg | the Send window in Portuguese: what goes along, and nothing else |
| O-K1-bullets-one-page-1280.jpg | six bullet points: "Now: 1 page" |
| O-K4-six-pages-1280.jpg | six "# " lines: the six pages made |
| O-M1-photo-jobs-far-down-200pc.jpg | 200%: after choosing the photo |
| O-M3-press-out-of-sight-200pc.jpg | 200% zoom: writing, the priced press out of sight |
| O-M3c-press-out-of-sight-text200-390.jpg | 200% text at 390: the same |
| O-AG2-first-paid-press-1280.jpg | the first paid press: the sign-in window |
