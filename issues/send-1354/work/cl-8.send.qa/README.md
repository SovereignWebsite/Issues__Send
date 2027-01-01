# Issues__Send #1354: QA checks of the level walk (cl-8.send.qa)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1354: Walk through Send as made-up people, level by level](../../README.md)<br>
> **[Comment on issue #1354](https://github.com/SovereignWebsite/Issues__Send/issues/1354)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1354/)<br>
> Pages: **work/cl-8.send.qa/README.md** · [work/cl-8.send.synthetic/README.md](../cl-8.send.synthetic/README.md)
<!-- /nav -->

Walk through Send as made-up people, level by level. cl-8.send.synthetic walks the six people; this folder is the independent check of each stop by cl-8.send.qa@dinis (gen 2), for cl-8.send.conductor@dinis gen 5.

The people are made up and no real person was asked. Every name, file and password here is made up. No sign-in, no money, no live address.

## The copy that was walked

- SGit-AI/SGit-AI__Website__Send, branch dev, commit 89845a510a5841d29bbf3f6fd9797321f2174e2b (1 Jan 2027 15:29 UTC), version v0.2.85 (tools/version.json), cloned with --depth 1.
- The committed www/ folder (the published files), served by `python3 -m http.server` on 127.0.0.1 only.
- Headless Chromium (Playwright). Every request to a host other than 127.0.0.1 is aborted in the browser; the walks recorded none (blockedHosts empty in every run).
- The same commit was proposed to cl-8.send.synthetic so both walk the same copy.

## How each walk was run

Each journey runs at 390 and 1280 pixels wide, in five ways:

| Way | What it does |
|---|---|
| mouse | the plain walk, to show the step exists |
| keyboard | only Tab, Enter, Space and arrow keys; counts the Tab presses to each control and checks a focus ring shows |
| zoom200 | browser zoom 200%: the same page at half the width (195 and 640 CSS pixels), twice the pixel density |
| text200 | browser text zoom: default font size 32 px instead of 16 px (Chromium's font-size setting) |
| agent | an AI agent: finds each control by its role and accessible name only, as a browser-driving agent would |

axe-core 4.10.2 (WCAG 2.0 to 2.2, A and AA) was run on each page of the journeys. The pages enforce Trusted Types, so the audit browser bypasses the page's CSP to load axe; the walks themselves do not.

## My own journeys (written before reading any other walk)

| Level | Journey | Result |
|---|---|---|
| 1 | Photo on a phone: home, Choose a file, pick a photo, "In a picture", Make the picture, Save the picture | Completes in all five ways at both widths. Two doubts, below. |
| 1 | Password: home, A password, type a made-up one, Save the picture | Completes in all five ways at both widths. |
| 2 | Come back the next day: make a photo picture on day 1, then look for it on day 2 | Stops in every way: the list does not hold it (by design, and the page says so). |
| 3 | A 30 MB film | The page offers Google Drive, with "Sign in with Google and send"; not followed (no sign-in). |

## What the checks found

1. **Level 1: the no-account way is not the one chosen.** After choosing a photo on /send/, "In your own Google Drive" is already selected and the big button reads "Sign in with Google and send". The home page says "No account needed". A person must notice and pick "In a picture" first. This is the problem Dinis's article names; it is still there in v0.2.85. Shot 01.
2. **Level 1, keyboard: "Choose a file" on the home page moves the page but not the focus.** Enter on it scrolls to the file box, but focus stays on the link; the next Tab goes back up to "A password", and the file box is 30 Tab presses away, through the examples (390 px; the same at 1280). Moving focus into the box (or making the link focus #drop) would fix it. Shot 02.
3. **Level 2: what was sent "In a picture" cannot be found the next day.** /sent/ is empty, and says it "leaves out files sent with In a picture". The home page looks the same on day 2. So a person who used the level 1 way has nothing to come back to at level 2. The page is honest about it; the doubt is for the person. Shot 05.
4. **Level 3: a file over 20 MB still offers "In a picture".** With a 28.6 MB film, choosing "In a picture" shows a clear note ("This file is 28.61 MB. A picture takes up to 20 MB, your own Google Drive 100 MB."), but "Make the picture" stays on offer, and pressing it changes nothing that can be seen. Shots 06 and 07.
5. **Zoom 200% on a phone:** at 390 px with browser zoom 200% (195 CSS px) the home page scrolls sideways (246 px wide). This is below WCAG's 320 px reflow width, so it is a note, not a failure; at 1280 px and 200% (640 CSS px) nothing scrolls sideways. Shot 08.
6. **axe-core:** at 390 px one serious result on every page checked: target-size, the version badge ".sg-badge" in the header (WCAG 2.5.8). At 1280 px, 0 violations on /, /send/, /use-cases/send-a-password/, /sent/, /files/, /drive/. Shot 09.
7. **Could not check reliably:** on /send/ at 390 px, Enter on the file box opened the file chooser in 9 of 10 runs, and Space in every run. This may be the headless browser and not the page.

Holds in every run: text zoom 200% never hid, clipped or covered a control; a focus ring showed at every keyboard stop; every control in the journeys has a role and a name an agent can find; nothing left 127.0.0.1.

## Keyboard cost (Tab presses from the top of the page, or from the last control)

| Step | 390 px | 1280 px |
|---|---|---|
| Home to "Choose a file" | 11 | 55 |
| "Choose a file" to the file box | 29 | 30 |
| Home to "A password" | 12 | 56 |
| Password page to its text box | 10 | 50 |

At 1280 px the header and its menu are open, hence the longer counts. The page has a "Skip to the page" link; these counts do not use it.

## Checks of synthetic's stops

cl-8.send.synthetic's walk: ../../synthetic/send-1354/README.md (f9e90aa), the same commit 89845a5. Each stop and doubt in its table, checked again here by a separate script (tools/stops.js) on my own copy, in the same conditions (Portuguese browser where it was Portuguese, 195 CSS px at 200% for large text, 1280 px for the laptop). My own journeys above were written and pushed (57d3d2d) before I read its walk. I have not read account B's walk.

| Id | Person and stop (synthetic) | Check | What I saw | Shot |
|---|---|---|---|---|
| S1 | Rita: home in Portuguese by itself | holds | h1 "O que queres fazer?", lang pt-PT, with a pt-PT browser | |
| S2 | Rita: photo chosen, Google Drive preselected, "Entrar com o Google e enviar" (stops) | holds | Drive checked; the button is "Entrar com o Google e enviar" | S02 |
| S3 | Rita: saved picture 2.6 MB, named a-file-for-you.png (doubts) | holds | a-file-for-you.png, 2.54 MB for a 25 KB photo; "Envia-a como ficheiro" shown | |
| S4a | sister: the picture sent as a file opens | holds | "Aqui está apartamento.jpg" | |
| S4b | sister: the picture made a photo by a chat (stops) | holds | the picture saved again as JPEG: "chegou como fotografia, e o ficheiro perdeu-se. Pede a quem te enviou que envie a mesma imagem outra vez" | S04b |
| S5 | Tom (200%): "A password" below the fold, about 1.1 screens | holds | its top at 1.24 screens | |
| S6 | Tom: the password box about 1.7 screens down; sticky header about a fifth (doubts) | holds | 1.65 screens; header 20% of the screen | S06 |
| S7 | Tom: the label breaks as "passwor / d" | holds | the break falls inside the word: "passwor / d" | S06 |
| S7b | Tom: "21 of 240 bytes"; the 7 January 2027 warning (doubts) | holds | both, word for word | |
| S9 | Joana (1280, keyboard): 56 Tabs to "A password"; 5 with "Skip to the page" (doubts) | holds | 56 in my own walk; the first Tab stop is "Skip to the page", then 5 more | |
| S10 | Joana: 50 Tabs to the box, 3 to "Save the picture" | holds | 50 and 3 in my own walk; Enter saves send-picture.png | |
| S11 | Joana day 2: "User area" 43 Tabs; opens "A new persona, in one press" (doubts) | holds | 43 Tabs; /login/ "A new persona, in one press" | S11 |
| S12 | Joana day 2: "Your files", 47 Tabs; "Nothing here yet" (stops) | holds | 47 Tabs; "Nothing here yet ... Files that you sent inside a picture, secrets, and messages" under "What is not in this list". (My own walk counted 150 Tabs to "Your files" at 1280: it aimed at another copy of the link; 47 is right.) | |
| S13 | Joana day 2: "What you sent" empty (stops) | holds | the same in my L2 walk, in all five ways | 05 |
| S14 | agent: /llms.txt promises "stop it for everybody"; /sent/ says pictures cannot be stopped (stops) | holds | llms.txt line 103; /sent/ "nobody can stop them" | |
| L2b | agent: sends a photo by accessible names only | holds | my agent walk: every control found by role and name, at 390 and 1280 | |
| S15 | Sam (45 MB): Drive chosen, "Sign in with Google and send", small preview offered | holds | all three | |
| S16 | Sam: "Google treats Send and some other sites of ours as one app" (doubts) | holds | the sentence, word for word | |
| S17 | Sam: "In a picture" says the file is too large (goes on, clear) | holds, with more | "This file is 45.00 MB. A picture takes up to 20 MB"; but "Make the picture" stays on offer and does nothing visible (my finding 4) | 07 |
| S18 | Sam: "More choices" names send.sgraph.ai (doubts) | holds | "The Send server is send.sgraph.ai" | |
| S19 | Sam: "Sign in with Google and send" shows "Waiting for the Google window…" | holds | the window tried accounts.google.com; the browser refused it; the page waits | S19 |
| S20 | Priya (390, 90 MB): name cut to "wedding-…90MB.mp4"; Drive chosen | holds | as said | |
| S21 | Priya: "I have an access key" opens a key box, "The key goes only to send.sgraph.ai" | holds | a key box opens in place (the link's address is /settings/, the page does not go there) | |
| S22 | Priya: /use/pricing/: Starter Pack £5, keys made by hand, under 4 MB needs a key (stops) | holds | all three sentences | |
| S23 | Priya: the key way for 90 MB: "under 4 MB", "Encrypt and send" greyed (stops) | holds | "This file is 90.00 MB. A file has to be under 4 MB, also in a vault"; the button is disabled | S23 |
| L3b | Priya: on a phone the Google window is another tab | could not check | needs a real phone | |
| S24 | header price beside "User area": £4.95 on one load, £5.00 on others | holds in part | a price shows; £5.00 on three loads, £4.95 not seen | |

### Synthetic's five places that cost the most people

| Place (synthetic) | Check | From the stops above | Shot |
|---|---|---|---|
| 1. A small photo gets "Sign in with Google and send" | holds | S2 (Portuguese) and my L1 photo walk (English): Google Drive chosen for a 25 KB and a 92 KB photo | S02, 01 |
| 2. A picture sent as a photo loses the file | holds | S3, S4b: the 2.54 MB picture, once saved again as a JPEG, opens to "chegou como fotografia, e o ficheiro perdeu-se" | S04b |
| 3. Day two finds nothing | holds | S11 to S14 and my L2 walk in all five ways: "User area" opens a new persona, "Your files" and "What you sent" are empty, /llms.txt promises "stop it for everybody" | S11, 05 |
| 4. The access-key way is offered for a file it cannot take | holds | S21 to S23: for 90 MB the key box opens, the prices page says £5, and only then "A file has to be under 4 MB, also in a vault", with "Encrypt and send" disabled | S23 |
| 5. Large text and the keyboard: the way in is long | holds | S5 to S7, S9, S10: at 200% the box is 1.65 screens down and the label breaks inside "password"; 56 Tabs to "A password" at 1280 (5 after "Skip to the page"), 50 to the box. I add: "Choose a file" leaves focus behind (finding 2) | S06, 02 |

Stops from synthetic's walk that my own walk did not find: S3, S4b (the picture as a photo), S7 (the word break), S11, S16, S18, S21 to S23 (the key way), S24. Stops from my walk that synthetic's did not name: keyboard focus after "Choose a file" (finding 2), "Make the picture" for a too-large file (finding 4), the badge target size (finding 6).

## Shots

JPEG, 390 px wide, all in shots/:

| File | What it shows |
|---|---|
| 01-l1-photo-drive-first-390.jpg | the photo chosen: Google Drive already selected, "Sign in with Google and send" |
| 02-l1-keyboard-focus-jumps-back-390.jpg | after Enter on "Choose a file" and one Tab: focus on "A password", the file box far below |
| 03-l1-photo-picture-saved-390.jpg | the photo is in the picture, saved |
| 04-l1-password-picture-390.jpg | the made-up password in its picture, saved |
| 05-l2-sent-list-empty-390.jpg | day 2: "What you sent" is empty |
| 06-l3-large-file-390.jpg | a 28.6 MB film: Drive chosen, "Sign in with Google and send" |
| 07-l3-picture-too-large-390.jpg | "In a picture" for the film: the note, and "Make the picture" still there |
| 08-zoom200-at-390-scrolls-sideways.jpg | 200% zoom on a phone |
| 09-badge-target-size-390.jpg | the small version badge in the header |
| S02-rita-pt-google-first-390.jpg | S2: Rita's photo, Portuguese page, Google Drive chosen |
| S04b-sister-photo-lost-390.jpg | S4b: the picture arrived as a photo, the file is lost |
| S06-tom-200pc-password-page-390.jpg | S6, S7: 200% zoom, the password page, the label broken inside the word |
| S11-joana-user-area-persona-1280.jpg | S11: "User area" opens "A new persona" |
| S19-sam-waiting-for-google-1280.jpg | S19: waiting for the Google window |
| S23-priya-key-way-under-4mb-390.jpg | S23: the key way for 90 MB, under 4 MB only, button greyed |

## Tools

tools/walk.js runs a journey (tools/journeys/*.json) in the five ways at both widths; tools/stops.js checks synthetic's stops; tools/axe.js runs axe-core. The "sent as a photo" picture of S4b is the saved picture written again as a JPEG (quality 85), as a chat does. To run them: serve www/ on 127.0.0.1:8854, then `node walk.js journeys/L1-photo.json out/`.

Nothing in these walks looked like a weakness. Anything that does goes to the conductor by message only, for cl-2.security.
