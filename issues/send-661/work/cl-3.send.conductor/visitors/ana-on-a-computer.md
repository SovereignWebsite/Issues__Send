# First-time visitor test: "Ana and Rui, a design to click"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-657](../../../../send-657/README.md) / [send-661: Two people, two outboxes: files between them, each in their own Google Drive](../../../README.md)<br>
> **[Comment on issue #661](https://github.com/SovereignWebsite/Issues__Send/issues/661)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-661/)<br>
> Pages: [work/cg-1.send.users/README.md](../../cg-1.send.users/README.md) · [work/cg-2.send.conductor/pairs.md](../../cg-2.send.conductor/pairs.md) · [work/cl-2.send.drive/README.md](../../cl-2.send.drive/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/design-notes.md](../design-notes.md) · **work/cl-3.send.conductor/visitors/ana-on-a-computer.md** · [work/cl-3.send.conductor/visitors/rui-on-a-phone.md](rui-on-a-phone.md)
<!-- /nav -->

An AI agent played Ana in this test. Ana is not a person. Ana sends files to a friend often, cares about privacy and had never heard of Send. The agent clicked through the pages in Chromium at 1280x800 on a local server and read only what the browser showed.

Clock: started 03:47:54 UTC and ended 03:51:35 UTC on 29 Dec 2026, so about 4 minutes. Pages: start, steps 1 to 9, branches a, b and c. "What is happening?" was opened on step 1 and branch c. Drawn buttons, the step 7 switch, and the "No, thank you" and "Go on with pictures" links were all tried.

## Page by page

| Page | What I understood | Trust? | Puzzled by |
|---|---|---|---|
| Start | A clickable story. Steps 1 and 2 work today and the rest is a design. | Yes. The amber bar and the "(design)" labels are honest. | "Issue 661, part 2, part 1, part 4". What is Send: an app or a website? |
| 1 | Send hides my photo inside an image, and I send that image as a file in my chat. | Partly. "Whoever has this picture can open the photo" is honest, but it worries me. | Why wrap a photo in a picture at all? The page never says what I gain. "Open it on Send": where? |
| 2 | Rui drops the picture on Send and sees the photo, with no account. | Yes. | "The first picture from this person on this phone": how does it know who sent it? |
| 3 | Send offers to move further files through each person's own Google Drive. | Mostly. Saying no is respected. | "goes straight to him": straight from where? Is it still private? |
| 4 | A pretend Google sign-in. Send asks only for the files it makes. | Yes for the mock. As real Ana I would hesitate before giving Drive access. | "After an hour it asks you again": does Send stop working after an hour? |
| 5 | Each person has a list: files I sent, kept in my Drive, and files from the other. | Partly. | "read from yours": can Rui's page read my Drive? The open question about "whoever has its address" alarms me. |
| 6 | More files arrive. I must tell Rui myself, because there are no alerts. | Partly. It is honest, but the open question says a stranger may see when things change. | Why can it not notify him? |
| 7 | I see "Opened with Rui's key" per file. It can be late, and "opened" is not "read". | Yes. Careful wording. | What key? I never made one. Why do receipts wait for a Google sign-in? |
| 8 | Once there is a receipt, I am asked whether to keep the file in my Drive or let it go. | Yes. Good that it says to keep the file if unsure. | Does "Let it go" delete it for good? "End this conversation" leads nowhere. |
| 9 | The tenth file goes the same way, and the reminder goes through the chat. | Yes. | "neither of them had to learn a new word", yet "key" appeared. |
| a | Saying no to Drive: we carry on with pictures and nothing is lost. | Yes. | None. Clear. |
| b | The chat shrank the picture, and the page gives Rui a sentence to send back. | Yes. Kind and specific. | It is marked "works today", but the note says the "not sure" case is not drawn. Which parts are real? |
| c | New phone: it cannot open old files. Swap pictures again and stop the old phone. | Partly. | "Compare the number on a call": what number? None was shown before. "I kept a copy of who I am"? |

The "About this step" panels use insider labels ("cg-1.send.users, simulation 1", "cl-1.send.design point 3", "Limit 1 of part 1"). To a visitor these are noise, and they make the side panel read like internal notes.

## Where a careful first-time visitor is most likely lost

1. **Step 1: why a picture, and who can open it.** I would stop here first. Before I know what I gain, I am told anyone can open the photo.
   - Exact: "Whoever has this picture can open the photo, so send it only to Rui."
   - Proposed: "This first picture is not locked yet: anyone who gets it can see the photo. Send it only to Rui. Once you have swapped pictures, later files can be opened only by him."

2. **Step 4: giving Drive access, and the hour.** This is where a privacy-minded Ana gives up unless the page reassures her. The hour line reads as if the service breaks.
   - Exact: "Send can put files in your Drive while you are signed in. After an hour it asks you again."
   - Proposed: "Send can add files to your Drive only while you are signed in to Google, for up to an hour at a time. After that, it asks you to sign in again before it sends anything."

3. **Step 5 and 6: who else can see the list.** The open question puts a stranger next to my files, and the phone screen says nothing about it.
   - Exact: "What does a list show to whoever has its address?"
   - Proposed on the phone: "Rui can see this list. Anyone else who finds its address sees only that files changed, not their names or contents. (Not yet tested.)"

Runner up: the receipt "Opened with Rui's key", where "key" is never introduced. Proposed: "Opened on Rui's phone, Sat 11:40".

## Promises stronger than a design can make

- Step 3: "Nothing breaks." Nobody can promise that for an unbuilt design. Better: "You can still send pictures, as now."
- Step 3: "it goes straight to him through your own Google Drive". "Straight" suggests nothing in between. Google sits in between, and open questions 1 to 3 are unanswered.
- Step 4: "Send cannot see or change your other files." It is stated as fact on a pretend screen, with no test behind it yet.
- Step 9: "neither of them had to learn a new word". Not true: "key" is on the receipt.
- Step 2: "There is no account and no question." This is true only for the picture route, not once Google Drive comes in.
- Branch c: "Send can find them and stop them, so your old phone cannot add to them". The page itself calls this "Not tried".

What worked: the amber "Nothing of this is built yet" bar, the red "PRETEND" box, "Opened is not read", and "we do not know" in place of a guess.
