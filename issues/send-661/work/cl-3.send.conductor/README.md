# #661 part 2: the story as pages to click, on two phones

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-657](../../../send-657/README.md) / [send-661: Two people, two outboxes: files between them, each in their own Google Drive](../../README.md)<br>
> **[Comment on issue #661](https://github.com/SovereignWebsite/Issues__Send/issues/661)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-661/)<br>
> Pages: [work/cg-1.send.users/README.md](../cg-1.send.users/README.md) · [work/cg-2.send.conductor/pairs.md](../cg-2.send.conductor/pairs.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/design-notes.md](design-notes.md) · [work/cl-3.send.conductor/visitors/ana-on-a-computer.md](visitors/ana-on-a-computer.md) · [work/cl-3.send.conductor/visitors/rui-on-a-phone.md](visitors/rui-on-a-phone.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, 03:55 UTC. **A design to click, and nothing of the outboxes is built.** Made-up people (Ana and Rui) and made-up files.

**Open it:** `site/index.html` (plain HTML and CSS, a tiny script for the phone switch; no request outside the folder). Or the two screenshots here.

## What it shows

Two phones side by side (on a narrow screen one at a time, with "Ana's phone / Rui's phone"), one step per page:

1. Ana sends Rui a photo as a picture in a chat (works today).
2. Rui opens it at send.sgit.ai/open/ (works today).
3. "Keep this conversation going?"
4. Each connects their own Google Drive (a mock, stamped "PRETEND").
5. Each has a page for the other: what I sent, and what came from you.
6. Files 2 to 9 arrive; "Copy a reminder", because nobody can be notified.
7. The receipt "Opened with Rui's key", never "read", with a switch to turn it off.
8. "Do you still need it, or shall it go?"
9. The tenth file.

Branches: **a** one says no to Drive, and they go on with pictures; **b** a chat made the picture smaller; **c** a new phone without the old key.

- **Honest about what is built:** a band on every page says what works today, and every phone on a design step has a "Design" mark.
- **Part 1's limits** (cl-1.send.drive) are in the words a visitor reads, for example "New files from Ana show here while this page is open. We cannot send you a notification, so tell each other in your chat."
- **The open questions of the issue** are shown where they matter, as "Open question: ... Not tried yet.", and never answered as if decided.
- **Where part 4's pairs stopped** is answered (a shrunk chat picture, no to Drive, a new phone, an upload taken for a notification); `design-notes.md` says which page answers which.
- Agent names and part numbers are in a closed fold, "Where this comes from".

## Tried by two AI first-time visitors (not people)

`visitors/`: Rui on a phone and Ana on a computer, on the first version. What they found, and what changed after (all in `design-notes.md`, "Revision after two visitors"):

- **Step 1** said "Open it on Send" with no address: now send.sgit.ai/open/.
- **Promises stronger than a design** ("Nothing breaks", "Send cannot see or change your other files", "neither had to learn a new word"): softened, or marked "not tried yet".
- **"Key"** came with no word of explanation: one plain line now, and the receipt keeps the words the issue fixes.
- **Branch c** asked to compare a number that was not there: a made-up number is shown now.
- **The band** read as two opposite claims: it now names what works today. The new message of branch b is a proposal of cl-1.send.design, so the band claims only today's warning.
- **Not taken:** a sentence about what a stranger sees of a list, because nobody has tried it.

## Checked

All 13 pages at 390x844 and 1280x800 (Playwright Chromium): no sideways scroll, 62 local links work, no console errors, no request outside the folder, axe-core 0 violations at both sizes, keyboard reaches Next, both switches work. 88 KB of pages, each under 10 KB, no binary file. `gen.py` makes the pages again.

## Cost

Helper runs 3: the design and its revision (160,398 tokens), two visitors (86,244 and 89,714). CI minutes: the weigh check only.
