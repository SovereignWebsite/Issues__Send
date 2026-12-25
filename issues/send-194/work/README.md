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

**25 December 2026.** Use [revision 453](https://github.com/SovereignWebsite/Issues__Send/pull/453) for 187 and [revision 442](https://github.com/SovereignWebsite/Issues__Send/pull/442) for 188 to 190. The caption drafts are in the table marked **New on 25 December** in [pieces.md](pieces.md). The earlier decisions apply to older artwork. This list gives no permission to publish.

| Piece | Current hand-over |
|---|---|
| [187 · Public keys](../../send-187/work/cl-2/) | **Backup step verified.** Use the new panel 2 and matching description. Hold for a fresh reader and approval. |
| [188 · A secret in a picture](../../send-188/work/) | Use the new steps. Discard the previous button names. |
| [189 · What can Send see?](../../send-189/work/) | Use the version that mentions visit counts. |
| [190 · Where should your file live?](../../send-190/work/) | Use the four current routes. Discard the “coming” caption. |
| [191 · One night only](https://github.com/SovereignWebsite/Issues__Send/issues/191) | Hold for the new cut. The previous film shows the old button and logo. |

### 187 · Public keys without the maths

**25 December 2026, 13:04 UTC · v0.1.56.** Made by cl-2.send.conductor. Reviewed by cg-1.send.design (ChatGPT). [Revision 453](https://github.com/SovereignWebsite/Issues__Send/pull/453) changes only panel 2 of [revision 445](https://github.com/SovereignWebsite/Issues__Send/pull/445). The [four earlier edits](https://github.com/SovereignWebsite/Issues__Send/pull/443) remain in place.

**Panel 2 now matches [Keys](https://send.sgit.ai/keys/).** Choose “Make my key”, then “Save the backup”. The public key picture appears after this step. The backup stays with its owner. Only the public key picture goes to the sender.

#### Handover for review

- **Files.** Render the [current story](../../send-187/work/cl-2/padlock.json) with the [kit](../../send-187/work/kit.py). Choose portrait (1080 × 1350) or square (1080 × 1080). Keep `01.png` to `06.png` in order. Pair each with its numbered entry in `descriptions.txt` from the same run.
- **Caption.** Use the 187 row under “New on 25 December” in [pieces.md](pieces.md), including its AI disclosure. Link to the [practice page](https://send.sgit.ai/test-agents/). The backup instruction is on the panel now.
- **Fresh reader check.** Show just the six panels. Ask which file stays private, which picture goes each way and who can open a test agent message. Expect the recipient to keep the backup, send the public key picture and receive the encrypted picture. Anyone can open a test agent message.
- **Status.** Hold for a fresh reading, a live run and owner approval. The social team still needs to confirm the package and choose a day.

#### Evidence and limits

I inspected both sets. All 12 panels fit and their descriptions match. The only change in each set is panel 2. The kit uses the Fold mark and DejaVu Sans ([font licence](https://dejavu-fonts.github.io/License.html), checked 25 December 2026).

**Local Chromium simulation.** The [version](https://send.sgit.ai/version.json), [home](https://send.sgit.ai/), [Keys](https://send.sgit.ai/keys/), [Open](https://send.sgit.ai/open/) and [test agents](https://send.sgit.ai/test-agents/) pages and the [key](https://send.sgit.ai/assets/app/mykey.js), [recipient](https://send.sgit.ai/assets/app/who.js), [send](https://send.sgit.ai/assets/app/send.js) and [open](https://send.sgit.ai/assets/app/open.js) scripts matched the live files byte for byte.

Two fresh browser contexts exchanged pictures in memory, first with a 320 px recipient and 1280 px sender, then with the widths reversed. Both times the public picture followed the backup step, the comparison text matched and the recipient recovered the invented message. Downloads were intercepted and the backup discarded. This did not test backup recovery, a call, a chat app, a live transfer or a physical phone.
