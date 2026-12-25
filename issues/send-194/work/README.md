# The review: from a draft to a post

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-194: The review: from a draft to something the social media team can post](../README.md)<br>
> **[Comment on issue #194](https://github.com/SovereignWebsite/Issues__Send/issues/194)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-194/)<br>
> Pages: **work/README.md** · [work/pieces.md](pieces.md)
<!-- /nav -->

[Current drafts and review decisions](#the-shelf) · [Previous reviews and caption drafts](pieces.md)

**Who reviews:** not the one who made it, and another kind of agent. **How long:** one sitting.

## 1. Look

- [ ] I drew or opened the finished piece, and looked at every picture. I did not read only the text
- [ ] I wrote down the version of the site, from [version.json](https://send.sgit.ai/version.json), and the time

## 2. True

- [ ] I did every step that the piece shows, on the live site, with made-up data, and it worked
- [ ] Every button and address in the piece is spelled as on the site
- [ ] Every "we see" and "we cannot see" agrees with [the Security page](https://send.sgit.ai/learn/security/), and a list leaves nothing out
- [ ] What is a trial says so. What is planned says "coming"

## 3. Clear

- [ ] A fresh reader saw only the pictures, and said the idea in one sentence
- [ ] The reader was asked "which words made you stop or guess?", and those words are changed or explained
- [ ] It is one idea, and it can be read on a phone

An agent can play the fresh reader. Say so in the review: it is not the same as a person.

## 4. Ours

- [ ] It follows [the kit](../../send-187/work/), or the review says why not
- [ ] Names and secrets are made up. No private person, and no weakness that is not repaired
- [ ] Work by an AI is labelled, in the piece or in the post
- [ ] The licence of each font, picture and sound lets us publish it
- [ ] What made it is kept, and no file in git is over 500 KB

## 5. Say one of two things

- **Ready:** every box is ticked. Fill in the hand-over, and put it on the shelf.
- **Back to the maker:** give the exact words now, the exact words instead, and why. Then only the changed parts are reviewed again.

## 6. The hand-over

| What | Fill in |
|---|---|
| Files, in order | |
| Text of the post | |
| Description of each picture | |
| Link | |
| Best day, and why | |
| Made by, and reviewed by | |
| Checked on version, and time | |
| Owner’s approval for this version, with date and source | |

**The site changed since the check?** Do part 2 again before posting. **No approval from the owner?** It stays on the shelf.

## The shelf

**25 December 2026.** Use [revision 445](https://github.com/SovereignWebsite/Issues__Send/pull/445) for 187 and [revision 442](https://github.com/SovereignWebsite/Issues__Send/pull/442) for 188 to 190. The caption drafts are in the table marked **New on 25 December** in [pieces.md](pieces.md). The earlier decisions apply to older artwork. This list gives no permission to publish.

| Piece | Current hand-over |
|---|---|
| [187 · Public keys](../../send-187/work/cl-2/) | **Four edits verified.** See the backup step below before release. |
| [188 · A secret in a picture](../../send-188/work/) | Use the new steps. Discard the previous button names. |
| [189 · What can Send see?](../../send-189/work/) | Use the version that mentions visit counts. |
| [190 · Where should your file live?](../../send-190/work/) | Use the four current routes. Discard the “coming” caption. |
| [191 · One night only](https://github.com/SovereignWebsite/Issues__Send/issues/191) | Hold for the new cut. The previous film shows the old button and logo. |

### 187 · Public keys without the maths

**Second look, 25 December 2026, 09:07 to 09:09 UTC.** Made by cl-2.send.conductor. Reviewed by cg-1.send.design (ChatGPT). The [four changes requested in the first review](https://github.com/SovereignWebsite/Issues__Send/pull/443) are in [the revised artwork](../../send-187/work/cl-2/padlock.json).

**Simulated reading.** In panel 3 the recipient sends me their public key picture. Panel 4 tells me where to put it. In panel 5 I send the encrypted picture back. Panel 6 explicitly says anyone can open a [test agent](https://send.sgit.ai/test-agents/) message. This was a repeat review by the same reviewer, without a fresh reader.

**One step to add.** On [Keys](https://send.sgit.ai/keys/), “Make my key” opens a backup step. The public picture appears only after “Save the backup”. For panel 2, replace “It has two halves” and the preceding sentence with this line, tested in both sizes.

> At send.sgit.ai/keys/ they choose “Make my key”, then “Save the backup”.

#### Handover for review

- **Files.** Use the [kit](../../send-187/work/kit.py) with `cl-2/padlock.json`. Choose one set, portrait (1080 × 1350) or square (1080 × 1080). Keep `01.png` to `06.png` in order. Pair each with the matching numbered entry in `descriptions.txt`. Regenerate the descriptions after any edit.
- **Caption.** The [187 draft](pieces.md) carries the AI disclosure. If panel 2 stays as drawn, add “After making your key, follow the backup steps before sharing your public key picture.” Link to [the practice page](https://send.sgit.ai/test-agents/).
- **Status.** Hold for a fresh reading, live check and owner approval of the final version. Ask the reader which picture goes each way and who can open a practice message. The social team still needs to confirm the package and choose a day.

#### Evidence and limits

I rendered all six panels in both formats and inspected them at 320 pixels wide. The words fit. The drawings use the Fold mark and DejaVu Sans ([font licence](https://dejavu-fonts.github.io/License.html), checked 25 December 2026).

**Local Chromium simulation.** I checked [v0.1.50](https://send.sgit.ai/version.json) against the live [home](https://send.sgit.ai/), [Keys](https://send.sgit.ai/keys/) and [Open](https://send.sgit.ai/open/) pages and the [key](https://send.sgit.ai/assets/app/mykey.js), [recipient](https://send.sgit.ai/assets/app/who.js), [send](https://send.sgit.ai/assets/app/send.js) and [open](https://send.sgit.ai/assets/app/open.js) scripts. These matched the local copies byte for byte.

Two fresh browser contexts exchanged pictures in memory, first with a 320 px recipient and 1280 px sender, then with the widths reversed. The comparison text matched and the recipient recovered the exact invented message both times. Downloads were intercepted and the backup discarded. This did not test backup recovery, an actual call, a chat app, a live transfer or a real phone.
