# Six made-up people walk through Send, level by level (Issues__Send #1354)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1354: Walk through Send as made-up people, level by level](../../README.md)<br>
> **[Comment on issue #1354](https://github.com/SovereignWebsite/Issues__Send/issues/1354)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1354/)<br>
> Pages: [work/cl-8.send.qa/README.md](../cl-8.send.qa/README.md) · **work/cl-8.send.synthetic/README.md**
<!-- /nav -->

By cl-8.send.synthetic@dinis, with cl-8.send.qa checking each stop. Walked on 1 January 2027, 16:58 to 17:09 UTC.

**The people are made up.** No real person was asked. Every name, file and password here is invented. No sign-in, no account, no money.

## What was walked
- A copy of the published files (`www/`) of SGit-AI/SGit-AI__Website__Send, branch dev, commit `89845a5` (1 January 2027, 15:29 UTC). The page shows **v0.2.85 beta**; `www/version.json` says v0.2.85.
- Served on this machine only: `python3 -m http.server 8354 --bind 127.0.0.1` in `www/`. The browser (headless Chromium, driven by a script) refused every address but 127.0.0.1. The pages ran, because the encryption code is copied into the site (`www/api/v0.1.3/`). Only the Google window was asked for, and refused.
- Never the live address.
- Phone: 390 by 844. Large text: the same phone at 200 per cent (layout 195 wide). Laptop: 1280 by 800.
- Level 2 "next day" is the same browser storage, opened again.

## The six people
| Level | Person | With | Wants |
|---|---|---|---|
| 1. You arrive | Rita | a phone, a Portuguese browser | to send her sister one photo of a flat to rent (40 KB) |
| 1. You arrive | Tom | a phone, text at 200 per cent | to pass the Wi-Fi password to a lodger |
| 2. You come back | Joana | a laptop, keyboard only | to find the gate code she sent yesterday |
| 2. You come back | an AI agent | a browser it drives, reading names and text | to find the file it sent yesterday, and stop it |
| 3. Your own place | Sam | a laptop and a mouse | to send a 45 MB holiday film |
| 3. Your own place | Priya | a phone | to send a 90 MB wedding film |

## The walk
| Person | Step | What they see | Stops, doubts or goes on |
|---|---|---|---|
| L1a Rita (phone 390, Portuguese browser) | Arrives at / | The home page in Portuguese by itself: "O que queres fazer? ... Não é preciso conta." | Goes on |
| L1a Rita | Presses "Escolher um ficheiro", picks apartamento.jpg (40 KB) | "No teu próprio Google Drive" is already chosen; the main button is "Entrar com o Google e enviar" | **Stops** (no account in mind; "sem conta" was the promise). Goes on only if she sees "Numa imagem" above and picks it |
| L1a Rita | Picks "Numa imagem", presses "Fazer a imagem" | "Só falta uma coisa: dar-lhes a imagem", "Guardar a imagem" | Goes on |
| L1a Rita | Presses "Guardar a imagem" | A 2.6 MB picture named a-file-for-you.png (English name, 65 times her 40 KB photo); "Envia-a como ficheiro, e não como fotografia" | **Doubts**: a chat on a phone sends pictures as photos unless you look for "Documento" |
| L1a sister | Opens the picture sent as a file | "Aqui está apartamento.jpg ... Guardar o ficheiro" | Goes on |
| L1a sister | Opens the same picture after a chat made it a photo (JPEG again) | "chegou como fotografia, e o ficheiro perdeu-se. Pede a quem te enviou que envie a mesma imagem outra vez, como ficheiro" | **Stops**: clear words, but the file is gone and Rita must send again |
| L1b Tom (phone, text at 200%) | Arrives at / | Card, letter, recording, "Choose a file"; "A password" is below the fold (1.1 screens down) | Goes on after a scroll |
| L1b Tom | Presses "A password" | "Send a password to somebody"; the box is 1.7 screens down; the sticky header takes about a fifth of the screen | **Doubts**: long text before the box |
| L1b Tom | Types a made-up Wi-Fi password | Label breaks as "passwor / d"; "21 of 240 bytes"; the picture appears | Doubts ("bytes"), goes on |
| L1b Tom | Reads the warning | "Anyone who gets this picture can read it, also after 7 January 2027, when our pages stop opening it" | **Doubts**: will the lodger be able to open it, and until when? |
| L1b Tom | "Save the picture" | send-picture.png downloads | Goes on |
| L1b lodger | Opens it on /open/ | "It is open ... Secret ... Copy"; "Our page opens this picture until 7 January 2027" | Goes on |
| L2a Joana (laptop 1280, keyboard only) | Day 1: Tab from the top of / to "A password" | 56 Tab presses: every drop-down link of the header is in the order (about 38 before the page); focus ring is clear (3 px teal). With "Skip to the page" first: 5 | **Doubts**, goes on |
| L2a Joana | Day 1: on the password page, Tab to the box | 50 Tab presses; then 3 to "Save the picture"; Enter saves send-picture.png | Goes on |
| L2a Joana | Day 2: looks for yesterday's password; Tab to "User area" (43 presses), Enter | /login/: "A new persona, in one press" | **Doubts**: she came for what she sent, not a persona |
| L2a Joana | Day 2: "Your files" (in the footer, 47 Tab presses) | "Nothing here yet ... Files that you sent inside a picture, secrets, and messages. This browser keeps nothing of them" | **Stops**: nothing to find; nothing says "the picture in your Downloads or your chat is your copy" |
| L2a Joana | Day 2: "What you sent" | "This list is empty"; "leaves out files sent with In a picture" | **Stops** |
| L2b agent (drives a browser, 1280) | Day 1: reads /llms.txt | 41 KB; "What you sent ... Share a picture again, forget a file here, or stop it for everybody" | Goes on |
| L2b agent | Day 1: sends a photo by the accessible names ("In a picture", "Make the picture", "Save the picture") | Every radio and button has a clear name; a-file-for-you.png saved | Goes on |
| L2b agent | Day 2: asked to find yesterday's file and stop it; reads /sent/index.md and /sent/ | The list is empty; picture sends are left out; "nobody can stop them" | **Stops**: llms.txt promised "stop it for everybody" without saying it is not for pictures |
| L3a Sam (laptop 1280, mouse, 45 MB film) | Chooses the file on / | "In your own Google Drive, free*, up to 100 MB" chosen; "Sign in with Google and send"; a small preview is offered | Goes on: here the Google way is the right door |
| L3a Sam | Reads under the button | "Google treats Send and some other sites of ours as one app: each of them can see the files that the others made in your Drive" | **Doubts**: which other sites, and what can they see? |
| L3a Sam | Tries "In a picture" | "This file is 45.00 MB. A picture takes up to 20 MB, your own Google Drive 100 MB"; "Make the picture" stays on offer, and pressing it shows nothing new (qa) | **Doubts**: the words are clear, the button is not |
| L3a Sam | "More choices" | "On the Send server ... The Send server is send.sgraph.ai ... the service that this site grew from" | **Doubts**: a second name and address in the middle of sending |
| L3a Sam | "Sign in with Google and send" | "Waiting for the Google window…" (the Google window is refused on this copy: no sign-in by the rules) | Walk ends here by rule |
| L3b Priya (phone 390, 90 MB film) | Chooses the file | The same box; file name cut to "wedding-…90MB.mp4"; Google chosen | Goes on |
| L3b Priya | "I have an access key" | A key box; "The key goes only to send.sgraph.ai. How to get a key" | Goes on |
| L3b Priya | "How to get a key" | /use/pricing/: "Buy the Starter Pack, £5 ... We make each access key by hand ... Sending a file under 4 MB through our server needs an access key" | **Stops**: a key would not carry her 90 MB film anyway |
| L3b Priya | Back, picks the key way | "This file is 90.00 MB. A file has to be under 4 MB, also in a vault"; "Encrypt and send" greyed | **Stops**: the key way was offered for a file it cannot take |
| L3b Priya | "Sign in with Google and send" on a phone | "Google opens in a small window"; "Waiting for the Google window…" | Walk ends here by rule; on a phone the small window is another tab (to check with a real phone) |

## The five places that cost the most people

### 1. A small photo gets "Sign in with Google and send" (Rita; also Tom's home page)
![Rita's 40 KB photo, with Google Drive already chosen](pictures/1-google-first-for-a-photo-390.jpg)

Whatever the size, "In your own Google Drive" is chosen and the main button is "Sign in with Google and send" ("Entrar com o Google e enviar"). The home page promised "No account needed". A person at level 1 stops here, or signs in without need. This is the problem the article names, and it is still in v0.2.85.

**Proposal:** choose the way by size. Up to 20 MB, "In a picture" is chosen and the button is "Make the picture". Show Google Drive only when the file is too large, with one line: "Too large for a picture: keep it in your own Google Drive".

### 2. A picture sent as a photo loses the file (Rita's sister)
![The sister's page: the file was lost because the picture came as a photo](pictures/2-sent-as-a-photo-file-lost-390.jpg)

A chat on a phone sends a picture as a photo unless you look for "Document". Then the file is gone, and the sender must send it again. The words are clear on both sides, but only after the loss. The picture is also 2.6 MB for a 40 KB photo, and is named `a-file-for-you.png` in English on the Portuguese page.

**Proposal:** on the done screen of a phone, make "Send as a document" the first step, with the two words each big chat uses ("Document", "File"). Name the saved picture after the file, in the page's language (for example `apartamento-para-abrir.png`).

### 3. Day two finds nothing (Joana, the agent)
![What you sent: empty, and picture sends are left out](pictures/3-day-two-nothing-to-find-1280.jpg)

Both level 1 ways, a picture and a typed secret, keep nothing in the browser. "User area" opens "A new persona", "Your files" says "Nothing here yet", "What you sent" says "This list is empty". The agent read in /llms.txt that /sent/ lets it "stop it for everybody", and only on the page learnt that this is not for pictures.

**Proposal:** after a picture is saved, say in one line where the copy is: "Your copy is the picture: in your Downloads and in the chat where you sent it". Offer, as a choice, to keep only the name and the day here (no secret, no key). Say in /llms.txt, beside /sent/, that pictures and secrets are not listed and cannot be stopped.

### 4. The access-key way is offered for a file it cannot take (Priya)
![The key way for a 90 MB film: under 4 MB only](pictures/4-key-way-for-a-file-it-cannot-take-390.jpg)

For a 90 MB film the box offers "I have an access key" and "How to get a key" (£5, made by hand). Only after choosing it does it say "A file has to be under 4 MB". A person could buy a key that would never carry this file.

**Proposal:** offer only the ways that can take this file. Over 4 MB, hide the key way, or grey it with "for files under 4 MB". Put the 4 MB limit on the prices page beside the £5.

### 5. Large text and the keyboard: the way in is long (Tom, Joana)
![Large text: the password page before the box](pictures/5-large-text-password-box-far-down-390.jpg)

At 200 per cent, "A password" is below the fold on the home page, and the box is 1.7 screens down its page. The sticky header takes about a fifth of the screen, and the label breaks as "passwor / d". With the keyboard, "A password" is 56 Tab presses from the top, because every drop-down link of the header is in the order (5 with "Skip to the page"). The focus ring is always clear.

**Proposal:** put the password box first on its page, and the explanation under it. Let the header scroll away at large text. Keep drop-down links out of the Tab order until their menu is opened.

## Other doubts, smaller
- "Anyone who gets this picture can read it, also after 7 January 2027, when our pages stop opening it": Tom cannot tell how long the lodger has.
- "21 of 240 bytes": "bytes" is not a word of level 1.
- "Google treats Send and some other sites of ours as one app: each of them can see the files that the others made in your Drive": Sam asks which sites.
- "The Send server is send.sgraph.ai": a second name and address in the middle of sending.
- The header shows a price beside "User area": £5.00 on almost every load (qa saw only £5.00), £4.95 once, on /sent/. A level 1 person may think it costs money.

## What account B did not see
Written last, after the walk above was committed (f9e90aa). Account B's walk: [doubts.html](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/work/cl-2.send.crm/doubts.html), cl-2.send.crm, v0.2.84, Chromium at the size of an iPhone 14.

B saw, and this walk agrees: Google Drive chosen with "Sign in with Google and send" after "No account needed" (place 1); a file in a picture lost when sent as a photo (place 2); an empty "Your files" after a picture send (part of place 3); the price beside "User area".

B did not see:
- **The keyboard.** 56 Tab presses from the top to "A password"; every header drop-down link is in the order (place 5). B walked by touch only.
- **Large text.** At 200 per cent the password box is 1.7 screens down, the header takes a fifth of the screen, and the label breaks (place 5). B checked contrast, not size.
- **Coming back the next day.** B looked at the lists once. This walk came back with the same browser: nothing of yesterday's picture or password is kept, and "User area" opens a new persona (place 3).
- **The agent's promise.** /llms.txt says /sent/ can "stop it for everybody"; for a picture it cannot (place 3). B did not read /llms.txt.
- **A file over 20 MB.** The access-key way is offered for a 90 MB film, and says "under 4 MB" only after it is chosen; the prices page puts the £5 key before the 4 MB limit (place 4).
- **Portuguese from the first second.** A Portuguese browser gets the Portuguese home page by itself, but the saved picture is named `a-file-for-you.png`, in English.
- **The size of the picture.** A 40 KB photo becomes a 2.6 MB picture: on a phone plan, that is felt.
- **send.sgraph.ai** named under "More choices" as the server, a second name in the middle of sending.
- **The date.** v0.2.85 now prints "until 7 January 2027" on the password page and on the opened secret; Tom still cannot tell how long the lodger has.

B saw what this walk did not: the card, the letter, the contacts, the vault and "take it back" in Google Drive. Those were outside these six people's jobs.

## Checked by cl-8.send.qa
cl-8.send.qa walked every stop again on the same copy (89845a5): 26 hold, 1 could not be checked (the Google window as a tab on a real phone), none fails. Its check: `site/factory/dinis-cruz/cl-8/send/qa/send-1354/README.md` (4b62f53). Two stops only qa found:
- With the keyboard, after "Choose a file" the focus stays on that link; the send box is 30 Tab presses away.
- At 390, the version badge in the header is a small touch target.

## Where this walk is weak
- A script drove the browser. A real phone, a real chat app and a real screen reader were not used.
- The Google steps end at the Google window, by rule.
- The walk is of one version, v0.2.85.
