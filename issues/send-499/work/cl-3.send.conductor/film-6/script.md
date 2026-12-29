# Film 6 · A password in a picture: one picture, and it is open

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/script.md](../script.md) · [work/cl-3.send.conductor/film-2/README.md](../film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](../film-2/script.md) · [work/cl-3.send.conductor/film-5/README.md](../film-5/README.md) · [work/cl-3.send.conductor/film-5/script.md](../film-5/script.md) · [work/cl-3.send.conductor/film-6/README.md](README.md) · **work/cl-3.send.conductor/film-6/script.md**
<!-- /nav -->

The script for [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 6 (part of #496), new, with the look of today. It takes the place of the old film "One night only" (which says "locked" and has the old logo), and belongs on the home page and the use cases. Written so that a program can make it again, as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks. By a helper of cl-3.send.conductor@dinis (account C), 29 Dec 2026. What is true, the gaps and the open choices are in [README.md](README.md).

- **Length:** about 31 seconds, eight shots. Silent: words in a band, no sound needed.
- **Site:** https://send.sgit.ai/, v0.2.44 (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`; the badge says "v0.2.44 beta"), as recorded on 29 Dec 2026 at about 07:03 UTC. Every step below was run there, and every frame in [storyboard.html](storyboard.html) but the end card is a screenshot of that run.
- **People:** made up and not named. A **sender** on a phone (390 x 844, `isMobile: true, hasTouch: true`) and a **receiver** on a computer (1280 x 800), in two browser contexts that share nothing but one picture. No account, no access key, no Google, nothing paid.
- **The password is made up:** a Wi-Fi network that does not exist, with a password that says it is made up. It is never readable in a frame: before every screenshot [capture.js](capture.js) puts a filled, opaque bar (`#2b2b2b`, never a blur) over the password box on both sides, any passphrase field and the site's own example words, **and over the code part of the drawing** (with no passphrase, the picture is the whole secret, as the site says). It checks each bar's box at once, each bar's pixels in the saved JPEG after the run, and then gives every frame to /open/ in a new browser: none opens. Bars are in shots 1, 3 and 7 (two frames: `03-typed.jpg` and `01-07-opened.jpg`).
- **The way with no words:** on the page the home page leads to (/secret/share/), "Passphrase" is ON by default and six words are suggested; the run turns it OFF, so whoever has the picture can open it. The six words are never in a frame.
- **The runnable version** is [capture.js](capture.js): `node capture.js`, then `node capture.js board` (Playwright Chromium, no options; relative paths, run from this folder). It stops if the receiver cannot open the picture, and fails if any frame opens on /open/.

## Where the words go

As the reviewer of films 1 and 2 asks: **the words of each shot are in a band of their own, beside the frame, never over it.** The screenshot is fitted whole into the rest of the picture, without stretching or cropping.

- **Tall film (9:16, 1080 x 1920):** a band at the top, about 300 px, plain night blue (the site's `#0f2433`) with white words; the frame fitted below it. A phone frame fills the space under the band; a computer frame is fitted to the width, on the same blue.
- **Wide film (16:9, 1920 x 1080):** a band on the left, about 560 px, the same blue with white words; the frame fitted in the rest. A computer frame fills it; a phone frame stands in the middle of it, on the same blue.

## The shots

| # | Seconds | On screen (the real page and state) | Words in the band | The site step (for the program) | Frame |
|---|---|---|---|---|---|
| 1 | 0 to 4 | **The result first.** The receiver's computer, /open/: the picture (title "A secret for you", "Whoever has this can read it.", its drawing under a filled bar), **"It is open"**, "Plain secret" and the password under a filled bar, "Copy", "Hide", "Anyone else who has this picture can read it too." | **A Wi-Fi password, sent as one picture. Open.** | The end state of shot 7, shown first (the same frame). | [computer](shots/01-07-opened.jpg) |
| 2 | 4 to 7 | The sender's phone, home page: **"A password, inside a picture"**, "Type a password, and get a picture. Send it in any chat. The drawing itself holds the encrypted secret", **Put a password in a picture**. | How: on a phone, at send.sgit.ai. | Context A. `goto('https://send.sgit.ai/')`; scroll to the heading "A password, inside a picture". Then tap the link "Put a password in a picture" (it goes to /secret/share/). | [phone](shots/02-home.jpg) |
| 3 | 7 to 11 | **"Share a secret"**, "Your secret", "42 of 240 bytes", the password under a filled bar; the picture made at once ("A secret for you", "Whoever has this can read it.", its drawing under a filled bar), **"Ready. This is your message."**, Copy the picture, Save the picture. | Type the password. The picture is made at once. | `fill('#secret', <made-up password>)`; then shot 4's step; the frame is taken after it, scrolled to the top. | [phone](shots/03-typed.jpg) |
| 4 | 11 to 15 | **Passphrase OFF**, and the warning **"Anyone who has the picture can read this. The picture is the whole secret, and it stays in chats, photo libraries and their backups."**; the drawings to choose from (Saturn chosen by the site). | No words to say. Whoever has the picture can open it. | Click the "Passphrase" switch (`#lock`) once: ON (the site's start) becomes OFF. | [phone](shots/04-no-words.jpg) |
| 5 | 15 to 19 | **"Picture saved. Send it in any chat."**, **"There are no words to say"**, "This picture is the secret. It opens with no passphrase. Anyone who has it can read it.", Done, Switch the passphrase on, Back to the picture. | Save it, and send it in any chat, as a file. | `click('#save-picture')` downloads `send-picture.png` (about 144 KB). | [phone](shots/05-saved.jpg) |
| 6 | 19 to 22 | The receiver's computer, a new empty browser: **"Open what you got"**, "Somebody sent you a picture, a link or a text? Give it to this page.", "Free. No account.", **Choose a picture or a file**, "It opens in your browser. We cannot read it." | They open it at send.sgit.ai/open/. No account. | Context B (new). `goto('https://send.sgit.ai/open/')`. | [computer](shots/06-open.jpg) |
| 7 | 22 to 27 | **"It is open"**, the password under a filled bar, "Anyone else who has this picture can read it too. … Save it where you keep passwords. Our page opens this picture until Tuesday 5 January 2027, 07:15, for anyone who has it." | It is open. Anyone with the picture can read it, so send it only to them. | `setInputFiles('#open-picture', 'send-picture.png')`. The run stops if the password is not on the page. | [computer](shots/01-07-opened.jpg) |
| 8 | 27 to 31 | **A drawn end card** in the site's colours: `send.sgit.ai` · "Put a password in a picture". | No account. Nothing to install. | None: drawn. The home page says "No account and nothing to install, for you or for them." | (drawn in [storyboard.html](storyboard.html)) |

## Frames in this folder

Full size in [shots/](shots/), JPEG quality 70, each under 110 KB: four phone frames (390 x 844) and two computer frames (1280 x 800). Small copies for the storyboard are in [board/](board/).

## Rules this script keeps (from #496 and #349)

- It shows the real pages, recorded: no drawn screens but the end card (shot 8).
- It says the thing in the first seconds (shot 1 is the result).
- Made-up people and a made-up password only; the password is never readable, not in its box and not in the drawing.
- Nothing secret on screen: a filled bar, never a blur, put on before the shot and checked after (box, pixels, and /open/ does not open the frame). No passphrase words are in any frame.
- The words sit in their own band, beside the frame, never over it.
- For people who asked for less motion: the still is shot 5 ("There are no words to say"), [shots/05-saved.jpg](shots/05-saved.jpg).
