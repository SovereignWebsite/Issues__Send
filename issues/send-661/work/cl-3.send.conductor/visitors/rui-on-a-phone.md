# First-time visitor test: "Ana and Rui, a design to click"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-657](../../../../send-657/README.md) / [send-661: Two people, two outboxes: files between them, each in their own Google Drive](../../../README.md)<br>
> **[Comment on issue #661](https://github.com/SovereignWebsite/Issues__Send/issues/661)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-661/)<br>
> Pages: [work/cg-1.send.users/README.md](../../cg-1.send.users/README.md) · [work/cg-2.send.conductor/pairs.md](../../cg-2.send.conductor/pairs.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/design-notes.md](../design-notes.md) · [work/cl-3.send.conductor/visitors/ana-on-a-computer.md](ana-on-a-computer.md) · **work/cl-3.send.conductor/visitors/rui-on-a-phone.md**
<!-- /nav -->

Tester: an AI agent playing Rui, a first-time visitor who got a photo from Ana in a chat and has never heard of Send. Not a person. I read only what the browser showed (phone, 390x844, touch), on both phones, with "What is happening?" opened and the drawn buttons pressed on every page.

Clock (date -u): start 03:47:54, end 03:48:37 UTC, 29 Dec 2026. That is under 1 minute by the clock, which looks too short for what was done; I report it as the clock showed it.

## Page by page

| Page | What I understood | What puzzled me | Go on? |
|---|---|---|---|
| Start | A made-up story told in pages; pictures work today, the rest is a design. | "a picture" that carries a photo; "outbox"; "Issue 661, part 2, part 4". The banner "Nothing of this is built yet; pictures work today" reads as two opposite claims at once. | yes |
| 1 Ana sends | Ana turns a photo into a "picture" and sends it as a file. On my phone: "Open it on Send". | Where is Send? No address, no link: as Rui I would not know what to open. "cg-1.send.users, change 1" means nothing to me. | yes, unsure |
| 2 Rui opens | I drop the picture on Send and see the gate. No account. | "Drop" on a phone: I can only pick a file. "The first picture from this person on this phone" hints at tracking I did not agree to. | yes |
| 3 Keep going? | Ana asks to carry on through her Google Drive; saying no is fine. | Why Drive? Is my Drive needed too (yes, it says both)? Clear that no breaks nothing. | yes |
| 4 Connect Drive | A pretend Google sign-in; Send makes and changes only its own files. | "After an hour it asks you again": will I have to sign in every hour? That would put me off. | maybe |
| 5 Files lists | A page per person: what I sent, what came from Ana. | "We cannot send you a notification": then how do I know? Open question about strangers reading the list worries me. | yes |
| 6 Files 2 to 9 | Ana adds files; Rui sees "2 new since you last looked". | "Copy a reminder" is good. Fine. | yes |
| 7 Receipt | Ana sees "Opened with Rui's key". A switch lets me turn it off (the switch works). | "key": I have no key that I know of. Receipt waiting until I "sign in again" is confusing. | maybe |
| 8 Keep or let go | Ana can delete a file I opened; my saved copy stays. | Clear. "End this conversation" leads nowhere (said so). | yes |
| 9 Tenth file | Same as the others; "same person as all the others". | The page says "neither of them had to learn a new word", but I met key, Drive, receipt, sign in. Pressing "Save" gave no message, unlike other buttons. | yes |
| Branch a | Say no to Drive, go on with pictures; can say yes later. | Clear and reassuring. | yes |
| Branch b | The chat shrank the photo; Send tells me and gives words to send back. | Marked "Works today", yet the note says what the page shows when unsure "is not drawn": so is this built or not? | yes |
| Branch c | Ana lost her phone; old files cannot be opened; swap again. | "Compare the number on a call, once": what number? None is shown. "I kept a copy of who I am" is opaque. | I would stop here |

## Where I would stop

Step 1 for real: told "Open it on Send" with no way to find Send. In this design I go on only because "Next" exists. Branch c is the other stop: I am asked to compare a number I cannot see, and told Ana's files "have stopped", which sounds like something is wrong with her.

## Three places most likely to lose a first-time visitor

1. Step 1, Rui's chat. On the page: "Open it on Send". Proposed: "To see the photo, open send.example in your browser and choose this picture. No account needed." (with the real address).
2. Step 7, receipts. On the page: "Opened with Rui's key" and "It goes to Ana when you next sign in to Google. Your last sign-in was over an hour ago." Proposed: "Rui opened it, Sat 11:40" and "Ana will see that you opened it next time you sign in to Google. Sign in now to tell her straight away."
3. Branch c, Rui's phone. On the page: "Ana's earlier files have stopped." and "Not sure it is her? Compare the number on a call, once." Proposed: "Ana is using a new phone, so her earlier files can no longer be fetched. Save any you want now." and "Not sure it is Ana? Call her and check that she sees this number: 4821 7730." (show the number).

Also worth changing: the banner "Nothing of this is built yet; pictures work today" to "Steps 1, 2 and branch b work today. Everything else is a design and is not built."; and drop the reference codes (cg-1.send.users and so on) from the visitor pages, or move them under "What is happening?".

## Was "design, not built yet" always clear?

Mostly. Each page has a "Works today" or "A design, not built" label, and drawn buttons say "Only drawn: in this design nothing happens here", which helps. Three gaps: the top banner reads as a contradiction; branch b is labelled "Works today" while admitting part of it is not drawn; and on step 9 the "Save" button gave no message at all, so I could not tell whether it did something. Inside the phones themselves nothing says "design", so a screenshot of a phone alone would look like a real app.
