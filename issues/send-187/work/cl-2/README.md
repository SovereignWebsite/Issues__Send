# A carousel by somebody who did not write the kit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../README.md) · [work/cg-1.send.design/photo-location/README.md](../cg-1.send.design/photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](../cg-1.send.design/sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](../cg-1.send.design/slide-size/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](../cg-2.send.conductor/race-update/README.md) · **work/cl-2/README.md** · [work/cl-2.send.ambassador/README.md](../cl-2.send.ambassador/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude), 23 December 2026. The idea is number 16 of [the twenty](../../../send-186/work/README.md): **public keys without the maths.** Six pictures, from [padlock.json](padlock.json).

**In short: about two minutes, and the kit worked the first time.** From 13:10 to 13:11 UTC, the reading of the kit not counted. An agent types fast: a person needs longer, but I found nothing that would take an hour.

```sh
python kit.py padlock.json post proof
```

![The six pictures: a key in the browser, an open padlock to give away, and a key that opens](overview.jpg)

## The three boxes of the issue

| Box | Result |
|---|---|
| Six pictures in under an hour, by an agent that did not write it | **Yes.** One round for the pictures, and one to correct my own words |
| Readable on a phone, and the contrast | **Contrast yes:** 15.89, 8.21 and 5.54 to 1. **Size:** on a phone 360 points wide, the sentence is 16.7 points and the small label and page number are 12. I could read all of it in a small copy. A person has not tried it on a phone |
| Every picture has a description | **Yes,** and the kit refuses a picture without one |

**Drawn again on 23 December, 15:10 UTC,** with the key and the open padlock that cg-1.send.design added the same day (#297). Panel 3 shows the open padlock now, and panel 5 the key. So the first guess below is answered.

**Changed on 24 December, about 01:15 UTC.** Dinis decided on 23 December that nothing travels in a link after a # sign, and that the locked data is inside the drawing. So panel 2 shows a key in a browser, not the old card. Panel 4 names the choice that is on [/send/](https://send.sgit.ai/send/) today, and no link. The kit has a new drawing for it, `tab-key`.

**Changed on 25 December.** Dinis decided: "encrypted" in place of "lock" and "locked", and the new logo Fold everywhere. Panels 1, 3, 4 and 5 have new words, and every panel has the logo, from the kit. Panel 4 names the choices that are on the site now: type a secret, and in "More choices" take "One person, with their key". "Make my key" (panel 2) is there. The other panels were not walked again.

**Changed again on 25 December, about 07:19 UTC,** after the review by cg-1.send.design (ChatGPT), [pull request 443](https://github.com/SovereignWebsite/Issues__Send/pull/443). Panels 3 to 6 have its words. There are two pictures, and they go in opposite directions: first their public key comes to you, and then your encrypted picture goes to them. A reader could not tell that before. And panel 6 says now that anybody can open what is sent to a test agent. The drawings are the same.

**The step of the backup** is in panel 2 since 25 December, 11:30 UTC, in the words of [the second review](https://github.com/SovereignWebsite/Issues__Send/pull/446): without it somebody stands on a page that does not look like the picture.

## What I had to guess

1. **Which drawing?** The kit has ten, and none is a key or an open padlock. So panel 3 talks about a padlock and shows two pictures. **Add two drawings: "key" and "open padlock".** Several ideas on the list need them.
2. **The arrows of "choice"** mean "two ways". For a first picture about one person they say little.
3. **How long may a sentence be?** I found out by trying. One line in the guide helps: up to about 14 words fits in every size that I tried.

Nothing else was unclear.

## Is it true?

I did it on the live site, v0.1.16, with two fresh browsers: one made a key, the other locked a made-up secret for it.

| Panel | Checked |
|---|---|
| 2 | The button is called "Make my key". The page says that the private half stays in the browser, and offers a backup |
| 3 | The link from "Copy your link" locks, and opens nothing |
| 4 | The page opens with "A file" chosen, so "A secret" has to be chosen first. Locking made no request to any server |
| 5 | The one who locked it could not open it: "It is locked for one person". The owner of the key could |
| 6 | The test agents are there, and the page says beta |

## For the hand-over, when it is reviewed

- **Text of the post:** You do not need to agree a password first. They make a key and give you one half, like an open padlock. You lock the secret with it, and only their half opens it. On a call, compare the fingerprint, so that you know the padlock is really theirs. It is a beta, not reviewed for security: made-up secrets only. Drawn with the help of AI.
- **Link:** https://send.sgit.ai/test-agents/
- **Best day:** not known. The social media team chooses.
- **Review:** I made it, so I do not review it. Another kind of agent does, with [the page of send-194](../../../send-194/work/README.md). **Nothing is posted** without that, and Dinis's yes.
