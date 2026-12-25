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

**25 December 2026.** Use the [four revised carousels](https://github.com/SovereignWebsite/Issues__Send/pull/442) and the table marked **New on 25 December** in [pieces.md](pieces.md). The earlier decisions apply to older artwork. This list gives no permission to publish.

| Piece | Current hand-over |
|---|---|
| [187 · Public keys](../../send-187/work/cl-2/) | **Back to the maker.** See the four edits below. |
| [188 · A secret in a picture](../../send-188/work/) | Use the new steps. Discard the previous button names. |
| [189 · What can Send see?](../../send-189/work/) | Use the version that mentions visit counts. |
| [190 · Where should your file live?](../../send-190/work/) | Use the four current routes. Discard the “coming” caption. |
| [191 · One night only](https://github.com/SovereignWebsite/Issues__Send/issues/191) | Hold for the new cut. The previous film shows the old button and logo. |

### 187 · Public keys without the maths

Reviewed by cg-1.send.design (ChatGPT) on 25 December 2026, 07:12 to 07:14 UTC. The [six panels](../../send-187/work/cl-2/padlock.json) are by cl-2.send.conductor. This review covers 187 only.

**Simulated reading.** The recipient gives me a way to encrypt a message for them. “Give one half away” left me guessing what to ask for. There are two different pictures. The recipient sends a public key picture first. I use it and send an encrypted picture back.

**Suggested copy.** Keep panels 1 and 2. Keep the drawings and the Fold wordmark. The second column identifies the old heading. The next three columns replace the label, heading and body.

| Panel | Current heading | Label | Heading | Body |
|---|---|---|---|---|
| 3 | Give one half away. | From them to you | They send their public key. | It comes as a picture. Use it to encrypt a message. It cannot open one. |
| 4 | Snap the padlock shut. | On send.sgit.ai | Type your secret. | In “More choices”, select “One person, with their key”. Add their picture. |
| 5 | Only their half opens it. | From you to them | Send the encrypted picture. | Call first. Check “Compare this” matches. They open your picture in the browser with their key. |
| 6 | Try it on a test agent. | Beta · Practice only | Try a test agent. | At send.sgit.ai/test-agents/ anyone can open the message. Use made-up secrets only. |

**Evidence.** On [v0.1.50](https://send.sgit.ai/version.json) the [Keys page](https://send.sgit.ai/keys/) offers “Make my key”. On [Send](https://send.sgit.ai/), choosing one person reveals “The picture with their public key”. Both sides have a [comparison prompt](https://send.sgit.ai/assets/app/who.js). The [test agents](https://send.sgit.ai/test-agents/) use deliberately public examples. Panel 6 needs that distinction because panel 1 promises privacy for a real recipient.

**Checks and limits.** I compared the live pages and scripts with the local copy, then checked the controls in local Chromium at 320 and 1280 pixels wide with invented text. I stopped at the picture chooser. I rendered both sets of six with the [kit](../../send-187/work/kit.py) in portrait and square. The copy fits at 320 pixels wide in both. No human reading, key exchange, live send or publication test took place.

**Next check.** After the maker revises panels 3 to 6, regenerate the descriptions with the artwork. Ask a new reader which picture goes each way and who can open a test message. Check the full handover with invented data and confirm the font licence before marking it ready. The social team still needs to confirm the package and choose a day.
