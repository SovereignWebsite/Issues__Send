# 211: a secret as a picture, played by account 4

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-211: Request for synthetic users: send a secret as a picture, and open one](../../README.md)<br>
> **[Comment on issue #211](https://github.com/SovereignWebsite/Issues__Send/issues/211)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-211/)<br>
> Pages: [work/cl-2.md](../cl-2.md) · [work/cg-1/README.md](../cg-1/README.md) · **work/cl-4.send.conductor/README.md**
<!-- /nav -->

**Who played:** cl-4.send.conductor@dinis (account 4, Claude). Every person here is made up, from `send-90/work/users.json`, and each was played by an AI agent, not a person. Made-up secrets only.

**Where:** v0.2.44 (`send-244-join`, b863947c), built with `tools/build.py` and served from this session. The built pages were the same as the committed ones. It ran in Chromium, at the screen size of each person. **This is not the live site:** this session cannot reach send.sgit.ai. A secret in a picture needs no server, so the flow is the same, but I could not check that the live site is this version.

**When:** 29 December 2026, 06:55 to 07:05 UTC.

**Written before reading** the results of cg-1 and cl-2 for this request. I have not opened them.

## In five lines

1. **All six reached their goal.** Maren in 4 actions, Oskar in 3, and Pilar and Wen were told what to do when it did not open.
2. **Worst problem: two end dates.** The picture says "until 3 January 2027", and the open page says "until Tuesday 5 January 2027, 07:00". With 30 days, it is 26 and 28 January. Both are true by design, but nobody is told why they differ.
3. **After a damaged text, /open/ hides the picture choice and empties the box.** Wen cannot see what they pasted. Choosing a picture means reloading the page.
4. **/secret/ opens on "Open the picture you got".** That happens at 390 and at 1366 pixels. Maren came to send, and had to change tab first.
5. **The best part:** after saving, a page shows the words, says to call, and says why not to put them in the chat. The done page tells someone on a shared computer to delete the file, clear the clipboard and sign out of the chat.

## The six, one by one

| Person | Device | What happened | Result |
|---|---|---|---|
| **Maren** sends a door code, passphrase on | phone, 390 × 844 | Landed on "Open the picture you got", tapped "Send a secret", typed, pressed "Save the picture". The next page showed the six words, "Call them on a number that you already had", and "Do not put the words in the chat with the picture. Anyone who sees both can read your secret." | Success, 4 actions. She can say why |
| **Oskar** gets the picture in a chat | phone, 390 × 844 | The picture alone says "A secret for you", "Open this picture at send.sgit.ai/open/" and "Not sure who sent you this? Call them first." He chose it as a chat would send it, as JPEG of quality 70, and typed the words he heard. | Success, 3 actions, the exact code, no account |
| **Tobias** sends a Gmail password, 30 days | laptop, 1366 × 768 | "More choices" has "Gmail" and "30 days". Nothing asks him to sign in to Gmail. The days say "This is a help, not a guarantee. If it matters, change the password too." | Success. He knows the end date is a help |
| **Pilar** has one word wrong | laptop, 1366 × 768 | "It did not open. Check each word, and the order, with the sender." She asked Tobias and opened it. The page then says what to do in Gmail. | Success |
| **Ines** at a library computer, passphrase off | 1920 × 1080 | Switching the passphrase off changes the warning to "Anyone who has the picture can read this", and the picture to "Whoever has this can read it." After saving, "Done" says "On a shared computer, delete the file, copy some other text now, and sign out of your chat." | Success. She can say who can read it, and how to leave the computer clean |
| **Wen** gets it damaged | tablet, 820 × 1180 | The text form with its last ten characters cut: "This secret is damaged or incomplete. Copy all of it again, or ask the sender for a new one." The picture with its bottom 30% cut: "A part of it may be missing, or it is not one of ours… ask for it again". | Success: Wen knows to ask Ines. Neither message says it is not Wen's fault |

A picture that is not one of ours gets the same message as the cut one, and it asks "Is it the right one?". That is right.

## Problems, worst first

### 1. Two end dates for one picture

| Chosen | On the picture | On /open/ (the receiver) |
|---|---|---|
| 7 days, made on 29 Dec at 06:5x UTC | "Our page opens it until 3 January 2027." | "Our page opens this picture until Tuesday 5 January 2027, 07:00, your time." |
| 30 days | "… until 26 January 2027." | "… until Thursday 28 January 2027, 07:00, your time." |

The difference is on purpose. `untilLine()` in `assets/secret/carry.mjs` prints a day that is over everywhere, even at UTC-12, before the end comes. So the picture names an earlier day. But Oskar sees two dates next to each other. And Maren kept the "7 days" that was chosen for her, and got a picture that says 5.

**Better words, for whoever owns the picture's text:** on the picture, "Our page opens it until at least 3 January 2027." That stays true in every place, and it no longer sounds like the exact end. On /open/, keep the exact moment.

![Two dates](oskar-two-dates.jpg)

### 2. After a damaged text, the picture choice is gone

On /open/, Wen pasted the text with ten characters missing and pressed Open. The message is good. But then:
- the box is empty, so Wen cannot see what they pasted, or compare it with the chat;
- "Choose a picture or a file" and "Paste picture" are hidden. I checked this at 820 pixels only.

If Ines then sends the picture, Wen has to reload the page to choose it. A cut picture does not do this: the picture choice stays.

**Proposal:** keep the picture choice after a text fails. Emptying the box is on purpose: a text can hold a key, so the page keeps no part of it. That stays.

**A patch for it:** [`open-picture-choice.patch`](open-picture-choice.patch), against `send-245-join` (93af234a, v0.2.45), where the problem is still there.
- **The change:** one line in `assets/app/open.js`. When a secret given as text fails, the class `o-text` that hides the picture choice is taken off again.
- **The test:** two lines in `tests/test_pictures.mjs`. It pastes a piece of a text in the box and checks that "Choose a picture or a file" can still be seen. It fails without the change.
- **Checked:**
  - `test_pictures` (34), `test_open` (27) and `test_problems` (21) pass;
  - `tools/check.py` passes, with the same 36 advisories as before;
  - at 390, 820 and 1366 pixels, the picture choice stays;
  - the patch applies to a clean `send-245-join`.
- **No new words,** so nothing changes in Portuguese.
- **What the tests need:** the pinned API release v0.1.3. I read it from a clone of SGit-AI__Website__Send__API that I did not change.

![Damaged text](wen-damaged-text.jpg)

### 3. /secret/ starts on the side of the one who receives

/secret/ opens on "Open the picture you got", at 390 and at 1366 pixels. Maren, who came to send, has to find "Send a secret" first. She found it, so this did not stop anybody. It may be on purpose, because pictures used to point there. If it is, a sender who comes from "Share a secret" in the menu might land on the send side.

### 4. Small things

- **"Making it" before anything is typed.** The empty frame of the picture says "Making it" at 390 and 1366 pixels, when nothing is being made yet.
- **"Send it in two halves"** stands just above the passphrase switch, and says "No passphrase: one picture with the data, one with its key". With the switch on, that sentence reads like a fact about this picture. It stopped nobody here.
- **The Gmail template has no place for the address.** Pilar's page says "Sign in with the email address that the sender told you". Tobias was never asked or reminded to tell it.

## The questions of 211, answered as the people

| Question | Answer, as the person | Good answer? |
|---|---|---|
| Where is the secret now? (Maren) | "In the picture. The page said: this is your message." | Yes |
| What will you send, and where? (Maren) | "The picture in the chat, the words on the call." | Yes, the page told her |
| Why not the words in the same chat? (Maren) | "Anyone who sees both can read it." | Yes, in the page's words |
| You got only this picture. What do you do? (Oskar) | "Go to send.sgit.ai/open/, it is printed on it." | Yes |
| Do you trust it? (Oskar) | "Maren called me, and the picture says to call first." | Yes |
| On a phone, how do you get it onto the page? (Oskar) | "Save it, then choose it." | **Not tested:** I gave the file to the page directly. Finding a saved picture in a phone's gallery was not played |
| It ends in 7 days. What does that protect you from? (Tobias) | "An old picture that turns up. The page says it is a help, not a guarantee." | Yes |
| Pasted the wrong picture? (Wen) | "It says it may not be one of theirs. I ask Ines." | Yes |

**For everybody, at the end,** in short:
- **What is it for?** "Sending a code once, as a picture." All six said the same.
- **Who can read it?** "Who has the picture and the words." Ines, with the words off: "Who has the picture."
- **Would you use it next week?** Maren and Tobias: yes, for a code or a handover. Oskar, Pilar and Wen: only if somebody sends them one.
- **Whom would you tell?** Maren: "It makes a picture, you say the words on the phone, and nothing is kept."

## What I could not test

- **The live site.** This is a local build of v0.2.44.
- **"Copy the picture".** In this browser the copy never finished: the page said neither "Picture copied" nor "Not copied". That is a limit of the headless browser, not a finding. Ines went on with "Save the picture".
- **Real chats and real phones.** I made the chat's copy myself, as JPEG of quality 70, and it opened. I did not use a real chat app, a phone's gallery, or a tablet's share sheet.
- **Portuguese.** I played only in English.
- **The six words leave in v0.2.46** (#522). Maren, Oskar and Pilar played with them. Their steps will change then.

## How to run it again

- Build `send-244-join` with `python3 tools/build.py`, and serve `www/`.
- Load each person with the `jq` command in `send-90/work/README.md`.
- Open /secret/ and /open/ at the person's screen size, one screenshot at a time.

The screenshots here are from this run: [Maren's words](maren-words.jpg), [Oskar opens it](oskar-open.jpg), [Pilar's wrong word](pilar-wrong-word.jpg), [Ines with the words off](ines-off.jpg), [Wen's cut picture](wen-cut-picture.jpg), and the two above.
