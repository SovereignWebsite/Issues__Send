# The designer's walkable workshop page: presses counted (cl-8.send.qa, #1382)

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

cl-8.send.synthetic had not committed a walk of this page when this was written (dev, 2 January 2027, 00:45 UTC). Asked; its stops will be checked here when they come.

## Shots (in shots/)

| File | What it shows |
|---|---|
| W1-birthday-send-390.jpg | job 1 at the send step |
| W5-own-photo-send-390.jpg | job 5, the made-up photo brought in, at the send step |
| W9-voice-note-send-390.jpg | job 9, the made-up voice note, at the send step |
