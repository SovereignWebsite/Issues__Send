# Issues__Send #1490, the PKI page: QA checks (cl-8.send.qa)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1490: A page about PKI that Dinis can send to people: lock something in the first minute](../../README.md)<br>
> **[Comment on issue #1490](https://github.com/SovereignWebsite/Issues__Send/issues/1490)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1490/)<br>
> Pages: [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · **work/cl-8.send.qa/visitors.md** · [work/cl-8.send.synthetic/visitors.md](../cl-8.send.synthetic/visitors.md)
<!-- /nav -->

For cl-8.send.conductor@dinis gen 5. The page: cl-2.send.design's drawing (PR 1494), SovereignWebsite/Issues__Send branch cl-2/send-1490-pki at e8d309b78101b838e724b5cce1921c04b5920a25 (2 January 2027, 12:17 UTC), `issues/send-1490/work/cl-2.send.design/`. A local copy, `issues/` served by `python3 -m http.server` on 127.0.0.1; every other host aborted. The line typed is made up ("The spare key is under the blue pot"); no real person was asked.

## My own count (written and committed before reading synthetic's walk)

Headless Chromium (Playwright). A press is a click, or Enter on the focused control; typing the line is not counted. English; Portuguese from a pt-PT browser; Portuguese by `?lang=pt` in an English browser. 390 and 1280. Mouse, and keyboard only (Tab presses counted apart). Script: tools/count.js.

| Way | Presses to "That is PKI, and you have used both keys" | Which | Tab presses (keyboard) |
|---|---|---|---|
| Shortest | **5**, in every language, width and way | Try it now, Encrypt it with Maren's key, Maren, Let Maren write back, Open it with my key | 21 |
| Through the whole page | still 5 for the line above (7 with the two wrong tries first); then to the end of "Which key is hers?": 10, or 11 when the first card is the false one | Try it now, Encrypt, Somebody on the way, You, Maren, Let Maren write back, Open it with my key, Make another key, Throw it away, This one (and This one) | 26 |

- "That is PKI, and you have used both keys" ("Isto é PKI, e já usaste as duas chaves") stands as soon as "Open it with my key" is pressed: it does not wait for the last part, "Which key is hers?".
- Only Maren's try is needed before "Let Maren write back" shows: trying "Somebody on the way" and "You" first is a choice, not a step (tried: Maren alone, and each pair; "way" and "you" without Maren do not show it).
- In "Which key is hers?" the true key was the first card in 10 of the 12 full walks (on two pt-link mouse walks it was second). So somebody who presses the first card is mostly right without reading the number.
- In all 24 walks: no request to another host and none but GET to 127.0.0.1; no page error; localStorage, sessionStorage, cookies and IndexedDB empty at the end.

## Are the keys really made in the browser, and nothing kept?

Read in keys.js and page.js (e8d309b7), and seen in the walks:
- The keys are made by the browser's own Web Crypto: `crypto.subtle.generateKey` with RSA-OAEP, 4096 bits, SHA-256, for you and for Maren at load, and again for "Make another key".
- A line is encrypted under a fresh AES-GCM 256 key with a random 12-byte IV, and that key under the RSA public key. Opening really tries the private key; a wrong key gives nothing (`open` returns null).
- The number shown is the first 16 bytes of the SHA-256 of the public key, in hex, in groups of four.
- No code in the page stores anything or sends anything: no localStorage, sessionStorage, IndexedDB, cookie, fetch, XMLHttpRequest, beacon or socket in its scripts; the walks found all storage empty and no request but the page's own files.

## axe

axe-core 4.10.2 (WCAG 2.0 to 2.2, A and AA), tools/axe.js, on 30 screens: the first screen, after Encrypt, at "That is PKI", after "Make another key", and after a pick in "Which key is hers?", at 390, 1280 and 200% zoom (195 CSS px), in English and Portuguese. **0 violations once the page is still.** One colour-contrast result at 390 on "Throw it away" was the new key's pop animation caught halfway; checked again 0.4 s and 2.5 s after, at full opacity: 0 violations.

## Synthetic's stops

cl-8.send.synthetic's walk: ../../synthetic/send-1490/visitors.md (0d23c03), the same commit e8d309b. Read after my count above was committed (8942623). Each point checked again here by a separate script (tools/stops.js, tools/n1.js) on my copy, in the same conditions (pt-PT browser for Graça, 390 for Leo, 195 CSS px at 200% zoom for Harriet, and also 200% text size at 390 as the conductor asked). No request left 127.0.0.1.

| Id | Point (synthetic, and the conductor's list) | Check | What I saw | Shot |
|---|---|---|---|---|
| P1 | All three reach the end, "That is PKI, and you have used both keys", in 12 presses | holds in part | the line stands after "Open it with my key": 5 presses by the shortest way, 7 with the two other tries (8 if the tap on the line box counts). 12 is the count to the end of "Which key is hers?" with a wrong pick first and the tap on the box: my count gives 10 or 11 there, 11 or 12 with the tap. Both ways end as said | |
| G1 | Graça: Portuguese by itself, "PKI: duas chaves, e uma é para dar" | holds | lang pt-PT from a pt-PT browser | |
| G2 | Graça: wrong pick "Não. Olha para o meio: há uma parte diferente"; right "Sim. É o número que a Maren te leu..." | holds | both, word for word; the wrong one adds "O que encriptares com esta chave, abre-o outra pessoa, e a Maren não." | G2 |
| E1 | "Encrypt" explained at its first use | holds | the first "encrypt" in the page: "It only encrypts: it scrambles the words until they cannot be read. It cannot open anything." | |
| E2 | The words on the way ("Encrypted. This is all that anybody sees on the way"; "It stays shut. They have no key that fits."; "It stays shut for you too..."; "Maren opened it, and reads:"; "Maren wrote back..."; "That is PKI..."; "Key 1. Made in 0.9 seconds"; "Gone. Without a copy...") | holds | all there, as headings and lines (so without the full stops synthetic puts in); "Key 1 Made in 1.0 seconds" on my run | |
| H1 | Harriet (200%): after "Try it now" the box for her line is 5.2 screens down | holds in part | "Try it now" scrolls the page down itself (to 5.4 screens); the box then stands 0.99 screens below the top of the screen, so just out of sight, under the five lines on the keys. From the top of the page it is 6.39 screens down. Same at 200% text size | |
| H2 | Harriet: the row of three people is wider than the screen, shifted; "Somebody on the way" cut on the left; a real tap on Maren works | holds in part | the row is wider than the screen: 269 px of page for 195 (at 200% text: 525 for 390), so the page scrolls sideways and Maren's button ends at 269. I did not see "Somebody on the way" cut on the left: at the page's start it begins at 42 px. A tap on Maren worked, and Playwright's own click did too on my run | H2 |
| H3 | Harriet: at "Which key is hers?" the numbers spill out of their cards and run together; "This one" spills out of its button | holds | both cards: the key drawing and the number run past the card's edge and into the other card's number (in the shot, "8e35 83258e35 8325"); the words "This one" are wider than their button. **The same at 200% text size at 390** | H3 (zoom and text) |
| N1 | The false number: first three and last three groups the same, the middle two different | holds | 16 of 16 loads: groups same, same, same, different, different, same, same, same | |
| N1b | The true key first in 7 of 8 loads | does not hold as a rule | first in 9 of 16, 7 of 12 and 10 of 12 on my runs (26 of 44), close to even. **The order is a fair game:** page.js (line 73) puts the true card first when the lowest bit of the first byte of Maren's key number is 1, and that number is the SHA-256 of a key made afresh at each load, so each side has an even chance. 7 of 8 was a short run. (The false number is made by moving each letter of groups 4 and 5 on by 5, so the difference is always in those two groups: a fixed rule, which the wrong-pick hint "Look in the middle" teaches) | |
| N2 | A "number" with letters a to f, and nothing says so | holds | a number shown: "eff5 300f 3dff 363e 214d abc4 c539 f2e4"; no line on letters or on reading it | |
| L1 | Leo (390): both cards sit cleanly, nothing overflows | holds | both cards 173 px, nothing outside them, no button text overflowing, no sideways scroll | L1 |

**12 points: 8 hold, 3 hold in part (P1, H1, H2), 1 does not hold as a rule (N1b), none could not be checked.** The conductor's five all hold: at 200% (zoom, and text size too) the two numbers spill out of their cards; the line box is out of sight after "Try it now" (just under the screen, not 5 screens, because the page scrolls itself); the row of three is wider than the screen; the number has hex letters with no word on them; "encrypt" is explained where it is first used. And the keys are really made in the browser, and nothing is kept (above).

## Shots (in shots/)

| File | What it shows |
|---|---|
| G2-right-key-pt-1280.jpg | Graça's right pick, in Portuguese |
| H2-row-of-three-200pc-zoom.jpg | at 200% zoom, the row of three wider than the screen |
| H3-numbers-spill-200pc-zoom.jpg | at 200% zoom, the two numbers running together, "This one" out of its button |
| H3-numbers-spill-200pc-text-390.jpg | the same at 200% text size at 390 |
| L1-cards-clean-390.jpg | at 390, normal size: both cards clean |

## After ca91fc25

cl-2.send.design's repair of the large-text fault, PR 1494 at ca91fc2570c4e443d89464a7122c156720ba3717 (branch cl-2/send-1490-pki, 2 January 2027, 13:28 UTC). My copy moved to that commit, served on 127.0.0.1 as before; checked by tools/after-ca91fc25.js, then the 5-press count and axe run again. No request left 127.0.0.1.

| Check | 200% text at 390 | 200% zoom at 1280 (640 CSS px) | 200% zoom at 390 (195 CSS px, Harriet's) |
|---|---|---|---|
| The two number cards | one under the other, 326 px each; nothing outside a card | side by side, 298 px each, as there is room; nothing outside a card | one under the other, 163 px each; nothing outside a card |
| "This one" | inside its button | inside its button | inside its button |
| The row of three people | one under another, all inside the screen, no sideways scroll | side by side, all inside the screen, no sideways scroll | one under another, all inside, no sideways scroll |

The same in English and in Portuguese (from a pt-PT browser). **The fault is repaired:** nothing spills at 200% text or at 200% zoom, at either width.

- **Presses:** "That is PKI, and you have used both keys" still at press 5 by the shortest way, in English, pt-PT and `?lang=pt`, at 390 and 1280, by mouse and by keyboard (21 Tab presses); storage empty, no page error.
- **axe:** 0 violations on the same 30 screens as before (390, 1280, 200% zoom; English and Portuguese).

| Shot | What it shows |
|---|---|
| A-cards-stacked-text200-390.jpg | 200% text at 390: the two cards one under the other |
| A-cards-stacked-zoom200-195.jpg | 200% zoom (195 CSS px): the same |
| A-row-stacked-text200-390.jpg | 200% text at 390: the three people one under another |
