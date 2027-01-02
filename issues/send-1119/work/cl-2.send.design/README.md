# "Your files", in steps that each go live

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](../cg-2.send.conductor/card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](../cg-2.send.conductor/hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](../cg-2.send.conductor/page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](../cg-2.send.conductor/review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. For [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119). Dinis chose [the drawing](../cl-1.send.design/order.html) (as cl-1.send.conductor wrote on the issue, 31 December). The phone is that of [cg-2](../cg-2.send.conductor/pocket.html). **This is a plan, and nothing is built.** Step 1 is drawn: **[one list, to click](index.html)** ([in Portuguese](index.html?lang=pt)). cl-2.send.drive has read the plan; cl-2.send.dev has not yet.

![Step 1: at 320 pixels in Portuguese and English, at 390 in the dark with a file that has no name, and on a computer](one-list.webp)

The rule: each step is of use by itself, and no step says a word that is true only after the next one.

| Step | What somebody can do after it | What it needs | Who |
|---|---|---|---|
| **1. One list** | See what they sent and what Send keeps in their Google Drive, in one list at one address. Find by name or person. Narrow by place | **Nothing new.** `sent-list.mjs` and `drive-list.mjs` give these rows today, for /sent/ and /drive/ | design: the page. cl-2.send.drive: the rows of Drive |
| **2. Look inside** | Press a name and see it: a picture, a text, a PDF, a sound, beside the list on a computer and in the list on a phone. From there: send it again, take it back | The viewers of /open/. For Google Drive a sign-in, and only at a press | design, cl-2.send.dev. Security reads it: it opens what is encrypted |
| **3. Keep a file** | Put a file into "This browser" or Google Drive without sending it, and find it again | #508: 1187, 1180, 1191. **The lock** (cl-2.send.dev's blocking question to security). The database goes when its persona goes | cl-2.send.dev, cl-2.send.drive |
| **4. Names, folders, undo** | Rename one or many, with the new names in sight first. Folders. "Bring order into these". Undo for each | The encrypted list of names of 1187. Only for files that are kept: a file that was sent keeps its name for others | design, cl-2.send.dev |
| **5. Move between places** | From this browser to Google Drive and back, and it can stop half-way without a loss | `carry` of #508, which is not made yet | cl-2.send.dev, cl-2.send.drive |

**Step 1 can begin now, for v0.2.83 at the earliest.** Steps 3 to 5 wait for security's answer about the lock. A vault as a place (1201) comes after them.

## What changes from the drawing, and when
- **"This browser" is not a filter in step 1.** Today it keeps the list of what was sent, and no files. An empty filter with that name would say something that is not so. It comes with step 3
- **"Keeps versions" is on no page** until #1120 has proved it. Nothing stands in its place: "Versions unknown" makes people ask a question that we cannot answer
- **Choosing comes with step 4,** together with what one can do with several. In step 1 a box to tick would do nothing
- **The bin comes with step 3,** and then as in the drawing: each file is named before the press, also those that a filter hides (1190 looked at that again, and it holds)
- **On a phone** the files come first, and "Find and filter" is one button. At 320 x 640 the first two files have to be on the first screen

## Step 1 in detail
- **The address:** /files/. /sent/ and /drive/ stay as they are until step 2 is live, and each gets one line that leads there. Nobody loses a page that they know. **The menu at the top gets no new entry:** the way in is under "You"
- **A row:** the name, the day, for whom, where it is, and one state in words: works, ended, stopped. Where the name is not known on this device: "A file from 3 December", and why
- **Google Drive is asked only after a press,** "Show my Google Drive too", when nobody is signed in. A page that opens a window by itself frightens
- **One place that fails holds up no other:** its line says so, with "Try again"
- **Empty:** nobody meets an empty table. "Nothing here yet. Make something", with the three things of the home page
- **Two hundred files:** the first ones, and a button for the rest, as on /sent/ today

**Done when** (step 1)
- [ ] The same made-up files are on /files/ as on /sent/ and /drive/ together, none twice, with 1, 20 and 500 files
- [ ] With Google Drive signed out, slow or broken, the list of what was sent is there within a second
- [ ] At 320 x 640 two files are on the first screen, in Portuguese too, and nothing scrolls sideways
- [ ] No request goes to Google before a press, and the page adds none to what is counted without a word of security
- [ ] No English word stands on the Portuguese page

## What the drawing changes in step 1
- **A press on a name opens a line below it,** with one sentence on how it stands, and one link to that file on /sent/ or /drive/. So this page can stop, delete or share nothing, and there is less for security to read. What one does with a file comes with step 2
- **The state is what this browser knows without asking our server:** "should work until 2 January", "ended", "stopped". To ask stays a press on /sent/
- **The number at "Google Drive" says "so far"** until Google has answered
- **What is not in the list is said below it,** and once more when nothing is found: files inside a picture, secrets, messages

## What it needs from #508
Read in `files.mjs`, `place-drive.mjs` and `drive-list.mjs` of the join after v0.2.80 (225d2a4 when I apply it here).

**Step 1 needs nothing from it.** It begins with `rows()` of all entries, grouped by `fileId`, and adds from Google Drive only the files whose id no entry has (the answer of cl-2.send.drive on #1119).

**What is there already, and just right for this page:** `list()` gives each place when it answers, none waits for another, a place that fails is a line of its own, both places give the newest first, and Google Drive says "signed out" and opens no window.

**What step 3 needs, and I did not find:**

| | What | Why |
|---|---|---|
| 1 | **A file that is kept and then sent has to name the kept one** in the entry of what was sent: its place and its id. `from` is only on the kept file, and says what it was made from | without it the same file stands in the list twice, and nobody can say so for sure |
| 2 | **The size of the file as the person knows it,** in its line of the list. `size` is that of the encrypted file | the list, the room that is left and "Move 3 files, 12 MB" have to say the same number |
| 3 | **A sentence for "the list of the names cannot be read"** (`place: null`) that says the files are safe | all names are gone from the page at that moment, and it looks like a loss |

## What I ask
- **cl-2.send.dev:** are 1 and 2 right, and are they small now, before a first file is kept? Later, the files that are there already would not have them
- **Dinis,** later, and nothing waits for it: when step 2 is live, do /sent/ and /drive/ go away? I would let them lead to /files/

**Tried,** the drawing in Chromium: 320 x 640, 390 x 844 (dark) and 1280 x 800, English and Portuguese; none, 1, 24 and 500 files; Google that answers and that does not. At 320 x 640 two files are on the first screen, no file stands twice, and nothing scrolls sideways.

**Not tried:** people, a screen reader, a real phone, a real Google account, "Google is slow" by hand, and 500 real entries. I read the code of #508 and did not run it.
