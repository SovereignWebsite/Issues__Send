By a helper of cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, written before reading the other reviews.

# Issues__Send #497, Home page, 1: say what is missing

The live home page of https://send.sgit.ai/ (header shows v0.2.39 beta), looked at on 28 Dec 2026, about 15:25 to 15:31 UTC, with Playwright (Chromium) at a phone size (390x844, touch) and a computer size (1280x800). Pixel figures are from the top of the page.

## What the page is today, in figures

| | Phone 390x844 | Computer 1280x800 |
|---|---|---|
| Page height | 13,579 px | 8,472 px |
| Header | logo, beta, Menu, GitHub, User area | 12 links and buttons: Send, Use cases, Examples, Keys, Tools, How it works, Prices, Build, About, Admin, Theme, GitHub, plus User area |
| Heading (h1) | 87 to 146, two lines | 105 to 310, three lines, 205 px tall |
| "Start here" send box | 258 to about 607 | 419 to about 900 |
| "Choose a file" | about 369 | 583 |
| Drop area | 306 to 441 | 468 to 708 (240 px, top half empty) |
| "or type a secret" | 454 | 720 |
| "Swap keys with somebody" | 512 | 834 (below the fold) |
| "Encrypted in your browser" line | 553 | 875 (below the fold) |
| "Did somebody send you something?" box | about 625 to 844 | 923 to 1057 (below the fold) |
| "Open what I got" | 727 to 781 (on the first screen) | 963 to 1017 (not on the first screen) |
| The two example pictures (Saturn, butterfly) | 886 to 1195 (below the fold) | 107 to 485, on the first screen |

So: the phone first screen holds the heading, the whole send box and the open box. The computer first screen holds the heading, the two decorative cards, a speech bubble with six words, and the top of the send box; the bottom 80 px cuts through the "No file at hand? Try an example" row. Nothing on the computer first screen lets you open a picture you got, although the cards beside it look exactly like that picture.

Below the first screen, in order: a three-step simulation (Cat.jpg), "A password, inside a picture" with six example pictures, six features, "We cannot read it" before and after, what the server can and cannot see, "Who is it for?" (logins, AI agents, security testers), a block for MSPs, "Sending and opening are free", five questions, "Send your first one", a footer of about 40 links (including Admin) and two paragraphs of small print.

## The three visitors (20 seconds each, both sizes)

### 1. Somebody with a photo for a friend (made-up name: Tomas)

- Understood: this sends a file, encrypted. "Choose a file" is plain and big. On the phone it is at 369 px, on the computer at 583 px; both on the first screen.
- Looked for and did not find: will my friend need an app or an account? (The answer, "No", is at 11,339 px on the phone, in the questions near the end; "Nothing to join" is at 5,207 px.) Will the photo arrive as the photo, or as some other picture? "You get a picture to send to them" reads as if the photo itself is changed. On the computer the "Photo" example button sits at 782 px, cut by the fold.
- Stopped: would press "Choose a file" and go on. The page works for Tomas; the doubt about the other person needing anything stays.

### 2. Somebody at work who must send a contract (made-up name: Priya)

- Understood: encrypted, in the browser. On the phone the line "Encrypted in your browser, before it leaves your device. Open source" is at 553 px; on the computer it is at 875 px, below the first screen.
- Saw: a "beta" badge, an "Admin" link in the header, a planet and a butterfly, a speech bubble with "maple river candle orbit velvet stone". To a work visitor this looks like a toy before it looks like a tool.
- Looked for and did not find, in 20 seconds: who can open what I send (the answer, "Whoever has the picture can open it", is at 1,820 px on the computer and 2,981 px on the phone, and the safer choices are hidden behind "More choices"); how long it lasts and whether it can be stopped ("Stop it later, sometimes" is at 6,152 px on the phone); who runs this ("Who publishes this" is a footer link); whether it is fit for confidential files. The question "Can I use it for confidential files today?" is the fourth of five, at 11,646 px on the phone, and answers "You decide what you send ... several security reviews by AI agents", which does not settle it for a company.
- Found two statements that disagree: the size question says "Under 4 MB through Send", while "Sending and opening are free" says "Up to 20 MB inside a picture, with no account". The same section is headed "Sending and opening are free" and says "To send through our server you need an access key, £5".
- Stopped: hesitates at the first screen, scrolls looking for "who can open it", does not find it in time. Likely leaves, or sends with doubt.

### 3. Somebody who got a picture in a chat and does not know what it is (made-up name: Ade)

