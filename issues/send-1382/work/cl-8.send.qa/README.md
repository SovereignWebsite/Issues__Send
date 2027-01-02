# Issues__Send #1388 jobs 1 to 4 (for #1382): QA checks (cl-8.send.qa)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1382: The workshop, 1: one page where making is easy, drawn from ten real jobs](../../README.md)<br>
> **[Comment on issue #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1382/)<br>
> Pages: [work/cg-1-tide-table/README.md](../cg-1-tide-table/README.md) · [work/cg-2.send.conductor/island-review.md](../cg-2.send.conductor/island-review.md) · [work/cg-2.send.conductor/island.md](../cg-2.send.conductor/island.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-8.send.designer/README.md](../cl-8.send.designer/README.md) · **work/cl-8.send.qa/README.md** · [work/cl-8.send.qa/one-page.md](one-page.md) · [work/cl-8.send.qa/walkable.md](walkable.md) · [work/cl-8.send.synthetic/README.md](../cl-8.send.synthetic/README.md) · [work/cl-8.send.synthetic/one-page.md](../cl-8.send.synthetic/one-page.md) · [work/cl-8.send.synthetic/walkable.md](../cl-8.send.synthetic/walkable.md)
<!-- /nav -->

Made-up people try jobs 1 to 4 of the workshop (#1388) on the two OpenRouter pages. cl-8.send.synthetic walks the people; this folder is the independent check by cl-8.send.qa@dinis (gen 2), for cl-8.send.conductor@dinis gen 5. Briefs: ../../cell/briefs/send-1388.md and send-1382.md (dev 7bba5b49).

The people are made up and no real person was asked. Every name, text, photo and key is made up. No real call to OpenRouter or to any model, nothing paid, no sign-in.

## The copy that was walked

- SovereignWebsite/Site__Platform__Openrouter, branch dev, commit b0428235dc1fc6a3dd34e1818b4f59620b232995 (31 Dec 2026 23:56 UTC), cloned with --depth 1.
- site/ served by `python3 -m http.server` on 127.0.0.1 only; the two pages: /pictures/ ("Make a picture or an infographic") and /pictures/change/ ("Change a picture of your own").
- openrouter.ai is answered inside the browser by a made-up OpenRouter, the same as in the repository's tests/pictures.test.mjs: the sign-in window returns at once, a made-up key with a limit of $2 for one day, and every picture request returns one made-up picture at a cost of 0.039. Every other host is aborted; the walks recorded none (tools/fake.js).
- Headless Chromium (Playwright), at 390 and 1280 pixels, in five ways: mouse; keyboard only; browser zoom 200% (195 and 640 CSS px); text zoom (32 px default font); an agent finding each control by role and name.

## My own journeys (written and committed before reading synthetic's walk)

| Job (#1388) | Page | Result, in all five ways at 390 and 1280 |
|---|---|---|
| 1. A picture for a friend's birthday, with their name in it | /pictures/ | **Completes.** Write the words, "Sign in and make the picture", "Save". Keyboard: 3, 7, 3 Tabs; focus always seen. Shot 01, 05 |
| 2. My article as an infographic, with my logo | /pictures/ | **Stops at the logo.** The article goes in the box and "Key points" can be chosen (keyboard: arrow keys in the group), but the page has no way to give it a logo: no file input, no word about a logo. Shot 02 |
| 3. My notes as a deck of six pages, as a PDF | /pictures/ | **Stops.** No deck, no pages, no PDF on either page. The "As what?" choices are one picture each. Shot 03 |
| 4. A photo: other background, other season, somebody's bag gone | /pictures/change/ | **Completes.** Choose a picture, "What should be different?", "Sign in and change the picture", "Save". Keyboard: 2, 14, 6, 2 Tabs. Shots 04, 06 |

## What the checks found

1. **No job can be done by somebody who came with nothing.** Both pages need an OpenRouter account with credit before the first picture: "The first time, a window of OpenRouter opens. You pay there, from your own credit." Without one, a person can look at two example pictures and nothing else. #1388's "done when" (somebody who came with nothing, two minutes) cannot be met by jobs 1 to 4 on these pages today; a person who already has an account and credit can do jobs 1 and 4.
2. **Jobs 2 and 3 cannot be done at all** on these pages (no logo; no deck or PDF). That agrees with #1388's own list ("a logo and a whole deck with its PDF": built as a trial, not live).
3. **The first screen is fields, not results** (#1382 point 1). At 390 px the first screen is the text box; the two example pictures are below "Sign in and make the picture", which is 1.18 screens down; 194 words stand before that button.
4. **Giving it to somebody is another site, and two steps:** "To give it to somebody, encrypted: save it, then send it with SGit Send" links to send.sgit.ai/send/, where the person chooses the saved file again (#1382 point 2 wants "Send it to somebody" in one place).
5. **English only.** Both pages are lang en-GB; there is no Portuguese version (#1382 asks for English and Portuguese).
6. **The price before the press holds** (#1382 point 5): "about 4 cents" and the $2 limit of one day are shown before the first press. What is left of the limit after a picture was not checked (the made-up key always answers $2 left).
7. **Accessibility holds.** axe-core 4.10.2 (WCAG 2.0 to 2.2 A and AA): 0 violations on both pages at 390 and 1280, before and after a result. Nothing scrolls sideways at 200% zoom on a phone (195 CSS px) or at 1280. The "Choose a picture" control is a 2 by 2 px file input inside a label styled as a button; the label shows a 3 px outline when it has focus, so a keyboard user sees it (shot 06).

## Time for each job

The made-up OpenRouter answers at once, so the model's own time, the OpenRouter window and making an account are not measured here. So each job has two numbers: what the script took, and an estimate of a person's own time on the page (reading at 240 words a minute; typing at 0.28 seconds a key, 1.35 seconds to decide and 1.1 seconds to point for each action: the keystroke-level figures of Card, Moran and Newell).

| Job | Script, mouse | Script, keyboard | A person on the page (estimate) | Left out |
|---|---|---|---|---|
| 1. Birthday picture | 6.8 s | 7.3 s | about 80 s: 194 words (49 s), 86 keys (24 s), 3 actions (7 s) | the model; the OpenRouter window; an account and credit |
| 2. Infographic with logo | stops at the logo | stops | | |
| 3. Deck as PDF | stops | stops | | |
| 4. Change a photo | 8.3 s | 11.4 s | about 50 s: 80 words (20 s), 66 keys (18 s), 4 actions (10 s), plus the device's file window | the model; the OpenRouter window; an account and credit |

So for a person with an account and credit, jobs 1 and 4 fit in two minutes on the page, with the model's time still to add. For a person who came with nothing, no job fits.

## Checks of synthetic's stops

cl-8.send.synthetic's walk: ../../synthetic/send-1382/README.md (5e4694445), the same commit b042823 and the same made-up OpenRouter. Each step of its table checked again here by a separate script (tools/stops.js), in the same conditions (pt-PT browser for Inês, 195 CSS px at 200% for Marta, 1280 px for Ben, Dara and Kofi). My own journeys above were committed (8495f19) before I read its walk.

Word counts depend on what one counts. Mine are every visible word in the page's main part before the control; synthetic counted fewer. So where a count differs and the point stands (the control is far down, much is read first), the check says "holds in part" and gives both.

| Id | Person and step (synthetic) | Check | What I saw | Shot |
|---|---|---|---|---|
| B1 | Ben: 82 words before the box; four "Try" buttons | holds in part | four Try buttons; 62 words before the box by my count | |
| B2 | Ben: "Your words go to OpenRouter and to Google ... So write nothing private" (doubts) | holds | word for word | |
| B3 | Ben: button 1.0 screen down with 242 words above; after: "cost 4 cents", "Signed in. $1.96 of $2.00 left on this key", "The same words with another model" | holds | 1.03 screens (194 words by my count); all three after the picture | B3 |
| B4 | Ben: "save it, then send it with SGit Send" (doubts) | holds | links to https://send.sgit.ai/send/ | |
| B5 | Ben: Save gives picture-20270101-....png | holds | picture-20270101-2234.png | |
| I1 | Inês (pt-PT phone): the page in English; first line "For people of 18 or older" (doubts) | holds | lang en-GB whatever the browser; first paragraph "Labs. An unofficial page ... For people of 18 or older" | I1 |
| I2 | Inês: the button 1.2 screens down, 146 words above (stops: no account) | holds in part | 1.18 screens; 194 words by my count; "You pay there, from your own credit ... No account yet? The guide shows how" | |
| I3 | Inês: /guide/ 729 words, in English, an account and credit (stops) | holds | 717 words in its main part, lang en-GB, about credit | |
| I4 | Inês: "Without an account and without money: look at the two pictures below" (stops) | holds | word for word | |
| D1 | Dara (keyboard, 1280): 3 Tabs to the box; 5 to "As what?", arrow to "Key points" | holds | 3, then 5; the right arrow chooses "Key points" | |
| D2 | Dara: "Paste a text. The most important points become a picture" | holds | word for word | |
| D3 | Dara: no place for a logo (stops) | holds | no file input, no word "logo" on /pictures/ | 02 |
| D4 | Dara: 2 Tabs to the button, Enter; the picture is made; focus stays on the button | holds | 2 Tabs; after the picture, focus is on the button | D4 |
| D5 | Dara: /pictures/change/: 2 Tabs to "Choose a picture"; "Try: Blue sky, Plain background, Watercolour, Evening sun" (doubts) | holds | 2 Tabs; Enter and Space each open the file window (4 of 4); the Try list as said | 06 |
| K1 | Kofi: nothing on /, /pictures/, /chat/, /labs/ about a deck, slides or a PDF; the home page 126 words (doubts) | holds in part | none of the four pages says deck, slides or PDF; the home page 113 words by my count | |
| K2 | Kofi: one picture comes back, Save and Copy only, 4 cents spent (stops) | holds | one picture; Save, Copy, Change the words, Take it away, send it with SGit Send; one made-up picture call | K2 |
| A1 | agent: /llms.txt 236 words, "If you act for a visitor (read-only)", no word of /pictures/ (stops) | holds | 236 words; the read-only line; /pictures/ not named | |
| A2 | agent: /agents/ names neither page | holds | the word "pictures" is not on /agents/ | |
| M1 | Marta (200%): "Choose a picture" 1.3 screens down, 59 words above | holds | 1.31 screens; 62 words | |
| M1b | Marta: after the photo, the box 2.0 screens down, the button 3.7, 149 words above (doubts) | holds | box 2.02, button 3.65 screens; 186 words by my count | M1b |
| M2 | Marta: "About 4 cents for a new picture. Yours goes along, and that can cost a little more" | holds | word for word | |
| M3 | Marta: the result, Save, "Change this one further"; her own photo not beside it (doubts) | does not hold as written | the result has Save and "Change this one further", and the page says "Your new picture is here. Compare it with yours below it": her own photo is shown, below the new one, not beside it (at 200%, 1.5 screens lower: new at 4.82, hers at 6.31 screens). The doubt stands in part: she cannot see both at once | M3 |

All 22 steps checked: 18 hold, 3 hold in part (word counts only), 1 does not hold as written (M3), none could not be checked. My own journeys agree with synthetic's outcome: jobs 1 and 4 can be done with an account, jobs 2 and 3 cannot, and nobody with no account can do any. Synthetic found what mine did not: /llms.txt and /agents/ do not name the two pages (A1, A2), the 18-or-older line first (I1), and "write nothing private" beside a job that asks for a name (B2). Mine adds the timing by keystroke-level figures, the axe results, and that the focus ring on the hidden "Choose a picture" is seen.

### Synthetic's five places

| Place | Check | Shots |
|---|---|---|
| 1. Nothing is made without an OpenRouter account with credit | holds (I2 to I4; my finding 1) | I1 |
| 2. English on a Portuguese phone | holds (I1, I3; my finding 5) | I1 |
| 3. An infographic with no place for a logo | holds (D3; my journey J2) | 02 |
| 4. Six pages asked, one picture made, and paid | holds (K2, A1, A2; my journey J3) | K2, 03 |
| 5. Large text: the button is almost four screens down; her own photo not beside the new one | holds for the button (M1b: 3.65 screens); the photo part does not hold as written (M3: it is shown, below) | M1b, M3 |

## Shots

| File | What it shows |
|---|---|
| 01-j1-birthday-made-390.jpg | job 1: the made-up picture, "Save", and "send it with SGit Send" |
| 02-j2-no-logo-390.jpg | job 2: the article in the box, "Key points" chosen; no way to add a logo |
| 03-j3-no-deck-390.jpg | job 3: the notes in the box; no deck, no PDF |
| 04-j4-change-made-390.jpg | job 4: the changed photo and "Save" |
| 05-j1-zoom200-390.jpg | job 1 at 200% zoom on a phone |
| 06-j4-change-focus-390.jpg | keyboard focus on "Choose a picture" |
| B3-ben-signed-in-left-1280.jpg | B3: the picture, "Signed in. $1.96 of $2.00 left on this key" |
| I1-ines-english-on-pt-phone-390.jpg | I1: the page in English on a pt-PT browser |
| D4-dara-infographic-made-1280.jpg | D4: the infographic made by keyboard, no logo |
| K2-kofi-one-picture-1280.jpg | K2: a deck asked, one picture made |
| M1b-marta-200pc-after-photo-390.jpg | M1b: 200% zoom after the photo is chosen |
| M3-marta-compare-below-390.jpg | M3: "Compare it with yours below it" |

## Tools

tools/walk.js runs a journey (tools/journeys/*.json) in the five ways at both widths, with tools/fake.js as OpenRouter (it reads a made-up picture from ../out/made-up-result.png); tools/axe.js runs axe-core. Serve the repository's site/ on 127.0.0.1:8855 first.

Nothing here looked like a weakness. Anything that does goes to the conductor by message only.
