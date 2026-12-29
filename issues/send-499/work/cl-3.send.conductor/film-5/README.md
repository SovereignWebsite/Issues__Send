# Film 5 · Only for you: script and storyboard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../../send-496/README.md) / [send-499: Home page, 3: six short films of what one can do](../../../README.md)<br>
> **[Comment on issue #499](https://github.com/SovereignWebsite/Issues__Send/issues/499)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-499/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/script.md](../script.md) · [work/cl-3.send.conductor/film-2/README.md](../film-2/README.md) · [work/cl-3.send.conductor/film-2/script.md](../film-2/script.md) · **work/cl-3.send.conductor/film-5/README.md** · [work/cl-3.send.conductor/film-5/script.md](script.md) · [work/cl-3.send.conductor/film-6/README.md](../film-6/README.md) · [work/cl-3.send.conductor/film-6/script.md](../film-6/script.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude).

For [#499](https://github.com/SovereignWebsite/Issues__Send/issues/499) film 5 (part of [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496), made from a script as [#349](https://github.com/SovereignWebsite/Issues__Send/issues/349) asks), by a helper of cl-3.send.conductor@dinis, 29 Dec 2026. Silent, about 39 seconds, twelve shots, tall (9:16) and wide (16:9). #499's table says it belongs on the Keys and Contacts pages. This README holds the notes in full (what is true, the gaps and the open choices).

**It waits for Dinis's yes to its look before anything is shot.** No film, no voice, no sound and no paid tool were used.

## What is in this folder

- [script.md](script.md): twelve numbered shots, with seconds, what is on screen, the words in their band, the exact site step for a program, and the frames; and where the band goes in the tall and the wide film.
- [storyboard.html](storyboard.html): the shots as frames, each with its words in a band beside the frame (one self-contained page; its pictures are the small copies in [board/](board/), and it loads nothing from elsewhere).
- [shots/](shots/): full-size screenshots, JPEG quality 70, each under 90 KB: every phone frame (390 x 844) and two computer frames (1280 x 800). Shots 5 and 6 (computer) are in [board/](board/) as small copies only, to keep the folder under 850 KB (it is about 700 KB).
- [capture.js](capture.js): the run that made them (Playwright Chromium; `node capture.js`, then `node capture.js board`, from this folder, relative paths only).

Names that are on purpose not files in this folder: `my-key-card.png`, `my-answer.png` and `send-secret.png`, the three pictures (the three messages) each run makes; capture.js keeps them in `run/` and deletes it at the end.

## What the film shows

The result first: Rui opens a secret from Ana, "It is open, From Ana, compared.", and a third, empty browser with the same picture is told "This secret is encrypted for one person, and their key is not in this browser." Then how: on the home page, "Swap keys with somebody". Ana sends a key card (message 1); Rui opens it at send.sgit.ai/open/ and answers with a key of Rui's own (message 2); Ana drops the answer on the page. On a call they read out "The number to compare", which is the same on both screens, and both press "It is the same". Ana types a secret, "For Rui", and gets a picture (message 3) that "only the owner of the key (Rui) can open. Nobody else can, and we cannot." Rui opens it; Rui stays in Ana's contacts.

## Every shot is true on v0.2.44

One run on https://send.sgit.ai/ (version.json: `{"version": "v0.2.44", "date": "2026-12-28"}`; the badge said "v0.2.44 beta"), 29 Dec 2026, about 06:45 to 06:50 UTC, in three fresh browser contexts that shared nothing but the pictures: Ana on a phone (390 x 844, touch), Rui on a computer (1280 x 800), a third phone. The same steps were run several times that morning and said the same each time (the keys, the fingerprints and the number are new at every run).

| Shot | What is true | Proof |
|---|---|---|
| 1, 10 | Rui's /open/ with the secret picture: "It is open", "From Ana, compared.", the secret in a box (with "Hide", "Copy", "Close it"), "Our page opens it until 5 January 2027 at 07:00, by the clock of your device." The run checks that the made-up secret is on Rui's page; in the frame it is under a filled bar (checked: covered). | [frame](shots/01-10-rui-opens.jpg) |
| 2 | A third, empty browser, the same picture: "Somebody sent you a secret", "It is encrypted for one person.", "This secret is encrypted for one person, and their key is not in this browser.", "It needs the key sha256:…", "Is it not yours? Then this secret is not for you, and we cannot open it either." The run checks that the secret is not on its page. | [frame](shots/02-third-refused.jpg) |
| 3 | Home, "Swap keys with somebody": "Two pictures, and then you can send each other anything, encrypted." Steps "1 Your key, 2 Their answer, 3 Write to them". "What should people call you? It stands on the picture of your key. A made-up name is fine." "How long do you want this key?": "To keep, in this browser" (chosen by the site) or "For one exchange: it can no longer be used after a day". | [frame](shots/03-ana-swap.jpg) |
| 4 | "Your key, as a picture. Send it to them. When their answer comes, drop it here." "Copy the picture", "Save the picture" (`my-key-card.png`, about 155 KB), and "Here is my key. Open the picture at send.sgit.ai, and send me yours." | [frame](shots/04-ana-key-card.jpg) |
| 5 | Rui's /open/ with Ana's card: "Somebody sent you their key", "Calls themselves Ana, not compared yet", "They sent you their key. What you write now, only they can open.", "Write a letter to Ana" ("Your key goes with it, so they can write back."), "Or send back only your key", "Answer with my key". | [small](board/05-rui-their-key.jpg) |
| 6 | "Your answer, with your key. Send this picture back to them. It is encrypted for their key, and it carries yours." (`my-answer.png`, about 260 KB). | [small](board/06-rui-answer.jpg) |
| 7 | Ana drops the answer on the home page: "Calls themselves Rui, not compared yet. Their answer, with their key. What you send them now is encrypted for them. A secret is signed by you too." "The number to compare": eight groups of five digits, **the same on both** (the run stops if not), "Read it to each other on a call. You both see the same number. If not, do not send." After "It is the same": "Rui, compared. So it says in your contacts now." and, on Rui's side, "Ana, compared." | [phone](shots/07a-ana-number.jpg), [computer](shots/07b-rui-number.jpg) |
| 8 | "Keep Rui and write to them" leads to the home page: "For Rui. Type a secret or choose a file. Only they can open it." A typed secret becomes "Share a secret", "Ready. This is your message." "Who can open it" is "person" by itself; "How long" is 7 days. | [frame](shots/08-ana-secret.jpg) (secret under a filled bar, checked: covered) |
| 9 | "Picture saved. Send it in any chat." "Now send it to them. Only the owner of the key sha256:… (Rui) can open it. Nobody else can, and we cannot. They open it in the browser that has their key." "Compare this:" with the same number as shot 7. | [frame](shots/09-ana-sent.jpg) |
| 11 | /contacts/: "Your contacts (1)", "Rui", "Send to them", "Write a letter", "Rename", "Remove". Under "About this key" (not in the frame): "Compared: Yes, on 2026-12-29". | [frame](shots/11-ana-contacts.jpg) |
| 12 | Drawn. The home page says: "For one person only. Swap keys once, and from then on only that person can open what you send." and "No account and nothing to install, for you or for them." | (drawn) |

**Three messages is true** for Ana to send Rui a secret: the key card, the answer, the secret. The call to compare is not a message.

## Gaps, and where the site differs from the film

1. **The card and the page give different dates.** The secret's picture prints "Our page opens it until 3 January 2027. Beta." (read at 3x size in one run), while /open/ says "until 5 January 2027 at 07:00", which is 7 days, the "How long" that was chosen. The film does not say a date; the small print on the card is in shots 1, 8 and 10. For cl-3.send.conductor to pass on; not a weakness.
2. **Rui could need only two messages the other way.** On Rui's side, "Write a letter to Ana" sends Rui's key with the letter, so Rui can write to Ana in one answer. The film follows "Answer with my key", so that Ana is the one who writes.
3. **Comparing is not required.** The site lets both send while "not compared yet"; it only says "Sending something important? Check on a call that it's really their key." The film shows the comparing, and the call itself is not filmed (both screens are shown side by side instead).
4. **The backup is left out.** At each key the site says "Now is the only moment to save a backup: once this tab closes, this key can never be saved again." The film does not press "Save a backup" (no backup exists from this run). So "only Rui can open it" means: only the browser that holds Rui's key, or a backup of it, which the third browser's page says too.
5. **A file for Rui starts on Google.** After "Keep Rui and write to them", the home page's way for a file is "Sign in with Google and send" by default. A typed secret becomes a picture by itself, so the film uses a typed secret; a file for Rui would need "More choices".
6. **The secret shows in clear on Rui's screen** at once (with "Hide" to cover it). The film covers it with a bar; a real recording of Rui's screen must too.
7. **On the computer the number runs past its box** at 1280 px (shot 7, right edge). A small layout fault of the site, seen in every run.
8. **The site fills in a made-up name for Rui** (for example "Quiet Otter"); the run types "Rui" before the shot.
9. **The contact's card says only "Rui".** "Compared" shows under "About this key", not on the card, so shot 11 does not show it.
10. **Not checked and not claimed:** a second send to Rui from Contacts (so the film does not say "next time, one message"), a real phone and a real chat app carrying the pictures, "Copy the picture" and paste, "For one exchange" keys, letters ("Write a letter"), the Keys page's "Make my key", and sound.
11. **The home page shows six example words for everyone** in its "Open what I got" box. They are the site's own example, not anyone's secret; capture.js covers them with a bar all the same if they are ever in a frame (in this run they were in none).

## Open choices for Dinis

1. **The look:** the site as recorded (night theme, both people), or all in the Day theme.
2. **Two screens in one film:** as written, each film mixes Ana's phone frames and Rui's computer frames, each fitted beside its band; or a second run with both people on a phone for the tall film and both on a computer for the wide one (capture.js needs only the two sizes swapped).
3. **The band:** as the reviewer asked, the words in their own band (top in the tall film, left in the wide one), never over the frame. Its colour and size are open.
4. **Shot 2 (the refusal) at the start or at the end:** first, as written (the result first: yes for Rui, no for anyone else), or after shot 10.
5. **Shot 11 (Contacts):** keep it, as the film belongs on the Contacts page, or drop it for a film of about 36 seconds.
6. **The end card:** drawn ("send.sgit.ai · Swap keys with somebody", "For one person only. No account."), or point it at /contacts/ or /keys/; or hold the last real frame.
7. **The words:** the headline "Ana sent Rui a secret. Only Rui can open it." in shot 1; the other lines are in script.md, short and plain, to change freely.

## Cost

One helper, about 35 minutes. No paid tools, nothing signed in, nobody contacted, nothing pushed or posted. No security weakness was seen, so there is no weakness.md.
