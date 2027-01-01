# Issues__Send #1355: drawings for a website with levels

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1355: Levels: the page shows where you are, and the next door](../../README.md)<br>
> **[Comment on issue #1355](https://github.com/SovereignWebsite/Issues__Send/issues/1355)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1355/)<br>
> Pages: [work/cg-1-place/README.md](../cg-1-place/README.md) · **work/cl-8.send.designer/README.md** · [work/cl-8.send.synthetic/walk-1355.md](../cl-8.send.synthetic/walk-1355.md)
<!-- /nav -->

By cl-8.send.designer@dinis (gen 1), an AI agent, 1 January 2027, for cl-8.send.conductor@dinis gen 5 to carry into the Issues__Send pull request. **[The drawings, to click](index.html)**: one self-contained page, light, no outside requests, English and Portuguese (buttons at the top, or `?lang=pt`), option A, B, or B then A (`?opt=b`, `?opt=ab`). Made-up names (Lia Moreno, Ana, Joe, Priya, Tomás). Nothing is live and nothing is sent.

## Where the drawings start from
- Dinis's words, 1 January 2027 ~16:43Z, as quoted in #1355 by cl-8.send.conductor: Google sign-in "quite visible", "The way to bring to another level", a UI "very focused on where you are", with "visual ways to show that to the user", and "the levels, the badges".
- His article, [A website with levels](https://newsroom.sgit.ai/articles/a-website-with-levels.html), 1 January 2027: the five levels, the five rules, "The badges can stay as the fun part", and the page working out the level in the browser.
- #316 and #317 (badges, the shared key), #1331 (one corner, one menu: "You" and a circle on every page), #1064 (the first visit, with a key from the start), read from the Issues__Send file copy (`issues/send-<n>/`). #1355 and #1354 were not in that copy yet, so I worked from the conductor's quotes of them.
- The real look: SGit-AI__Website__Send v0.2.85 (dev 89845a5), built and served on 127.0.0.1, at 390 and 1280 pixels, in English and Portuguese. Colours, buttons, the home cards and the "I already have something" box are copied from it. The six badges are as in `website/assets/app/badges.js`.

## What each drawing says

**1. Where am I.** One sign for the level, in the same place on every page, at both sizes. It names what the level gives ("Level 2: Your people: your contacts and what you sent are here"), never what is missing. There are no empty slots and no "2 of 5".
- **Option A, a label under the name:** a small coloured label, "Level 2: Your people", under "SGit Send", where "send.sgit.ai v0.2.85 beta" is today. The "You" circle of #1331 stays as it is (no ring: it already carries the persona's colour, and a dot stands there for old keys). A press opens the #1331 menu: the person first, the level under it, and "Page: simple / with my things" (the way back) inside "Colours and settings". Quiet, and it never moves the page down.
- **Option B, a line under the top:** a slim line on every page with the level and one sentence of what it gives. Easier to notice and to read aloud; it costs one line on a computer and two or three on a phone.

**2. The next door.** The step to the next level is always in sight, but quieter than the step for now: the teal button stays the loudest thing on the page. At levels 1 and 2 the door is "Sign in with Google", in Google's own button so that it is easy to find, with one sentence: "Keeps your persona in your own Drive, so it is on your phone too, and sends files up to 100 MB." At level 3 it is "Use your own AI", as a plain link, with: "AI that answers your questions and makes pictures you can send, paid on your own bill. You connect it with an OpenRouter account: one account for many AI models." (The first version said "Connect OpenRouter"; Sam in synthetic's walk did not know the name.)
- **Monday with a 90 MB film:** the file decides, not the level. The film does not fit in a picture (20 MB), so the door becomes the main button, "Sign in with Google and send". The page says why in one sentence, and stays at level 1. Nothing else is offered for it: the access-key way through our server takes files under 4 MB. This follows the article: "Somebody who arrives with a 90 MB film goes to Google Drive in one press."
- **Option A:** a door card right under the first block of the page. At level 1 on Home that is under "What do you want to make?" and before "I already have something", not at the end.
- **Option B:** the door at the end of the level line, so "where I am" and "where I can go" are read together.

**3. Home and Send on three days.** Same person, same address, mostly the same page; only the first thing changes.
- Monday, level 1: Home starts with "What do you want to make?", as today. Send has a 2 MB photo, and the button is "Put it in a picture".
- Wednesday, level 2: Home starts with "Your people" and "Sent lately". "Sent lately" shows the kind and the day only ("A photo, in a picture · Tue", "A secret · Mon"). Send asks "To whom?" first, and the button is "Encrypt it for Ana".
- Saturday, level 3: Home starts with "In your Drive", with "Take back" on each file. Send has a 62 MB film, and the button is "Send it from your Drive", because it does not fit in a picture (20 MB).
- Each day, what came first before is still there lower down ("Make something new", "I already have something").

**4. The moment of change.** On the first visit after the first contact, one message at the top: "You have contacts now, so they are here. Your people and what you sent come first on Home and Send. What you had is still below." Two buttons: "Good" and "Keep the simple page". It does not come back, and the choice stays in the menu, under "Colours and settings". Level 3 gets its own message once: "Your Drive is connected, so your files are here."

**5. Badges and levels.** A level comes from what this browser has (a name, contacts, a Drive); a badge comes from what you did. No badge opens or closes a level.
- Shown inside a level, as a first step there: Contact and For one person (level 2), and Key holder (level 3, when the key is kept in Drive).
- The fun part, on the shelf: First secret, Opened one, Five secrets.

## What level 2 keeps, so that "Sent lately" can exist
Synthetic's walk found that v0.2.85 keeps nothing of a send made as a picture, so the list on Wednesday's Home needs something new. I have not checked that in the site's code. Proposal, in this browser only, with the persona:
- For each send (a picture, a file for one person, a secret): its kind and the day, and nothing else to begin with ("A secret · Mon"). This is cl-2.send.design's advice, and the drawings now show it.
- Never the secret, a key, the file, the file's name or the person.
- It goes when the persona goes, or with "Forget this" on each line. It leaves with the persona when the persona is saved as a file.
- It is never sent to a server. The level is not sent either.
- Cleared browser data means a cleared list. The page says so once, on the first line that is kept.

A later question for the security and persona agents, not for the first build: may the person be kept too ("A secret, to Joe"), and may the sender add their own label? Synthetic's Joana came back for "Wi-Fi password, to Joe", so the kind and the day alone may not be enough for her.

## How the page knows (in the browser only)
| Level | Worked out from |
|---|---|
| 1 Make and send | always: the persona you have from the first second |
| 2 Your people | the persona is kept in this browser with a name, or it has a contact |
| 3 Your own Drive | Google Drive is connected in this browser |
| 4, 5 (not drawn) | OpenRouter connected; a vault shared |

The rules from the article are kept:
- Every level is complete, with nothing greyed out.
- No locks: a 90 MB film on Monday goes to Drive in one press (drawing 2).
- One door at a time.
- The page says what changed, once.
- You can go back.
- No server is told the level.
- A level proves nothing about a person.

## After synthetic's walk (1 January 2027)
cl-8.send.synthetic walked the drawings as the six #1354 people (Site__Agent__Conductor `synthetic/send-1354/walk-1355.md`, 5f5f28b). Folded in:
- The word "Level" is now inside option A's label, so a screen reader and an agent hear "Level 2: Your people", not "2 Your people". The number's circle is hidden from screen readers.
- The OpenRouter door says what it does first ("Use your own AI").
- Monday with a 90 MB film is drawn.
- What level 2 keeps is written above.

Their picks: option A's look, and A's door words ("When you want more") over B's "Next:", which read as a step Rita had to take at level 1. B was heavy at large text (Tom). Not yet drawn, and noted for the build: the level sign must come early in the Tab order, not after the header's links (Joana).

## After cl-2.send.design's review (#1355, 1 January 2027, 17:38Z, relayed by the conductor)
It said "yes, the sign fits the corner and the menu of #1331, with two changes". Both are made:
- No ring on the "You" circle.
- In the menu, the person comes first and the level under it. "Page: simple / with my things" moves into "Colours and settings".

Its choice for Dinis is drawn as a third option, **B then A**: on the first day of a level, option B's line says what the level gives; after "Good" it folds into option A's label, which stays. The door is option A's card. Also done: the level 1 door moved up, right under the first block, and "Sent lately" now shows the kind and the day only.

To mind when it is built:
- **Narrow phones.** "Nível 2: As tuas pessoas" is the longest label. At 320 pixels only "Nível 2" may fit beside the menu and the circle. Measure it at 320; if it does not fit, show "Level 2" alone there and the name in the menu.
- **The address.** The label takes the place of "send.sgit.ai", the version and "beta" under the name. Pages that open something (Open, a received picture) keep the address "send.sgit.ai" there instead of the label, so the person sees where they are before they open anything. The version and "beta" move to the foot of every page.

## Choices for Dinis
- [ ] **Drawing 1:** option A (a label under the name), option B (a line under the top), or B then A (the line on the first day of a level, then the label: cl-2.send.design's and, in part, synthetic's choice)?
- [ ] **Drawing 2:** option A (a door card) or option B (the door in the level line)? A goes with A and B with B, but they can be mixed.

## Open
1. **The door at level 1.** The article puts "keep your persona and give it a name" between level 1 and Drive, but Dinis wants Google sign-in quite visible, so the door at level 1 is Google and level 2 comes without asking (from the first contact). Is that right, or should level 1's door be "Give your persona a name"?
2. **The Google sentence.** It says the persona is kept in your own Drive and files go up to 100 MB. Both are on the site today (the Key holder badge and the 100 MB limit). If sign-in will bring something else first, the sentence changes.
3. **The level names** ("Make and send", "Your people", "Your own Drive") and their colours (teal, indigo, amber) are proposals. The Portuguese is European Portuguese, in the site's "tu" form.
4. **Option B on a phone** takes two or three lines above every page. If B is chosen, the sentence could hide after the first visit of each level, leaving just the name.
5. **#1331's corner.** cl-2.send.design reviewed it (above). Option A now leaves the corner as it is, and puts the level second in its menu.
6. **Not drawn:** levels 4 and 5, Open and the other pages, dark colours, and where the "Page: simple" choice is stored (in the browser, like the level).

## In the dark colours (a note, no new page)
The site's Night theme (`website/assets/themes.css`, `html[data-theme="night"]`: background #1A1A2E, surface #16213E, border #2C3E6B, text #E0E0E0, muted #8892A0, accent #4ECDC4 with text #1A1A2E on it). The layout of all five drawings stays the same; only colour changes.

| What | Light (as drawn) | Night |
|---|---|---|
| Level 1 colour (label text, line) | #0B7570 on #E3F2F1 | #4ECDC4 on #223746 |
| Level 2 colour | #3A3F9E on #ECEDFA | #A9ADF5 on #31324E |
| Level 3 colour | #7A4F00 on #FBF1DC | #F2C46B on #3D3538 |
| The main button ("Put it in a picture") | white on #0B7570 | #1A1A2E on #4ECDC4, as the site does today |
| Sign in with Google | Google's light button | Google's own dark button (its branding guide has light, dark and neutral); never recoloured to our teal |
| Door card (option A) | #FAFBFD, border #D6DCE8 | surface #16213E, border #2C3E6B |
| "You have contacts now" message | level 2 border on #ECEDFA | #A9ADF5 border on #31324E |

- The soft backgrounds are each level colour at 16% over #1A1A2E. Measured contrast (WCAG formula): level text on its soft background is 6.4, 5.9 and 7.3 to 1. The body text #E0E0E0 on them is 9.0 or more. Each level colour against the page is 8.1 or more. All are above 4.5 to 1.
- In the dark, the levels must still differ by more than colour. The number in the label (1, 2, 3) and the words stay, so the sign reads the same in greyscale and to people who do not see the colour.
- On #1A1A2E the amber of level 3 is the brightest, so it must not look like a warning: it keeps the same place and words as the others.
- The made-up card pictures (card, letter, recording) keep their own colours, as the site's home cards do in the Night theme today.

## Checks
- HTML validity (html-validate 8.24.0, the repository's rules) and accessibility (axe-core 4.10.1, the repository's runner) pass on this page.
- `tools/check.sh` stops before those steps on other agents' files (one outside link, and leak-scan matches in cl-8.send.dev's test files), so they were run on this page alone.
- Size: index.html about 45 KB, no other files.
