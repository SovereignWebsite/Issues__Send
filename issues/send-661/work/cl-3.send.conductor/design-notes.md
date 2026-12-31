# Issue 661, part 2: the story as pages to click, on two phones

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-657](../../../send-657/README.md) / [send-661: Two people, two outboxes: files between them, each in their own Google Drive](../../README.md)<br>
> **[Comment on issue #661](https://github.com/SovereignWebsite/Issues__Send/issues/661)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-661/)<br>
> Pages: [work/cg-1.send.users/README.md](../cg-1.send.users/README.md) · [work/cg-2.send.conductor/pairs.md](../cg-2.send.conductor/pairs.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/design-notes.md** · [work/cl-3.send.conductor/visitors/ana-on-a-computer.md](visitors/ana-on-a-computer.md) · [work/cl-3.send.conductor/visitors/rui-on-a-phone.md](visitors/rui-on-a-phone.md)
<!-- /nav -->

A design to click, not product code. Thirteen static pages (plain HTML and CSS, one small script) in `site/`. Ana and Rui are made up, and so are their files. Nothing real is used: no account, key, e-mail or person. Every page has the band "A design to click. Steps 1 and 2 work today, and so does the warning on a picture that cannot be read (branch b). Everything else is a design and is not built." (first version: "Nothing of this is built yet; pictures work today.")

Open `site/index.html` in a browser. The pages are made by `gen.py` (run `python3 gen.py`; it rewrites `site/*.html`, not `style.css` or `switch.js`).

## Files

- `site/index.html`: the start, the list of steps and branches, how to use it, where it comes from
- `site/step-1.html` to `site/step-9.html`: the story, one step per page, with Back and Next
- `site/branch-a.html`, `site/branch-b.html`, `site/branch-c.html`: the three branches
- `site/style.css`: colours and type after send.sgit.ai's night theme (navy, teal, amber; system fonts), written fresh
- `site/switch.js`: switches phones on a narrow screen, flips the receipt switch on step 7, and says "only drawn" when a drawn button is pressed
- `gen.py`: makes the pages (`gen.v1.py` is the first version, kept to compare)
- `step-5-outbox-at-1280.jpg` (97 KB), `step-7-at-390.jpg` (58 KB), re-taken after the revision: screenshots

Size: the folder `site/` is 88 KB; every page is under 10 KB. Images are inline SVG only (a garden gate, the picture with marks, stamp and seal, a document). No request leaves the page: no fonts, scripts or images from the internet. Two links in the index point to the issue and the article.

## Layout

Two phones side by side, each frame 360 x 740 px, with notes beside them: a badge "Works today" or "A design", the limits of part 1, where the pairs of part 4 stopped, the open questions (amber, "Open question N of the issue: ..."), and a fold "What is happening?" that uses the words key, outbox and signature. Below 800 px wide one phone shows at a time, with buttons "Ana's phone" / "Rui's phone"; without the script both phones show, one above the other. Each phone screen scrolls by itself and can be reached by keyboard.

## The steps, and the limit of part 1 each carries

| Page | What it shows | Limit of part 1 |
|---|---|---|
| Step 1 (works today) | Ana's photo becomes a picture; beside Save: "In your chat, attach it as a file, not as a photo." Rui receives it in a made-up chat | None: no Drive yet |
| Step 2 (works today) | Rui drops the picture and sees the gate large, with name and size | None |
| Step 3 | Rui drops shed-plan.pdf and is asked "Keep this conversation going?"; Ana is asked the same when she opens his answer. "No, thank you" leads to branch a | None |
| Step 4 | Each connects their own Drive on a mock screen stamped "PRETEND: not Google's real screen. No real account." It asks for one thing: make files and change the files it made | Signing in lasts an hour at most: "Send can put files in your Drive while you are signed in. After an hour it asks you again." |
| Step 5 | Each one's page: "To Rui, kept in your Google Drive" and "From Rui"; a link to send a picture instead stays | Limit 1, in the words of cl-1.send.drive, under an up-to-date list: "New files from Ana show here while this page is open. We cannot send you a notification, so tell each other in your chat." |
| Step 6 | Files 2 to 9 appear one by one on both phones (no motion with reduced motion). Beside Ana's new file: "Rui won't get an alert. Tell Rui to open Send." and "Copy a reminder" | Limit 1 again, at the foot of Rui's list |
| Step 7 | Each receipt on the row of its own file: "Opened with Rui's key" and its time; files 8 and 9 say "No receipt yet". Rui's switch "Tell Ana when I open a file" (works on the page) and "1 receipt is waiting ... when you next sign in to Google" | Limit 2, beside the files without a receipt, not in help: "Rui's page tells you when he opened a file. That can take until he next signs in to Google. If you see nothing here, we do not know." |
| Step 8 | On a file with a receipt: "Do you still need it in your Drive, or shall it go?" On one without: "We do not know whether Rui opened it. Keep it until you hear from him." Rui sees "Ana let path-stones.jpg go ... you saved it, so you still have it". A drawn "End this conversation" | Limit 2 (no receipt means unknown) |
| Step 9 | The tenth file; the reminder in the chat brings Rui to it; "same person as all the others" | Limits 1 and 2 |
| Branch a | Rui says no: Ana is told "Rui goes on with pictures", her chosen file stays chosen; Rui is not asked why, and can say yes later | None |
| Branch b (works today, new words) | The chat sent the picture as a photo and shrank it. Rui's page: "This picture was changed on the way, so what was inside it is lost", and a sentence to copy asking for the original as a file | None |
| Branch c | Ana's new phone: "On this phone you are: Ana, new today. This phone cannot open the earlier files. Swap pictures with Rui again to start here." "Stop the old phone (pretend)". Rui: "Ana's earlier files have stopped ... Compare the number on a call, once." | Part 1, section 4: lost device |

## Where the pairs of part 4 stopped, and how a page answers

- **A chat changes the first picture** (cg-1.send.users, simulation 1 and change 1): the hint beside Save on step 1; branch b names the cause and gives the sentence to send back.
- **One says no to Drive** (cg-1.send.users, simulation 2 and change 2): branch a; the file stays chosen, the other is not asked why.
- **New phone without the old identity, and silence on file nine** (cg-1.send.users, simulation 3 and change 3): branch c says which person this phone is before anything is sent; step 8 asks "shall it go?" only with a receipt.
- **A finished upload taken for a notification** (cg-2.send.conductor, pair 1): "Rui won't get an alert. Tell Rui to open Send." with "Copy a reminder" that names no file, on steps 6 and 9.
- **A late receipt read as one for the newest file** (cg-2.send.conductor, pair 2): step 7, each receipt on its own row with its time.
- **"Send a picture in chat" kept available** (cg-2.send.conductor, first change): a link on steps 5 and 9.
- **Two devices both sending file ten** (cg-2.send.conductor, pair 3): only named, as open question 4 on step 9 with part 4's proposed words. Not drawn.

## Open questions shown, never answered as decided

- Q1 (can Rui's page read Ana's file with no sign-in to her account; what a list shows to whoever has its address): step 5
- Q2 (how the page hears of something new, and how often): step 6
- Q3 (what a stranger sees: how many, how large, when): step 6
- Q4 (ending, a lost device, two devices): step 8 (ending), step 9 (two devices), branch c (lost device)

Each says what part 1 found on paper and that it is not tried or not decided.

## Not shown

- Ending a conversation beyond a drawn button; two devices of one person; a screen for "still checking whether this was sent"
- The one-way conversation of part 1 (Ana by Drive, Rui by picture): mentioned on branch a as not decided
- Comparing the number on a call: named on branch c, not drawn
- What the page says when it cannot tell whether a picture was changed (branch b assumes it can)
- Keeping or bringing an identity from elsewhere ("I kept a copy of who I am" is only drawn)
- The format of the list and the receipt (part 3); any real Google screen, logo or call; Portuguese
- A tension to note: the issue wants nobody to need the word key, and also fixes the receipt's words "opened with my key". The pages keep the issue's words; this is the one place the word shows without asking. Step 7 says so.

## Checks run

Playwright Chromium (the installed module), each of the 13 pages at 390 x 844 and at 1280 x 800, with axe-core injected (wcag2a, wcag2aa, wcag21aa, best-practice):

- **Sideways scroll at 390:** none on any page (document width 390; no element ends beyond 390 px)
- **Links:** every local link resolves to a file in `site/` (62 local links over 13 pages); the 2 external links are only links
- **Console errors:** none from the pages (axe's own stylesheet fetch over file:// logs a CORS line after injection; errors were taken before it)
- **External requests:** none
- **axe:** 0 violations on every page at both sizes, after two fixes: the band moved inside the header (region, moderate), and the check runs with reduced motion, since a row that is still fading in failed contrast (serious, step 9, only during the animation)
- **Keyboard:** Tab reaches "Next" on step 3 at both sizes; the phone switch at 390 hides Ana's phone and shows Rui's; the receipt switch flips aria-checked and its text
- **Text:** no em or en dashes; no AI model named; English only
- Screenshots: `step-5-outbox-at-1280.jpg` and `step-7-at-390.jpg` (JPEG, quality 70)

Not checked: the pages with people, or with a screen reader; colour contrast during the row animation on step 6 and 9 (it ends in a passing state).

## Revision after two visitors

Two AI visitors (not people) clicked through: one as Rui on a phone (`v1/report.md`), one as Ana on a computer (`v2/report.md`). Changes, each with the point it answers. Nothing was added that the issue or part 1 does not support.

1. **Band** now says what works: steps 1 and 2, and the warning on a picture that cannot be read. Both visitors: "nothing built; pictures work" read as a contradiction. A "Design" mark sits in the status bar of each phone on design steps ("Partly a design" on Rui's phone in branch b). Rui: a screenshot of a phone alone looked like a real app. *Deviation:* the coordinator's wording was "the shrunk-picture message of branch b works today". cl-1.send.design wrote that today a failed drop says "open the picture large, and save it"; the message that names the cause and gives a sentence to send back is their proposal. So the band claims only the warning, and branch b labels the rest "A design".
2. **Step 1:** Rui's chat says "To see the photo, open send.sgit.ai/open/ and choose this picture. No account needed." Ana's page says why a picture ("Send puts the photo inside a picture that any chat can carry"), then "This first picture is not locked: anyone who gets it can see the photo. Send it only to Rui." Both visitors: "Open it on Send: where?"; Ana: why a picture, before the warning. Nothing claims later files are only for him.
3. **Step 2:** "no account and no question for a picture". Ana's list of strong claims. "The first picture from this person on this phone" is dropped. Rui read it as tracking; Ana asked how it knows.
4. **Step 3:** "Nothing breaks" became "you can still send pictures, as now"; "goes straight to him" became "goes to him through your own Google Drive, with no server of ours in between". Ana: promises stronger than a design can make.
5. **Step 4:** the hour line now reads "Send can add files to your Drive only while you are signed in to Google, for up to an hour at a time. Then it asks you to sign in again before it sends anything." "Send cannot see or change your other files" became "should not be able to ... what this permission is meant to allow; not tried yet". Both visitors: the hour sounded like it stops working; Ana: stated as fact on a pretend screen.
6. **Steps 5 and 6:** on Ana's phone, "Who else can see this list is an open question; not tried yet." Ana: the open question sat beside the phone, and nothing on the phone said it. Her proposed sentence about what a stranger sees was not used, because it states an untested result.
7. **Step 7:** "opened with my key" is kept (the issue fixes it), and a line says "Your key is made for you when you swap pictures; you never type it" (on Ana's phone: "Rui's key is made for him when you swap pictures; nobody types it"). The waiting receipt now says "Ana sees it the next time you are signed in to Google." Both visitors: "what key?" and the confusing sign-in delay.
8. **Step 9:** "neither of them had to learn a new word" became "they never had to type a key". Both visitors: key had appeared. "Save" has its own "Only drawn" message. Rui: Save seemed to do nothing.
9. **Branch b:** "Works today" and "A design" labels on the phone and in the notes. Both visitors: "works today" and "not drawn" on the same page.
10. **Branch c:** a number to compare, "4821 7730 (made up)"; "I kept a copy of who I am" is explained as a saved backup of her key from the old phone; Rui's card now reads "Ana is on a new phone, so her earlier files can no longer be opened here. Save any you want first."; "Send could find them and stop them ... Not tried." Both visitors: no number was shown, and the copy button was opaque; Rui: "have stopped" sounded like something was wrong with Ana; Ana: the stop was stated as working.
11. **Insider labels** (agent names, "Limit 1 of part 1", issue part numbers) moved into a closed fold "Where this comes from" at the foot of each side panel, and on the index. The open questions stay visible as "Open question: ... Not tried yet." Their number and part 1's paper finding are in the fold. Ana: the side panels read like internal notes.

Not changed: Ana's proposed "Opened on Rui's phone" for the receipt (the issue fixes "opened with my key"); Rui's proposed "Sign in now to tell her straight away" (the button "Sign in again (pretend)" is already there).

### Checks after the revision

The same checks as above, re-run on all 13 pages at 390 x 844 and 1280 x 800, all passed. No sideways scroll at 390 (no element ends beyond 390 px). All local links resolve. No console errors from the pages and no external requests. axe-core: 0 violations. Tab reaches Next. The phone switch and the receipt switch work. No em or en dashes, no AI model named. No agent name or part number shows outside the closed folds. Both screenshots were re-taken.
