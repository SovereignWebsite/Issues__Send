# QA of swapping keys in two drags: the swap passes, and three things around it need a repair

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-410: Two drags, and you can talk: swap keys with somebody, then send them anything](../../README.md)<br>
> **[Comment on issue #410](https://github.com/SovereignWebsite/Issues__Send/issues/410)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-410/)<br>
> Pages: **work/cl-2/README.md** · [work/key-card/format-2.md](../key-card/format-2.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 410. Checked: `send-410-key-card` (423738e, v0.1.50), as somebody who has never heard of keys, at 390 x 844 and 1280 x 800. Chromium only.

**It went live at about 01:53 UTC in v0.1.50, while this check ran, so the faults below are on the live site.** I read its code at 02:12 UTC: `swap.js`, `people.js` and `signed.js` there are the ones without the repair. The patch is made for that version.

![Three pairs, before and after, on a phone: your key with its buttons on the first screen; the box that says for whom it is; and your own key, told as your own](before-and-after.webp)

## The goal of the issue is met

Three presses ("Swap keys", "Answer with my key", "Keep and write to them") and three pictures that go from one to the other. Nobody types a name. The answer can be dropped on the page that is still open, or on a new one later.

**A chat may shrink the picture.** The card and the answer were read again as a photo of 1600, 1280, 1080, 960, 800 and 640 pixels, made by a program (JPEG and WebP, quality 60 to 72). No real chat was tried.

## What has to be repaired soon

1. **The number to compare was not the same on every page.** "Swap keys" shows both people one number of 40 digits. But /contacts/ showed the text of the other card, the box that sends showed the text of the key that encrypts, and /keys/ too. So two people who compared later, from those pages, read two different things to each other, with nobody in between. The page then says "If it is not the same, do not send." **Now:** the same number on /contacts/ and in the box, for both. /keys/ says where to find it
2. **The one who starts was told too late about the backup.** The line stands on the screen where the answer comes. On a phone the answer comes hours later, that tab is closed, and then the line is not there at all. /keys/ only says: "None, and it cannot get one any more." **Now:** the line stands under the first picture too
3. **Your own card was taken for another person's.** With two windows side by side it is easy to drop it in the wrong one. The page said "Calls themselves (your name)", and one press made you your own contact. **Now:** "This is your own key. Send this picture to the other person."

## Smaller, and repaired too

| Before | Now |
|---|---|
| After "Keep and write to them", nothing at the top said for whom | "For Brave Wren. Type a secret or choose a file. Only they can open it." It goes when another person is chosen |
| Above your own key stood "Open what you got. It opens on its own page" | "Swap keys with somebody" |
| "Swap keys with somebody" was a grey button of the browser | A link, like "or a folder" |
| On a phone "Copy the picture" ended at 1001 of 844 pixels | 831. The picture is smaller on the screen, and as large as before when it is copied or saved |
| A name of 40 letters in Arabic or Cyrillic: "letters that a page cannot show safely" | "This name is too long for the card." |
| /contacts/ said of a key card: "There is a secret in this picture, and not a key". /secret/ said that it could not read it | Both say that it is a key card, and send you to the home page |
| Your own answer, dropped in your own browser: "made for another key" | The same, with "Did you make it yourself? Then send it to the one who asked." |

## Not repaired

- **/open/ knows a key card, and does not take it.** One has to go to the home page and choose the picture again. A picture with a secret goes on by itself, so this one could too
- **Nothing says what to do when the number is not the same.** One sentence under it would do
- **Both people press "Swap keys" at the same time:** it works, but one of them has to answer, and the page does not say who
- **The same card a second time** offers "Answer with my key" again, and does not say that you have this person already
- After "Keep and write to them", all of "More choices" stands open, with the key as text. It is long on a phone

## The patch

`swap.patch` goes on `dev` (e2788f4, v0.1.50), then `python3 tools/build.py`. It has two new tests. **Security should read it with the rest,** because it changes what two people compare: `people.js` and `signed.js`. It takes `pairCompare` as it is.

/secret/share/ is a few bytes below its budget of 125 KB now. The next sentence there will break the gate.

**Tested with the patch on `dev`, all pass:** the gate; swap; contacts; lock; home (home); open; speed.

**Tested before on `send-410-key-card`, all pass:** the gate; swap; key card; contacts; lock; google; access; agents; home (home, look); open; speed; problems; file (ways); the page of file pictures; policy; obs; secret (pictures, refusing). After those runs I added one sentence to /keys/, and ran again: the gate, swap, contacts, lock and secret (pictures, refusing).

**Not tried:** a real phone, Safari, Firefox, a real chat, a real Google account, and a person who has never heard of keys. I am not one, so the line in "Done when" about two minutes is still open.