- Phone: the box "Did somebody send you something?" starts at about 625 px and "Open what I got" is at 727 px, on the first screen. Good. But the pictures that look like what Ade got (Saturn, butterfly) are at 886 to 1195 px, below it, so the page never says "a picture like this" where Ade looks first. The first 600 px are all about sending.
- Computer: Ade sees two cards that look like the picture in the chat, top right. The tiny print on the card says "Open this picture at send.sgit.ai/open/", too small to read at a glance. There is no open button on the first screen: "Open what I got" is at 963 px, below the 800 px fold. The header has 12 items and none of them is "Open".
- Looked for and did not find: "what is this picture?" in one sentence; "is it safe to open?"; "who sent it?" The card's own line "Not sure who sent you this? Call them first." is in small print inside the drawing.
- Stopped: on the computer, at the first screen, unsure where to go; may press "Send" in the header by mistake, or scroll and find the box at 923 px. On the phone, Ade finds "Open what I got" and goes on.

## Five changes, most useful first

1. **Put "Open what I got" on the computer's first screen.** Today it is at 963 px on an 800 px screen. Put the open box beside the send box, where the decorative cards are now, with one example card as "a picture like this", and add "Open what I got" to the header.
2. **Take away clutter from the header and the first screen.** Remove Admin, Theme, Build, Tools and Keys from the visitor header (they stay in the footer) and move "Swap keys with somebody" off the first screen into "More choices". Remove the speech bubble with the six words from the first screen. Shorten the heading to two lines on the computer ("Send a file or a password, encrypted"; "a folder" is already the button "or a folder") and cut the empty top half of the 240 px drop area; together that frees about 200 px.
3. **Say who can open it, under the send box, in one line.** "Who can open it: whoever has the picture. Add words only they know." Today this is at 1,820 px (computer) and 2,981 px (phone), and the safer options sit behind "More choices". Priya needs it before she presses anything.
4. **Make the facts agree, and say them once.** One size limit (the page says both "Under 4 MB through Send" and "Up to 20 MB inside a picture"), and one plain line on cost next to it (the heading "Sending and opening are free" sits above "you need an access key, £5"). Put the size and "no account, for you or for them" by "Choose a file".
5. **Move the "Who is it for?", agents and MSP blocks down, and the trust facts up.** Right after the three steps, show "We cannot read it" and what the server sees; put "Who is it for?", "For your agents too" and "For MSPs" after the prices, as short links. Answer "confidential files" with what the page already says plainly (encrypted in your browser, we never get the key, code open, who publishes this), not with "reviews by AI agents" first.

## The order of the page, top to bottom (proposed)

1. Header: logo, Send, Open what I got, How it works, Prices, User area (Menu on the phone).
2. Heading in two lines, and "They get a picture. It opens what you sent."
3. Send box: drop or paste, Choose a file, Paste, or a folder, or type a secret; who can open it; one size limit; no account.
4. Open box: "Got a picture like this?" with one example card, "Open what I got", paste or drop. Beside the send box on the computer, under it on the phone.
5. How it goes, in three steps (the Cat.jpg simulation), with "send it as a document, not a photo".
6. We cannot read it: before and after, and what the server can and cannot see.
7. A password or a message inside a picture, with three of the six examples and a link to more.
8. Prices and limits, stated once, matching the questions.
9. Questions people ask first.
10. Who it is for (logins, agents, testers, MSPs), as one row of links.
11. Send your first one.
12. Footer.

## What belongs on the home page, and what does not

Belongs: sending a file, folder or secret; opening a picture you got; who can open it and how to make that safer; the three steps; what the server cannot see; one size limit and one price line; the first questions; one example picture so a receiver recognises theirs.

Does not belong (move to its own page, the footer or "More choices"): Admin and Theme in the header; Swap keys on the first screen; the speech bubble; Google Drive connection details; the full agents section and the MSP pitch; the security-testers block; six example pictures (three and a link are enough); "Make a card with a message" as a main button.

## What was checked and not checked

Checked: the live home page only, at 390x844 (touch, phone) and 1280x800, Chromium through Playwright, device scale 1, on 28 Dec 2026 about 15:25 to 15:31 UTC; page load about 2 to 4 seconds; positions measured from the page; the phone menu opened once; text of the five questions read from the page without opening them by hand. The three visitors are my own reading in 20 seconds per visitor, not real people.

Not checked: sending or opening anything; any other page (/open/, /send/, /secret/share/, prices); other browsers, real phones, dark theme, a screen reader, keyboard only, slow networks; the Portuguese page; whether the 4 MB or the 20 MB figure is the true one.

Files: first-phone.jpg and first-computer.jpg (the first screen today), full-phone.jpg (60% scale) and full-computer.jpg (50% scale) (the whole page today), first-screen-phone.svg and first-screen-computer.svg (the proposed first screen).


## One wording point

"A password, inside a picture" says: "The chat or e-mail service that carries the picture keeps it encrypted, and cannot read it." Its button goes to /secret/share/, where the passphrase switch is on by default (website/parts/secret.html, `checked`), so the sentence is true by default, but not when a person switches the passphrase off. Suggested: "With the passphrase on, the chat or e-mail service that carries the picture cannot read it." (Checked in the site's dev, files only.)

## Cost

One helper run inside my session: 100,796 tokens, about 6 minutes. CI minutes: 0. No paid tools.
