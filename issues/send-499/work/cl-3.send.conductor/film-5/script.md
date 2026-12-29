# Film 5 · Only for you: two people swap keys in three messages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/script.md](../script.md) · [work/cl-3.send.conductor/film-2/README.md](../film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](../film-2/script.md) · [work/cl-3.send.conductor/film-5/README.md](README.md) · **work/cl-3.send.conductor/film-5/script.md** · [work/cl-3.send.conductor/film-6/README.md](../film-6/README.md) · [work/cl-3.send.conductor/film-6/script.md](../film-6/script.md)
<!-- /nav -->

The script for [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 5 (part of #496), which belongs on the Keys and Contacts pages. Written so that a program can make it again, as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks. By a helper of cl-3.send.conductor@dinis (account C), 29 Dec 2026. What is true, the gaps and the open choices are in [README.md](README.md).

- **Length:** about 39 seconds, twelve shots. Silent: words on the picture, no sound needed.
- **Site:** https://send.sgit.ai/, v0.2.44 (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`; the badge says "v0.2.44 beta"), as recorded on 29 Dec 2026 at about 06:45 UTC. Every step below was run there, and every frame in [storyboard.html](storyboard.html) but the end card is a screenshot of that run.
- **People:** made up. **Ana** on a phone (390 x 844, `isMobile: true, hasTouch: true`) and **Rui** on a computer (1280 x 800), in two browser contexts that share nothing but the three pictures. A **third** browser (a new, empty phone context) gets the last picture too. No account, no access key, no Google, nothing paid.
- **Three messages, as the title says:** (1) Ana's key card, (2) Rui's answer with Rui's key, (3) Ana's secret for Rui. The number is compared on a call, which is not a message.
- **The secret is made up**, and it is never in a frame: before every screenshot, [capture.js](capture.js) puts a filled, opaque bar (`#2b2b2b`, never a blur) over the secret box, any key text, any passphrase field and the home page's own example words, checks that each bar's box holds the box it covers, and after the run checks the bar's pixels in the saved JPEG. In this run two frames have a bar: `01-10-rui-opens.jpg` (shots 1 and 10) and `08-ana-secret.jpg` (shot 8); both checks passed ("covered", largest step from the bar colour 5 and 18). Key cards and the number to compare are public, and are shown.
- **No backup was saved.** The site offers one at each key ("Now is the only moment to save a backup"); the film does not press it, so no backup words or file exist anywhere.
- **The runnable version** is [capture.js](capture.js): `node capture.js`, then `node capture.js board` (Playwright Chromium, no options; relative paths, run from this folder). It stops if the two numbers differ, if Rui cannot open the secret, or if the third browser can.

## Where the words go

As the reviewer of films 1 and 2 asks: **the words of each shot are in a band of their own, beside the frame, never over it.** The screenshot is fitted whole into the rest of the picture, without stretching or cropping.

- **Tall film (9:16, 1080 x 1920):** a band at the top, about 300 px, plain night blue (the site's `#0f2433`) with white words; the frame fitted below it. A phone frame (390 x 844) fills the space under the band; a computer frame (1280 x 800) is fitted to the width, and the space under it is the same blue.
- **Wide film (16:9, 1920 x 1080):** a band on the left, about 560 px, the same blue with white words; the frame fitted in the rest. A computer frame fills it; a phone frame stands in the middle of it, on the same blue.
- **Shot 7** (the same number on both screens) puts the two frames side by side in the wide film, and one above the other (each cropped to its number box) in the tall film, under one band.

## The shots

| # | Seconds | On screen (the real page and state) | Words in the band | The site step (for the program) | Frames |
|---|---|---|---|---|---|
| 1 | 0 to 3 | **The result first.** Rui's computer, /open/: the card "An encrypted message, For one person. Only their key opens it.", **"It is open"**, **"From Ana, compared."**, and the secret box under a filled bar. | **Ana sent Rui a secret. Only Rui can open it.** | The end state of shot 10, shown first (the same frame). | [computer](shots/01-10-rui-opens.jpg) |
| 2 | 3 to 6 | A third phone, new and empty, with the same picture: **"Somebody sent you a secret"**, "It is encrypted for one person." and **"This secret is encrypted for one person, and their key is not in this browser."** | Anybody else gets this. | Context C (new). `goto('https://send.sgit.ai/open/')`; `setInputFiles('#open-picture', <the secret picture>)`. Scroll so the card's top is near the top. | [phone](shots/02-third-refused.jpg) |
| 3 | 6 to 9 | Ana's phone, home page, **Swap keys with somebody**: "Two pictures, and then you can send each other anything, encrypted." Steps "1 Your key, 2 Their answer, 3 Write to them". "What should people call you?" with **Ana** typed; "To keep, in this browser" (chosen by the site); **Make my key**. | How: three messages, and one call. | Context A. `goto('https://send.sgit.ai/')`; `click('#swap-keys')`; `fill('#swap-first-name', 'Ana')`. | [phone](shots/03-ana-swap.jpg) |
| 4 | 9 to 12 | **"Your key, as a picture. Send it to them. When their answer comes, drop it here."** Ana's key card, **Copy the picture**, **Save the picture**, and the message "Here is my key. Open the picture at send.sgit.ai, and send me yours." | 1. Ana sends a key, as a picture. | `click('#swap-make')`; `click('#save-card')` downloads `my-key-card.png`. | [phone](shots/04-ana-key-card.jpg) |
| 5 | 12 to 15 | Rui's computer, /open/ with Ana's card: **"Somebody sent you their key"**, **"Calls themselves Ana, not compared yet"**, "Write a letter to Ana", "Or send back only your key", Your name: **Rui**, **Answer with my key**. | Rui opens it at send.sgit.ai. No account. | Context B (new). `goto('https://send.sgit.ai/open/')`; `setInputFiles('#open-picture', 'my-key-card.png')`; `fill('#swap-my-name', 'Rui')` (the site fills in a made-up name first). | [computer (small)](board/05-rui-their-key.jpg) |
| 6 | 15 to 18 | **"Your answer, with your key. Send this picture back to them. It is encrypted for their key, and it carries yours."** The answer card, **Copy the picture**, **Save the picture**. | 2. Rui answers, with Rui's own key. | `click('#swap-answer')`; `click('#save-answer')` downloads `my-answer.png`. | [computer (small)](board/06-rui-answer.jpg) |
| 7 | 18 to 23 | Ana drops the answer on the phone page: **"Calls themselves Rui, not compared yet"**, "Keep Rui and write to them". Both open **The number to compare**: the same eight groups on the phone and on the computer, "Read it to each other on a call. You both see the same number. If not, do not send.", **It is the same**. | On a call, they read out the number. The same on both screens. | A: `setInputFiles('#file', 'my-answer.png')`. A and B: click the summary "The number to compare". The run stops if the two numbers differ. Then A and B: `click('#swap-same')`: "Rui, compared" and "Ana, compared". | [phone](shots/07a-ana-number.jpg), [computer](shots/07b-rui-number.jpg) |
| 8 | 23 to 27 | Ana's home page: **"For Rui. Type a secret or choose a file. Only they can open it."**, "Share a secret", the secret box **under a filled bar**, the card "An encrypted message", "Ready. This is your message.", **Save the picture**. | 3. Ana writes a secret, for Rui alone. | A: `click('#swap-keep')`; `fill('#start-text', <made-up secret>)`. "Who can open it" is "person" (Rui) by itself; "How long" is 7 days. | [phone](shots/08-ana-secret.jpg) |
| 9 | 27 to 30 | "Picture saved. Send it in any chat." **"Now send it to them. Only the owner of the key sha256:… (Rui) can open it. Nobody else can, and we cannot."** and "Compare this:" with the same number as shot 7. | Not even the site can open it. | `click('#live-save')` downloads `send-secret.png`. | [phone](shots/09-ana-sent.jpg) |
| 10 | 30 to 33 | Rui opens it: **"It is open"**, **"From Ana, compared."**, the secret under a filled bar. | Rui opens it. It says who it is from. | B: `goto('https://send.sgit.ai/open/')`; `setInputFiles('#open-picture', 'send-secret.png')`. The run stops if the secret is not on the page. | [computer](shots/01-10-rui-opens.jpg) |
| 11 | 33 to 36 | Ana's Contacts: **"Your contacts (1)"**, **Rui**, "Send to them", "Write a letter". | Rui stays in Ana's contacts. | A: `goto('https://send.sgit.ai/contacts/')`. ("About this key", not opened in the frame, says "Compared: Yes, on 2026-12-29".) | [phone](shots/11-ana-contacts.jpg) |
| 12 | 36 to 39 | **A drawn end card** in the site's colours: `send.sgit.ai` · "Swap keys with somebody". | For one person only. No account. | None: drawn. The home page says "For one person only. Swap keys once, and from then on only that person can open what you send." and "No account and nothing to install, for you or for them." | (drawn in [storyboard.html](storyboard.html)) |

## Frames in this folder

Full size in [shots/](shots/), JPEG quality 70, each under 90 KB: every phone frame (390 x 844) and two computer frames (1280 x 800): [01-10-rui-opens.jpg](shots/01-10-rui-opens.jpg) and [07b-rui-number.jpg](shots/07b-rui-number.jpg). Shots 5 and 6 are in [board/](board/) as small copies only, to keep the folder under 850 KB; `node capture.js` makes them full size again.

## Rules this script keeps (from #496 and #349)

- It shows the real pages, recorded: no drawn screens but the end card (shot 12).
- It says the thing in the first seconds (shot 1 is the result, shot 2 the refusal).
- Made-up people and a made-up secret only.
- Nothing secret on screen: a filled bar, never a blur, put on before the shot and checked after. No backup was made.
- The words sit in their own band, beside the frame, never over it.
- For people who asked for less motion: the still is shot 7 (the same number on both screens), [shots/07a-ana-number.jpg](shots/07a-ana-number.jpg) beside [shots/07b-rui-number.jpg](shots/07b-rui-number.jpg).
