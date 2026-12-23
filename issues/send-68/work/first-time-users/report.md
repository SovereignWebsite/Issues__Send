# Sharing a secret: test with synthetic users

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../../send-62/README.md) / [send-68: Send a secret with no server: the sealed text is in the link or the QR code](../../README.md)<br>
> **[Comment on issue #68](https://github.com/SovereignWebsite/Issues__Send/issues/68)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-68/)<br>
> Pages: [work/README.md](../README.md) · **work/first-time-users/report.md** · [work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md](../secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md)
<!-- /nav -->

**These are synthetic users, not real people.** One tester played six invented people, from the screen only. Chats, emails and calls were imagined. All secrets were made up. Tested on 22 December 2026 at each person's screen size.

## Results

| Person | Actions, in order | Where they hesitated, and why | Success? | Count (limit) |
|---|---|---|---|---|
| **Maren**, phone | Type code; Make the link; Copy the link; paste in chat; scroll; Next: the passphrase; say words; I have told them | After "Link copied." they thought they had finished. The next button is cut off at the bottom edge. | **Partly.** Link in the chat, words not. But the page never says why, so their reason is a guess. | 8 (12) |
| **Oskar**, phone | Open link; type words with a capital T; Open; check words with Maren; retype in small letters; Try again | "Someone" is not "Maren", and nothing says what the site is. They went on only because Maren was on the phone. Then the right words failed. | **Yes**, on the second try. Read 4071-heron, no sign-up. | 6 (8) |
| **Tobias**, laptop | Gmail; type password; 30 days; scroll; Make the link; Copy; paste in email; scroll; Next: the passphrase; say words; I have told them | "The Gmail password" looked like a sign-in for a moment. "Type only the password. Tell them the email address another way" settled it. | **Yes.** Read "This is a help, not a lock". | 11 (14) |
| **Pilar**, laptop | Open link; type words with "down" for "dawn"; Open; ask Tobias; correct it; Try again | At the error. It gave two causes, but the first thing to do was clear. | **Yes.** Read tulip-ladder-42. Liked "What to do now". | 6 (12) |
| **Ines**, shared computer | Type password; passphrase off; Make the link; Copy; paste in chat; Done; close tab | Looked for what stays on this computer. Found only "We kept nothing". | **Partly.** Knows that anyone with the link can read it. Believes the computer is clean, but the copied link is still on the clipboard. | 7 (12) |
| **Wen**, tablet | Open cut link; copy the same link and paste it; Open; ask Ines; paste the whole link and Open; Show the secret | "Copy the whole link again" sent them back to the same cut link. The box emptied and the same message stayed. | **Yes**, after one wasted try. "Lost on the way" told them it was not their fault. | 6 (8) |
| **Oskar, late** (clock at 2 January) | Open link; ask Maren | None. The date and what to do are clear. | **Yes.** Knows it ended, and asks for a new one. | 2 (8) |

## Their answers, against the screen

| Person | What does it do? | Who can read it? | If the words do not work? | A real password? |
|---|---|---|---|---|
| Maren | Makes a link, and words to say. | Someone with both. Right. | "Do it again, I suppose." The sender's side does not say. | No. The badge says not to. |
| Oskar | Shows Maren's code. | Me and Maren. Incomplete: anyone with the link and the words. | Check each word. Right. | No. I do not know who they are. |
| Tobias | Sends a password with an end date. | Someone with both, even after the date if they try hard. Right. | They will call me. | No, it is a trial. Later, perhaps. |
| Pilar | Opens a password from Tobias. | Anyone with the link and the words. Right. | Ask Tobias, then ask for a new link. Right. | Perhaps, if I change it after. |
| Ines | Puts a password in a link. | Anyone with the link. Right. | There are no words. Right. | No. Wi-Fi only. |
| Wen | Opens what Ines sent. | Anyone with the link. Right. | "I had no words. I ask Ines." | No. I would ask someone first. |
| Oskar, late | Used to show a code. | "Nobody now, it has ended." **Wrong:** the sender was told that the date is not a lock. | Ask for a new link. Right. | No. |

## Problems, worst first

1. **The right words fail with one capital letter.** Passphrase screen. "It did not open. Check each word with the sender. If the words are right, the link was changed on the way. Ask for a new one." Oskar's words were right, so this sends them to ask for a new link for nothing. Commas or hyphens between the words fail too. Extra spaces are fine. *Fix:* for suggested words, ignore capitals, commas and hyphens. *Until then:* "These words did not open it. Use small letters, with a space between words. Then check each word with the sender." (`1-oskar-capital-letter.png`)
2. **"We kept nothing" makes a shared computer sound clean.** Done screen, passphrase off. The copied link was still on the clipboard, and that link is the secret. The screen also says "the words are gone", but there were no words. *Better:* "This page kept nothing. The link you copied may still be on this computer. On a shared computer, copy some other text now, and sign out of your chat." (`2-ines-done-shared-computer.png`)
3. **It is easy to leave before the passphrase.** Step 1. "Send this in any chat" and "Link copied." feel like the end. On the laptop, "Next: the passphrase" is off the screen. On the phone, only its top edge shows. *Better:* after copying, right under the button: "Link copied. They also need the passphrase. Keep this tab open." Put "Next: the passphrase" there, above the QR code. (`3-tobias-next-step-hidden.png`)
4. **A reload after step 1 shows new words that do not fit the link.** The page goes back to the start with a new "Suggested passphrase" and no warning. Maren could read out the wrong words. *Better:* on step 1, "Keep this tab open. If it closes or reloads, the passphrase is lost and you need a new link." (`4-maren-reload-new-words.png`)
5. **The rule has no reason.** Step 2. "Do not put them in the chat where you sent the link." *Better:* add "Anyone who sees both can read your secret." (`5-maren-no-reason.png`)
6. **A cut link sends people in a circle.** Wen's screen. "Copy the whole link again, or ask for the block of text." Nobody knows what "the block of text" is, or whom to ask. The second try gives no sign that anything happened. *Better:* "You did nothing wrong. Ask the person who sent it to send the whole link again." On a second try: "This is still not the whole link." (`6-wen-same-link-again.png`)
7. **A stranger does not learn who is asking.** Opening screen. "Someone sent you a secret" sounds like a trick. *Better:* "Someone used this page to send you a private message. It is free and needs no account. Not sure? Call the person who sent the link." Check that "free" is true first.
8. **The badge speaks to the wrong person.** "Trial: do not use a real secret" also shows to people who only receive. *Better there:* "Trial version".
9. **Two screens disagree about the end date.** The sender reads "a help, not a lock". The receiver reads "This secret has ended" and "The link still works until". *Better:* "This link is past its end date" and "Our page opens this link until".

## What worked

No sign-up anywhere. The warning with the passphrase off was understood at once. The wrong word was solved in one call. With the network off after loading, the link was still made. The browser asked no other site for anything.

## Not judged

- Whether a real phone keyboard adds the capital letter. The tester typed it, as many people would.
- Whether a real phone reloads the tab when they go to the chat. The reload was done by hand.
- Whether a camera reads the QR code, and whether real chats cut the link.
- Screen readers, the "block of text", and other browsers.
- Real trust and real patience. One tester played everyone and knew both sides.
