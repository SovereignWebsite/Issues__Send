# Film 2 · The photo keeps its place to itself: script and storyboard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/script.md](../script.md) · **work/cl-3.send.conductor/film-2/README.md** · [work/cl-3.send.conductor/film-2/script.md](script.md) · [work/cl-3.send.conductor/film-5/README.md](../film-5/README.md) · [work/cl-3.send.conductor/film-5/script.md](../film-5/script.md) · [work/cl-3.send.conductor/film-6/README.md](../film-6/README.md) · [work/cl-3.send.conductor/film-6/script.md](../film-6/script.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude).

For [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 2 (part of [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496), made from a script as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks), by a helper of cl-3.send.conductor@dinis, 29 Dec 2026. Silent, about 36 seconds, ten shots, tall (9:16) and wide (16:9). #499's table says it belongs on the home page and the photo tool. This README holds the notes in full (what is true, the gaps and the open choices).

**It waits for Dinis's yes to its look before anything is shot.** No film, no voice, no sound and no paid tool were used.

## What is in this folder

- [script.md](script.md): ten numbered shots, with seconds, what is on screen, the words on the picture, the exact site step for a program, and the frames.
- [storyboard.html](storyboard.html): the shots as frames (one self-contained page; its pictures are the small copies in [board/](board/), and it loads nothing from elsewhere).
- [shots/](shots/): full-size screenshots, JPEG quality 70, each under 105 KB: every tall one (390 x 844, `tall-*`) and two wide ones (1280 x 800): [wide-01-09-nothing-says.jpg](shots/wide-01-09-nothing-says.jpg) and [wide-04-line-open.jpg](shots/wide-04-line-open.jpg). The other six wide frames are in [board/](board/) as small copies only, to keep the folder under 850 KB.
- [capture.js](capture.js): the run that made them (Playwright Chromium; `node capture.js tall`, `node capture.js wide`, `node capture.js board`, from this folder, relative paths only). It also reads the EXIF of the photo before and of the file the receiver saved after, and stops if the place went with it.
- [lake-morning.jpg](lake-morning.jpg): the made-up photo; [make-photo.js](make-photo.js) makes it again; [exif.js](exif.js) writes and reads its EXIF with no packages (`node exif.js lake-morning.jpg`).

Names that are on purpose not files in this folder: `a-file-for-you.png` (the 2.53 MB picture each run makes and downloads) and the receiver's saved copy of `lake-morning.jpg`; capture.js keeps both in `run/` and deletes it at the end.

## What the film shows

The result first: a photo that somebody received, put in the site's photo tool, says nothing about where, when or with what it was taken. Then how: the same made-up photo, before sending, says a made-up place, time and camera. On the home page, Send puts one line under the photo, "Place, time and phone removed", which opens to a list of what came off, and lets you send it as it is or take it off again. The photo goes inside one picture, for whoever has the picture; a second browser opens it and saves it, and the tool finds nothing in it.

## The made-up photo

A drawn lake with a boat (shapes only), 960 x 720, 20,100 bytes. Its EXIF, written by hand by [exif.js](exif.js):

- **Place:** 54° 0' 0" N, 3° 0' 0" E. **Made up:** a point in the open North Sea, where nobody lives.
- **Time:** 2026:07:04 09:30:00 (made up). **Camera:** Make "Madeup", Model "Pretend Phone 1" (made up).

## Every shot is true on v0.2.44

One run on https://send.sgit.ai/ (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`; the badge said "v0.2.44 beta"), 29 Dec 2026, about 06:32 UTC, in two fresh browser contexts that shared nothing but the PNG. Tall and wide were run separately and said the same.

| Shot | What is true | Proof |
|---|---|---|
| 1, 9 | The receiver's saved photo, in the photo tool: "What it says about you: Nothing in it says where, when or who." Read in node: **no EXIF block at all** (segments JFIF, ICC profile, then the picture), no GPS. The file is 19,808 bytes: the original less its 292-byte EXIF block, and **every other byte the same**. Its name stays `lake-morning.jpg`. | [tall](shots/tall-01-09-nothing-says.jpg), [wide](shots/wide-01-09-nothing-says.jpg); capture.js prints the check |
| 2 | Tools, "See and remove what a photo says" (/tools/photo-data/): "The place: 54.00000, 3.00000, to within about 31 metres." "Show it on a map" (closed). "When: 4 July 2026, 09:30". "The phone or camera: Madeup Pretend Phone 1". Buttons "Remove it all and save" and "Send it, without this". | [tall](shots/tall-02-what-it-says.jpg) |
| 3 | Home page, a photo chosen: `lake-morning.jpg 19.3 KB` and the line under it, closed: "Place, time and phone removed". | [tall](shots/tall-03-line.jpg) |
| 4 | The line opened: "All of this came off. The picture itself is the same, to the last dot." "The place where it was taken", "When it was taken", "The phone or camera, and its software", and "Send it as it is". | [tall](shots/tall-04-line-open.jpg), [wide](shots/wide-04-line-open.jpg) |
| 5 | "Send it as it is": 19.6 KB, "This photo says where it was taken", "It goes with all of this:" (the same three), "Take it off again". "Take it off again" brings back "Place, time and phone removed" and 19.3 KB (the run checks it; that frame is the same as shot 4's, byte for byte, so it is not kept twice). | [tall](shots/tall-05-as-is.jpg) |
| 6 | "In a picture", then "More choices", "Who can open it?": "Whoever has the picture, the simplest way. Phones often keep pictures from a chat in the gallery and its backup". With it chosen: "Make the picture. Anyone who has the picture can open the file, for ever. It cannot be taken back." No passphrase field is shown. | [tall](shots/tall-06-who-can-open.jpg) |
| 7 | "Your file is in this picture", `lake-morning.jpg 19.3 KB`, "Save the picture" (downloads `a-file-for-you.png`, 2.53 MB), "Send it as a file, not as a photo.", "Anyone who has this picture can open the file, for ever. It cannot be ended or taken back. Give it only to the right person." | [tall](shots/tall-07-picture-made.jpg) |
| 8 | /open/ in a new browser, the picture chosen: "Here it is", the photo, "lake-morning.jpg, JPEG picture, 19.3 KB", "Save the file". Nothing asks for words. | [tall](shots/tall-08-here-it-is.jpg) |
| 10 | The Tools page says of its tools: "Free, in your browser, with no ads, no tracking and no account." The end card itself is drawn. | (the /tools/ page text) |

## Where it differs from the title, and other gaps

1. **The title is true, but the receiver is never told.** The sender sees the line and what came off; /open/ says only "Here it is", the name and the size. Nothing on the receiver's side says the place, time and phone were taken off. The film shows it by putting the saved photo into the photo tool (shot 9), a real step on the site, but one that a receiver would not take unless told.
2. **"Taken off by itself" is true for a photo chosen on the home page.** A photo that came through the tool's "Send it, without this" arrives already clean, so the home page shows no line under it (checked; not in the film).
3. **The picture is large:** 2.53 MB for a 19.3 KB photo. The page says so, and that a chat that makes pictures smaller loses the file.
4. **Defaults on v0.2.44:** for a photo, the home page starts on "In your own Google Drive" (both sizes, fresh browser); after "In a picture" it starts on "Whoever has the picture and a passphrase". The film needs two taps more (shot 6) to reach the way with no words.
5. **What the site itself says it does not do yet:** "Movies are read, not cleaned yet"; HEIC to JPEG "is switched off until it has been tried on a real iPhone". The film uses a JPEG only and claims nothing for films or HEIC.
6. **What stays in the file:** the ICC colour profile and the JFIF header (the tool page says it keeps "the picture itself, which way is up, and its colours"). The film says "the picture stays the same", which the byte check bears out.
7. **Not used in the film:** "Show it on a map" (the page says before the press who gets to know the place; not pressed), "Remove one kind at a time", "Change it", "Remove it all and save", and the button "Its name says when it was taken. Call it photo.jpg" (hidden here, as this photo's name holds no date).
8. **The tool shows "20 KB" and "19 KB"** where the home page and /open/ show 19.3 KB; both are the site's own roundings.

## What is NOT shown, and not checked

- Not checked: a real phone, a real phone photo (with its maker notes, preview, XMP or second picture), PNG and WebP, a real chat app carrying the PNG, "Share the picture" or "Copy the picture", the still for less motion on the site, and sound.
- Not shown: the passphrase and the other ways under "Who can open it?", Google Drive, an access key, the Send server, a vault.

## Open choices for Dinis

1. **The look:** the site as recorded (the home page and /open/ in the night theme, the tool page light), or all in the Day theme.
2. **The words' place:** a filled band at the top of each frame (as written in script.md), or, as the framing check on film 1 asks, a separate caption area in the background with the frame fitted inside without stretching.
3. **Shot 5 ("Send it as it is"):** keep it, so the film shows the choice is the sender's, or drop it for a film of about 33 seconds.
4. **The end card:** drawn ("send.sgit.ai/tools/photo-data/ · Free, in your browser. No account."), or point it at the home page; or hold the last real frame.
5. **The words:** the headline "The photo keeps its place to itself." in shot 1; the other lines are in script.md, short and plain, to change freely.

## Cost

One helper, about 35 minutes. No paid tools, nothing signed in, nobody contacted, nothing pushed or posted. No security weakness was seen, so there is no weakness.md.
