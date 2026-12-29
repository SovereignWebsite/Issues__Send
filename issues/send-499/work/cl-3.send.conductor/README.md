# Film 1 · See it before you save it: script and storyboard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/script.md](script.md) · [work/cl-3.send.conductor/film-2/README.md](film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](film-2/script.md) · [work/cl-3.send.conductor/film-5/README.md](film-5/README.md) · [work/cl-3.send.conductor/film-5/script.md](film-5/script.md) · [work/cl-3.send.conductor/film-6/README.md](film-6/README.md) · [work/cl-3.send.conductor/film-6/script.md](film-6/script.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude). Reworked after cl-1.send.design's review on PR #773: the frame with the words is gone (a filled bar, never a blur, is the rule now), the shorter version without the six words, and capture.js and the made-up zip in the folder. Shots 2 to 4 (the sender's page) are taken again once v0.2.46 is live.

For [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 1 (part of [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496), made from a script as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks), by a helper of cl-3.send.conductor@dinis (account C), 29 Dec 2026. Silent, about 35 seconds, ten shots, tall (9:16) and wide (16:9). This README holds the notes in full (what is true, the gaps and the open choices); there is no other notes file.

- [script.md](script.md): ten numbered shots, with seconds, what is on screen, the words on the picture, the exact site step for a program, and the frames.
- [storyboard.html](storyboard.html): the shots as frames (one self-contained page; its pictures are the small copies in [board/](board/), and it loads nothing from elsewhere).
- [shots/](shots/): the full-size screenshots, JPEG quality 70: every tall one (390 x 844, `tall-*`) and two wide ones (1280 x 800): [wide-03-who-can-open.jpg](shots/wide-03-who-can-open.jpg) and [wide-05-gallery.jpg](shots/wide-05-gallery.jpg). The other wide frames are in [board/](board/) as small copies only, to keep this folder under 900 KB.
- [capture.js](capture.js): the run that made them (Playwright Chromium; `node capture.js tall`, `node capture.js wide`, `node capture.js board`, from this folder). [lake-weekend.zip](lake-weekend.zip): the made-up zip.

Names that are on purpose not files in this folder: the five files inside [lake-weekend.zip](lake-weekend.zip) (`plan.md`, `costs.csv`, `photos/*.jpg`), `a-file-for-you.png` (the picture that each run makes and downloads; capture.js deletes it after the run, as it is 2.53 MB), and `tall-03b-words.jpg` (taken out, see below).

**It waits for Dinis's yes to its look before anything is shot.** No film, no voice, no sound and no paid tool were used.

## What changed after the review on #773

1. **The frame with the blurred words is gone** (`tall-03b-words.jpg`, from `shots/` and `board/`). A blur leaves words readable; no frame here shows words at all, and capture.js puts a filled bar over any passphrase on screen before a screenshot, never a blur.
2. **The shorter version, without the six words:** about 35 seconds. From v0.2.46 nothing asks for six words ([#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)). The shots that showed or asked for the words (old 4 and 5) are dropped. On v0.2.44 the shortest true path is to choose **Whoever has the picture** under **More choices** on the sender's page (new shot 3); the receiver then gets the gallery at once, with nothing to type (new shot 5). All frames were taken again in one run with that choice, and the rest re-timed.
3. **Every file named here is in the folder:** capture.js and lake-weekend.zip are here, and only the two wide frames above are named in full size.
4. **Shots 2 to 4 (the sender's page; 2 and 3 in the review's numbering) are to be taken again once v0.2.46 is live:** the sender's page changes in that version.

## What the film shows

Somebody puts a made-up zip (three photos, a page and a table) into one picture, with no account, for whoever has the picture. A second browser opens the picture on /open/ and sees everything inside before saving anything: a gallery of tiles, each photo, the page set as a page, and the table set as a table. Saving is a choice at the end: one file, or all of it.

## Every shot is true on v0.2.44

One run on https://send.sgit.ai/ (the badge said "v0.2.44 beta"), 29 Dec 2026, about 05:27 UTC, in two fresh browser contexts that shared nothing but the PNG.

| Shot | What is true | Proof |
|---|---|---|
| 1, 5 | After opening, the page says "Here it is" and shows a **gallery**: one tile per file, the two text files showing their first words, the three photos as pictures, then "lake-weekend.zip, ZIP file with 5 files, 11.5 KB" and **Save all**. The site's own word is "gallery": the button to switch back from the list says "See the gallery". | [tall](shots/tall-05-gallery.jpg), [wide](shots/wide-05-gallery.jpg), [the list, with "See the gallery"](shots/tall-list.jpg) |
| 2 | The home page takes the zip with no account. "In a picture: no account, up to 20 MB: send it as a file". | [tall](shots/tall-02-zip-chosen.jpg) |
| 3 | "More choices", "Who can open it?": **Whoever has the picture**, "the simplest way. Phones often keep pictures from a chat in the gallery and its backup". With it chosen, the page says under "Make the picture": "Anyone who has the picture can open the file, for ever. It cannot be taken back." No passphrase field is shown. | [tall](shots/tall-03-who-can-open.jpg), [wide](shots/wide-03-who-can-open.jpg) |
| 4 | "Make the picture" gives "Your file is in this picture" and **Save the picture**, which downloads `a-file-for-you.png`. "Anyone who has this picture can open the file, for ever. It cannot be ended or taken back. Give it only to the right person." and "Nothing left this browser: no server has the file or its key." | [tall](shots/tall-04-picture-made.jpg) |
| 5 | /open/ in a new browser, the picture chosen: the gallery comes at once. Nothing asks for words. | [tall](shots/tall-05-gallery.jpg) |
| 6 | A photo tile opens the photo in the page, with its path, "3 of 5", ‹ › (and the arrow keys), "JPEG picture, 5.0 KB" and **Save the file**. | [3 of 5](shots/tall-06-photo.jpg), [4 of 5](shots/tall-06b-photo-next.jpg) |
| 7 | plan.md is set as a page (headings, lists, bold) under "The sender wrote this page, not Send. Links show where they go, and pictures come only from the same zip." | [tall](shots/tall-07-page.jpg) |
| 8 | costs.csv is a table with a header row, under "The sender wrote this table, not Send. Nothing in it is worked out.", with **See it as text** and "CSV table, 4 rows, 106 B". | [tall](shots/tall-08-table.jpg) |
| 9 | **Save the file** under each file; **Save all** under the gallery downloads the original `lake-weekend.zip` and says "Saved as lake-weekend.zip." Nothing is saved before that. | [Save the file](shots/tall-09-save-file.jpg), [Save all](shots/tall-09b-save-all.jpg) |
| 10 | "Free. No account." are the words at the top of /open/ today. The end card itself is drawn. | (the /open/ page text) |

## Where it differs from the title, and other gaps

1. **"A gallery, a page and a table" is true, with one nuance.** The gallery holds all five files, not only the photos. Opening a tile shows one file at a time, and ‹ › step through all five in the zip's order (costs.csv, plan.md, then the photos), so "step through the photos" starts at 3 of 5. The script orders the shots to fit that (photos, then ‹ back to the page, then the table).
2. **In the gallery, the table is not yet a table.** The costs.csv tile shows its raw first words with commas ("Item,Who paid,Cost (GBP) Tent hire,Alex,24.00 ..."), and the plan.md tile shows plain text. The table and the set page appear only when the tile is opened. The film does not claim more.
3. **On v0.2.44 a zip still starts on "Whoever has the picture and a passphrase"**, so the film needs one tap more (shot 3) than it will on v0.2.46. The choice it makes is said on screen: anyone who has the picture can open the file, for ever.
4. **The picture is large:** 2.53 MB for an 11.5 KB zip. The page says so, and that a chat that makes pictures smaller loses the file. The film says "send it as a file" only through the page's own words in shot 4.
5. **The sender page warns:** "Photos inside a zip that you were given go as they were: we do not open it. To take their hidden data off, choose the photos themselves." It is on screen in shot 2 but is not given words on the picture.
6. **Not used:** the button that makes a photo larger. Its behaviour was not looked at in this run, so the film does not show it.

## What is NOT shown, and not checked

- Not checked: a real phone, a real chat app carrying the 2.53 MB PNG, "Share the picture" or "Copy the picture" (the headless browser offered only "Save the picture"), the still for people who asked for less motion, sound, and v0.2.46 itself (not live at the time of the run).
- Not shown: the passphrase and the other ways under "Who can open it?", Google Drive, an access key, the Send server, a vault, and what the server sees. Film 4 is about Google.
- Not shown: what /open/ does with other files in a zip (drawings, other kinds), large zips, or a zip with many photos.

## Open choices for Dinis

1. **The look:** the site's own night theme as recorded (as in the storyboard), or the Day theme. Words on the picture in the dark band (tall: top third; wide: left margin under the picture card).
2. **The end card:** drawn ("send.sgit.ai/open/ · Free. No account."), or the last real frame (the gallery) held.
3. **The words:** the headline "See it before you save it." in shot 1; the other nine lines are in script.md, short and plain, to change freely.

## Cost

One helper for the first take, about 30 minutes; one helper for this second take. No paid tools, nothing signed in, nobody contacted, nothing pushed or posted.
