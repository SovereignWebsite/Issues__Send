# Film 6 · A password in a picture: script and storyboard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/script.md](../script.md) · [work/cl-3.send.conductor/film-2/README.md](../film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](../film-2/script.md) · [work/cl-3.send.conductor/film-5/README.md](../film-5/README.md) · [work/cl-3.send.conductor/film-5/script.md](../film-5/script.md) · **work/cl-3.send.conductor/film-6/README.md** · [work/cl-3.send.conductor/film-6/script.md](script.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude).

For [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 6 (part of [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496), made from a script as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks), by a helper of cl-3.send.conductor@dinis, 29 Dec 2026. New, with the look of today: it takes the place of the old film "One night only", which says "locked" and has the old logo. #499's table says it belongs on the home page and the use cases. Silent, about 31 seconds, eight shots, tall (9:16) and wide (16:9).

**It waits for Dinis's yes to its look before anything is shot.** No film, no voice, no sound and no paid tool were used.

## What is in this folder

- [script.md](script.md): eight numbered shots, with seconds, what is on screen, the words in their band, the exact site step for a program, and the frame; and where the band goes in the tall and the wide film.
- [storyboard.html](storyboard.html): the shots as frames, each with its words in a band beside the frame (one self-contained page; its pictures are the small copies in [board/](board/), and it loads nothing from elsewhere).
- [shots/](shots/): full-size screenshots, JPEG quality 70, each under 110 KB: four phone frames (390 x 844) and two computer frames (1280 x 800). The folder is under 500 KB.
- [capture.js](capture.js): the run that made them (Playwright Chromium; `node capture.js`, then `node capture.js board`, from this folder, relative paths only).

A name that is on purpose not a file in this folder: `send-picture.png`, the picture each run makes; capture.js keeps it in `run/` and deletes it at the end.

## What the film shows

The result first: a receiver's computer says "It is open", with a Wi-Fi password (made up, under a bar). Then how: on a phone, the home page's "A password, inside a picture" and "Put a password in a picture"; the sender types the password, and the picture is made at once ("Ready. This is your message."); "Passphrase" OFF, so there are no words to say ("Anyone who has the picture can read this."); "Save the picture", and the page says "Picture saved. Send it in any chat." and "There are no words to say". The receiver, in a new browser on a computer, goes to send.sgit.ai/open/ ("Free. No account."), chooses the picture, and it is open: "Anyone else who has this picture can read it too. … Save it where you keep passwords." A drawn end card closes it.

It is honest about the price of no words: shots 4, 5 and 7 each say, in the site's own words, that whoever has the picture can read it.

## Every shot is true on v0.2.44

One run on https://send.sgit.ai/ (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`; the badge said "v0.2.44 beta"), 29 Dec 2026, about 07:03 UTC, in two fresh browser contexts that shared nothing but the picture: the sender on a phone (390 x 844, touch) and the receiver on a computer (1280 x 800). The steps were tried twice by hand from 06:59 UTC, and the whole run was made twice; the words were the same each time. v0.2.46 was not live yet.

| Shot | What is true (the exact words on the screen) | Proof |
|---|---|---|
| 1, 7 | Receiver, /open/ after choosing the picture: "It is open", "Plain secret", the password in a box, "The sender wrote the text in this box, not us. The words printed on the picture can be wrong.", "Copy", "Hide", "Send them something back", "Anyone else who has this picture can read it too. Not sure who it is from? Call the person you think sent it. Save it where you keep passwords. Our page opens this picture until Tuesday 5 January 2027, 07:15, for anyone who has it.", "Done: what to do next". The picture beside it: "A secret for you", "Whoever has this can read it.", "Open this picture at send.sgit.ai/open/", "Our page opens it until 3 January 2027. Beta." The run checks the password is on the receiver's page; in the frame it and the drawing's code are under filled bars. | [frame](shots/01-07-opened.jpg) |
| 2 | Home: "A password, inside a picture", "Type a password, and get a picture. Send it in any chat. The drawing itself holds the encrypted secret: each small mark in the ring, in the wings or in the petals is a piece of it. We get nothing and keep nothing.", "Put a password in a picture" (a link to /secret/share/), "Make a card with a message". | [frame](shots/02-home.jpg) |
| 3 | /secret/share/: "Share a secret", "Type it, and this picture becomes the message. Copy the picture into any chat.", "Your secret", "42 of 240 bytes", "Use a made-up one", the picture, "Ready. This is your message.", "Copy the picture", "Save the picture". The picture's own words change with the switch: with the passphrase ON "It asks for the words. The sender has them."; OFF "Whoever has this can read it." (the frame is OFF). | [frame](shots/03-typed.jpg) |
| 4 | "Send it in two halves", "No passphrase: one picture with the data, one with its key, for two different ways.", "Passphrase OFF", "Anyone who has the picture can read this. The picture is the whole secret, and it stays in chats, photo libraries and their backups.", eleven drawings and colours (Saturn chosen by the site), "More choices Plain, 7 days". | [frame](shots/04-no-words.jpg) |
| 5 | After "Save the picture" (`send-picture.png`, about 144 KB): "Picture saved. Send it in any chat.", "There are no words to say", "This picture is the secret. It opens with no passphrase. Anyone who has it can read it.", "Done", "Switch the passphrase on", "Back to the picture". | [frame](shots/05-saved.jpg) |
| 6 | Receiver, /open/, new empty browser: "Open what you got", "Somebody sent you a picture, a link or a text? Give it to this page.", "Free. No account.", "Drop it here, a picture or a file", "Choose a picture or a file", "Paste picture", "It opens in your browser. We cannot read it. Open our pictures only at https://send.sgit.ai/". | [frame](shots/06-open.jpg) |
| 8 | Drawn. The home page says "No account and nothing to install, for you or for them." | (drawn) |

**One picture is true:** the sender sends one file and nothing else; the receiver needs no words, no account and no key.

## Gaps, and where the site differs from the film

1. **Two different end dates.** The picture prints "Our page opens it until 3 January 2027. Beta.", while /open/ says "until Tuesday 5 January 2027, 07:15" and the sender's page "until Tuesday 5 January 2027, 07:15, your time" (7 days, the "How long" chosen by the site). The known fault; both dates are readable in shots 1 and 7 (the picture's small print and the page). For cl-3.send.conductor to pass on.
2. **Six words by default, on v0.2.44.** On /secret/share/ "Passphrase" starts ON, with a suggested passphrase of six words; on the home page, typing in "or type a secret" gives "The words that open it: …" (six words) by default, and "Whoever has the picture" is under "More choices". The film turns the switch OFF (one tap). From v0.2.46 nothing asks for six words (#522), so shots 3 to 5 should be taken again then: the tap in shot 4 may go away, and the words on the screen may change.
3. **The drawing is covered too.** With no passphrase the picture is the whole secret, as the site says, so in every frame with the drawing of the real picture (shots 1, 3, 7) its code part is under a filled bar, and the run gives every frame to /open/: none opens. It makes the beauty of the drawing hard to show in those shots (see choice 2). A real recording must be covered the same way.
4. **The /open/ page shows two pictures of its own** (shot 6): the site's examples, both "A secret with a passphrase", "It asks for the words". Given to /open/, the frame said "Someone sent you a secret" and did not open. They are not covered.
5. **"As a file" is the site's advice, not filmed.** The home page says "Attach the PNG to the chat as a document. Sent as a photo, it can change." The film does not show a chat app; the picture goes from one browser to the other as a file.
6. **Not checked and not claimed:** a real phone and a real chat app, "Copy the picture" and paste, "Share the picture", the other drawings, "Kind of picture" (plain colour code, QR code), "A message to go with it", "Send it in two halves", the home page's own way ("More choices", "Whoever has the picture"), and sound.

## Open choices for Dinis

1. **The look:** the site as recorded (its night look), or the Day theme.
2. **The drawing:** as here, its code under a bar wherever it holds the made-up password; or show the beauty of a drawing with the site's own example pictures (as in shot 6, which are made up by the site and locked), not with the film's picture.
3. **Where it starts:** /secret/share/ through the home page's "Put a password in a picture" (as written, one tap to no words), or the home page's own box ("or type a secret", then "More choices", "Whoever has the picture"), which stays on the home page but takes two taps more.
4. **The band:** the words in their own band (top in the tall film, left in the wide one), never over the frame. Its colour and size are open.
5. **The end card:** drawn ("send.sgit.ai · Put a password in a picture", "No account. Nothing to install."), or hold the last real frame.
6. **The words:** the headline "A Wi-Fi password, sent as one picture. Open." in shot 1; the others are in script.md, short and plain, to change freely.

## Cost

One helper, about 30 minutes. No paid tools, nothing signed in, nobody contacted, nothing pushed, committed or posted.
