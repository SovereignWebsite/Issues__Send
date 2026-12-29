# Film 1 · See it before you save it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/script.md** · [work/cl-3.send.conductor/film-2/README.md](film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](film-2/script.md) · [work/cl-3.send.conductor/film-5/README.md](film-5/README.md) · [work/cl-3.send.conductor/film-5/script.md](film-5/script.md) · [work/cl-3.send.conductor/film-6/README.md](film-6/README.md) · [work/cl-3.send.conductor/film-6/script.md](film-6/script.md)
<!-- /nav -->

The script for [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 1 (part of #496), written so that a program can make it again, as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks. By a helper of cl-3.send.conductor@dinis (account C), 29 Dec 2026. What is true, the gaps and the open choices are in [README.md](README.md).

- **Length:** about 35 seconds, ten shots. Silent: words on the picture, no sound needed.
- **No words to type.** The sender chooses "Whoever has the picture" under "More choices", so the receiver opens the picture with nothing to type. From v0.2.46 nothing asks for six words ([#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)); on v0.2.44, as recorded, the zip still started on "Whoever has the picture and a passphrase", hence the one extra tap in shot 3.
- **Site:** https://send.sgit.ai/, v0.2.44, as recorded on 29 Dec 2026 at about 05:27 UTC. Every step below was run there, and every frame in [storyboard.html](storyboard.html) but the end card is a screenshot of that run.
- **Content:** made up. [lake-weekend.zip](lake-weekend.zip), 11.5 KB: `photos/hill-at-dawn.jpg`, `photos/lake-at-noon.jpg`, `photos/camp-at-dusk.jpg` (drawn shapes, not photos of anything real), `plan.md` ("A made-up weekend at the lake") and `costs.csv` (four rows; Alex, Sam and Jo are made-up names).
- **Two browsers:** the sender (context A) and the receiver (context B), with nothing shared between them but the PNG file. No account, no access key, no Google, nothing paid.
- **Tall** (9:16): 390 x 844, `isMobile: true, hasTouch: true`. **Wide** (16:9): 1280 x 800. The same steps for both; only the framing differs (notes per shot).
- **Nothing secret is on screen.** No frame shows a passphrase. As a guard, [capture.js](capture.js) covers any passphrase field or text that is visible with a filled, opaque bar before each screenshot (never a blur) and checks the bar's pixels after the run; in this run no bar fell inside a frame. The run's own files (the PNG and the saved zip) are deleted at the end.
- The runnable version of these steps is [capture.js](capture.js): `node capture.js tall`, `node capture.js wide`, then `node capture.js board` for the small copies in [board/](board/) (Playwright Chromium, no options; relative paths, run from this folder).

## The shots

| # | Seconds | On screen (the real page and state) | Words on the picture | The site step (for the program) | Frames |
|---|---|---|---|---|---|
| 1 | 0 to 3 | **The result first:** /open/ after opening, "Here it is", the gallery of five tiles: costs.csv, plan.md and three photos. | **See it before you save it.** | The end state of shot 5, shown first (cut from the same take). | [tall](shots/tall-05-gallery.jpg), [wide](shots/wide-05-gallery.jpg) |
| 2 | 3 to 7 | The sender, home page, card "Send a file": a ZIP icon, `lake-weekend.zip 11.5 KB`, "How it goes", **In a picture** chosen, "Make the picture", "More choices". | A made-up zip: three photos, a page and a table. | Context A. `goto('https://send.sgit.ai/')`; `setInputFiles('#file', 'lake-weekend.zip')`; `click('text=In a picture')`. Tall: scroll so the card's title is at the top. | [tall](shots/tall-02-zip-chosen.jpg) |
| 3 | 7 to 10 | "More choices" open, "Who can open it?": **Whoever has the picture** ("the simplest way") chosen. Above it: "Make the picture. Anyone who has the picture can open the file, for ever. It cannot be taken back." | Whoever has the picture can open it. | `click('text=More choices')`; `check('input[name=who][value=open]')`. Scroll so `#who-box` is in view with "Make the picture" above it. (Shots 2 to 4 are to be taken again on v0.2.46: the sender's page changes there.) | [tall](shots/tall-03-who-can-open.jpg), [wide](shots/wide-03-who-can-open.jpg) |
| 4 | 10 to 14 | "Your file is in this picture", **Save the picture**, "Send it as a file, not as a photo.", and the picture card ("A file for you, 12 KB"). | It goes inside one picture. No account. | `click('#go')` (its label is "Make the picture"); wait for `#give-save`; `click('#give-save')`: the browser downloads `a-file-for-you.png` (2.53 MB). | [tall](shots/tall-04-picture-made.jpg) |
| 5 | 14 to 18 | The receiver: /open/, the picture chosen, and at once "Here it is", **See the list**, the gallery: two text tiles (costs.csv, plan.md, showing their first words), three picture tiles, then `lake-weekend.zip, ZIP file with 5 files, 11.5 KB` and **Save all**. Nothing to type. | They open it at send.sgit.ai/open/. Everything inside, before you save a thing. | Context B (new, empty). `goto('https://send.sgit.ai/open/')`; `setInputFiles('#open-picture', 'a-file-for-you.png')`; `waitForSelector('.zip-tile')`. Tall: scroll so `#zip-other` is near the top. Wide: top of the page. | [tall](shots/tall-05-gallery.jpg), [wide](shots/wide-05-gallery.jpg) |
| 6 | 18 to 22 | A photo opens in the page: `lake-weekend/photos/camp-at-dusk.jpg`, "3 of 5", ‹ and ›, "JPEG picture, 5.0 KB", **Save the file**. Then › to `hill-at-dawn.jpg`, "4 of 5". | Step through the photos. | `click('.zip-card--picture >> nth=0')`; hold 2 s; `click('#zip-next')` (the right arrow key does the same). | [3 of 5](shots/tall-06-photo.jpg), [4 of 5](shots/tall-06b-photo-next.jpg) |
| 7 | 22 to 25 | `lake-weekend/plan.md`, "2 of 5": "The sender wrote this page, not Send. Links show where they go, and pictures come only from the same zip." The page, set as a page: heading, two subheadings, a list, a numbered list, **Warm socks** in bold. "Markdown page, 216 B". | The page reads as a page. | `click('#zip-before')` twice. Hold on the line "The sender wrote this page, not Send." | [tall](shots/tall-07-page.jpg) |
| 8 | 25 to 28 | `lake-weekend/costs.csv`, "1 of 5": "The sender wrote this table, not Send. Nothing in it is worked out." **See it as text**. A table with a header row and four rows. "CSV table, 4 rows, 106 B". | The table reads as a table. | `click('#zip-before')`. | [tall](shots/tall-08-table.jpg) |
| 9 | 28 to 32 | **Save the file** under the table; then back to the gallery, and **Save all** under `lake-weekend.zip, ZIP file with 5 files, 11.5 KB`. | Save one file, or all of it. Only if you want to. | Tall: scroll so `#zip-save` is in view, hold 2 s; `click('#zip-back')`; scroll so `#save-file` is in view. No need to press it (pressing it downloads `lake-weekend.zip` and says "Saved as lake-weekend.zip."). | [Save the file](shots/tall-09-save-file.jpg), [Save all](shots/tall-09b-save-all.jpg) |
| 10 | 32 to 35 | **A drawn end card**, in the site's colours: `send.sgit.ai/open/`. | Free. No account. | None: drawn. "Free. No account." are the words at the top of /open/ today. | (drawn in [storyboard.html](storyboard.html)) |

## Tall and wide

- **Tall:** the page is one column. The picture card sits above the gallery, so every receiver shot is scrolled to the part that matters (the scroll targets are in the table). The words on the picture go in the top third, over the site's dark night sky band, never over the tiles.
- **Wide:** the sent picture stays on the left and the gallery or viewer on the right, so the film can stay at the top of the page for shots 5 to 8. The words on the picture go in the empty left margin under the picture card, or bottom left.
- This folder keeps two wide frames in full size ([shots/wide-03-who-can-open.jpg](shots/wide-03-who-can-open.jpg), [shots/wide-05-gallery.jpg](shots/wide-05-gallery.jpg)) and small wide copies of shots 2 to 8 in [board/](board/), to stay under the size limit; `node capture.js wide` makes all of them again.

## Rules this script keeps (from #496 and #349)

- It shows the real page, recorded: no drawn screens except the end card (shot 10).
- It says the thing in the first two seconds (shot 1 is the result).
- Made-up names and content only, said on screen in shot 2 ("A made-up zip").
- Nothing secret on screen, and a filled bar, never a blur, if anything secret ever is.
- For people who asked for less motion: the still is shot 5 (the gallery), [shots/tall-05-gallery.jpg](shots/tall-05-gallery.jpg) and [shots/wide-05-gallery.jpg](shots/wide-05-gallery.jpg).
