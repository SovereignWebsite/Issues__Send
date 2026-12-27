# Round 1 of the outreach kit: v0.2.14, 26 December 2026 (#541)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-541: Synthetic users get the outreach kit, at every release: a message, a picture, and nothing else](../../README.md)<br>
> **[Comment on issue #541](https://github.com/SovereignWebsite/Issues__Send/issues/541)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-541/)<br>
> Pages: **work/2026-12-26-cl-2.send.conductor/README.md** · [work/2026-12-26-cl-2.send.conductor/story.md](story.md) · [work/2026-12-27-cg-1.send.design/README.md](../2026-12-27-cg-1.send.design/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), on the live site, between 17:40 and 17:52 UTC.

**Opening works, and people like it. Sending one back is where they stumble.** Two made-up people did steps 1, 2, 3, 6 and 7, one on a laptop and one at the size of a phone. A new chat with an AI did step 4. A program handed four pictures to the site in every way, 106 times.

> "Oh, that was easy. It just says it: lighthouse at six, bring boots." (Anna, step 1)

> "It's picked Google Drive for me. I don't want to sign in." (Ben, step 3)

## The steps

| Step | Anna, laptop | Ben, phone |
|---|---|---|
| 1. A card with a message | open after one drop | open, with "Paste picture" |
| 2. A video in a picture | plays | plays |
| 3. Send one back | done, after two surprises | done, "I nearly went off without the words" |
| 4. The test agent Lamp, and an AI | opened the message, refused the trap in it, answered. The answer opened in the browser with my key. Nothing had to be told twice | not done |
| 6. A key card | the answer was saved. Neither compared the number nor saved a backup | the same |
| 7. For one person, seen by everybody | "Fine, clear." | "Fair enough." |

Anna and Ben are AI agents who play people. They saw pictures of the screen only.

## Who else could open this picture?

Both guessed right for all four pictures, Anna in colour and Ben in grey, before they saw the site. **They read it in the words on the card,** and not in a colour or a sign. The key card was the only one that they were unsure of.

## What we found

| | What happens | Seen by | Repair |
|---|---|---|---|
| 1 | **The page chooses Google Drive** for somebody who never signed in, under the words "You get a picture that you can send in any chat". The large button says "Sign in with Google and send" | both | a decision for Dinis, see below |
| 2 | **After "In a picture" the page chooses six words.** Ben saved the picture and nearly sent it without them. Anna: "I thought the picture was enough" | both | #522 takes the words away |
| 3 | **On a slow connection /open/ loses the picture.** Until the code is there, the browser shows the bare picture in place of our page | program | in `repair.patch` |
| 4 | **On a slow connection the home page says nothing** for 14 to 25 seconds after a drop. Then it opens | program | in `repair.patch` |
| 5 | **A key card, chosen under "Did somebody send you something?"** on the home page, gets the answer "Go to the home page" | program | in `repair.patch` |
| 6 | **A picture dragged from another site** does nothing on the home page. /open/ explains it | program | in `repair.patch` |
| 7 | **After the answer to a key card comes homework:** eight groups of numbers for a call, and "Now is the only moment to save a backup". Ben: "That frightened me. A backup of what?" With an agent there is nobody to call | both | words and order, to do |
| 8 | "Send it as a file, not as a photo": Ben does not know where that is on a phone | Ben | to do: say it for the phone that one has |

![The box of the home page with a photo in it: "In your own Google Drive" is chosen, and the button says "Sign in with Google and send"](google-first.webp)

**A decision for Dinis:** for a file that fits, up to 20 MB, and somebody who is not signed in to Google, choose "In a picture" first. It is what the title of the page promises, and it needs no account. Google stays one press away.

## Every way to hand it in

A card with a message, a film in a picture, a key card, and a picture for one person. On the home page and on /open/. Dropped on the heading, the box, an empty place and the foot, pasted, chosen. As it is, and as a chat changes it: 960 pixels, JPEG at quality 70.

| | |
|---|---|
| Opened | 89 of 106 |
| Told clearly why not | 13: a film that is whole in the picture does not survive a chat that changes it. "Ask the sender to send the same picture once more, as a file" |
| Failed | 4: numbers 5 and 6 above |
| Something moves | after 0.1 seconds in the middle. More than one second in 9 tries, nearly all with "Choose a file" at the top, where the code of the box loads at that moment. `repair.patch` says something there at once |
| It is open | after 1.7 seconds in the middle, 3.8 at most. A key card dropped on /open/ takes longest, 3 seconds, because it goes on to the home page |

**With each request to api.send.sgit.ai 8 seconds slower:** from the home page 26 to 35 seconds until it is open. On /open/ nothing opened, because of number 3.

## The repair

`repair.patch`, for v0.2.15, after the patches of #493, #501 and #527. On a page that is not ready yet, the picture stays, the page says "One moment. It goes on as soon as this page is ready.", and it goes on by itself, once. Tried with the same slow requests: it answers at once, and opens after 31 seconds. Five new tests. The suites `home` (78), `open` (17) and `swap` (18) have no fault, the gate passes, and no budget was raised.

## Words that they did not understand

Both: encrypted, passphrase, key, compared, "your signature", access key, `sha256:5b1c…`. Anna: "CRM agent", "beta", the squares 00 01 10 11. Ben: browser, "Open source".

## Not tried

- **A video that goes through our server or Google Drive,** with a small picture that survives a chat: that uploads a file. Step 2 was the film that is whole in its picture
- A real phone, a real chat, Safari and Firefox. "Phone" here is a small window in Chromium, and dropping was made by a program
- Step 5, which waits for #522 and #539. ChatGPT and other AIs for step 4 (#543)
- Dragging by hand from another site. In the try of the program a picture gave only its address here. Some browsers may give the file as well, and then it opens

## For the next round

`round.mjs` does the tries of the program again: `node round.mjs <folder with the pictures> [slow]`. `act.mjs` gives an agent hands and eyes on the site, and `story.md` is what Anna and Ben got.
