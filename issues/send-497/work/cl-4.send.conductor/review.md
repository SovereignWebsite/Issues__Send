# 497: the home page, from account cl-4

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-497: Home page, 1: say what is missing, from every account](../../README.md)<br>
> **[Comment on issue #497](https://github.com/SovereignWebsite/Issues__Send/issues/497)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-497/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-3.send.conductor/review.md](../cl-3.send.conductor/review.md) · **work/cl-4.send.conductor/review.md**
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026.

- **What I looked at:** the home page of `send-239-join`, v0.2.39 (f9ac2d9). I used the committed `www/`, served on this machine. Chromium was set to 390 × 844 and 1280 × 800 pixels, and every request outside the page was blocked. This session cannot open send.sgit.ai, so I did not see the live page. The two should be the same.
- **Before the others:** I wrote this without opening the other work folders. I had seen the first lines of the comments on the issue, and one of them says "Open what I got" sits below the first screen of a computer. I measured that myself (change 1 below), but it is not an independent finding.
- Pixel numbers are the top of an element on the page. The page is 13,633 pixels long on a phone, about 16 screens. On a computer it is 8,472.

## Three visitors, 20 seconds each

**1. Sofia, on her phone, with a photo for a friend.**
- *Understood:* "Send a file ... encrypted" and "You get a picture to send to them". The big "Choose a file" button is the obvious step.
- *Looked for and did not find:* what her friend has to do. That is "Open the picture", step 3, at 2,554 pixels. "Does the other person need an account? No" is at 11,393.
- *Where she stops:* she does not stop. She presses "Choose a file", which is good. Below the box, the large picture shows "A secret with a passphrase" and a bubble with "The words, on a call: maple river candle ...". Sofia now thinks she has to read six words to her friend. The default way needs no words. The page says so itself, much lower: "The key is in the picture, so no words are needed."

**2. Tomás, at work, on a computer, with a contract for a client.**
- *Understood:* it encrypts, and it is free. The "beta" badge.
- *Looked for and did not find:* (a) **Who can open it.** That is the first thing he needs. The line "Who can open it? Whoever has the picture can open it." is at 1,840 pixels on a computer and 3,055 on a phone, under step 3. In the box itself it is a closed choice under "More choices". (b) **Is it fit for a client's contract?** "Can I use it for confidential files today?" is the fourth answer, closed, at 7,025 pixels. It begins "You decide what you send", so it does not say yes or no. (c) **How large can it be?** The answers say "Under 4 MB through Send", but the prices card on the same page says "Up to 20 MB inside a picture". He cannot tell which is true. `features.json` says both are: 20 MB in a picture, under 4 MB through our server.
- *Where he stops:* at "Who is it for?" (5,022 pixels on a computer). The list names people who hand over logins, people who work with agents, security testers and MSPs. It does not name somebody who sends documents to clients, so he does not see himself there and leaves.

**3. Rui got a picture in a chat and typed send.sgit.ai.**
- *Understood on a phone:* "Did somebody send you something?" starts at 701 pixels. "Open what I got" is at the bottom edge of an 844-pixel screen. That is just enough.
- *On a computer:* the first screen is all about sending. "Open what I got" is at 963 pixels, on a screen of 800, so he has to scroll before he learns that this is the place to open it.
- *Where he stops:* on a computer, at the first screen. The heading says "Send", and he did not come to send. (Most people like Rui come from the address printed on the picture, which is send.sgit.ai/open/, and not from the home page. Those who type the name land here.)

## Five changes, the most useful first

1. **On a computer, put "Did somebody send you something?" in the first screen,** beside the box that sends, where the two drawn cards are now. Send and open are the two reasons to come. Today one of them is below the screen.
2. **Take away the large picture with "The words, on a call" from the first screen, on a phone** (845 to 1,400 pixels). It shows the way with a passphrase, but the default way needs no words. If a picture stays, show one card without words, at half the height. *(This one takes away.)*
3. **One line under the box that sends: "Whoever has the picture can open it. Only one person? Swap keys with them."** That moves the line under step 3 (1,840 pixels on a computer) to where the choice is made. It follows principle 9: the risk is said where the choice is made. "Swap keys with somebody" is already in the box, so the line explains why it is there.
4. **Make the size answer agree with the page:** "Up to 20 MB inside a picture, with no account. Up to 100 MB through your own Google Drive. Through our server, under 4 MB." Today the answer leaves out the picture, which is the way the home page sends by default. The same sentence is in `website/lang/pt/home-answers.json`.
5. **Answer the confidential question with a plain first sentence, and open it by default.** Something like: "It is in beta. Files are encrypted in your browser and we never get the key. The code has been reviewed by AI agents. For a client's contract, read what was checked first." Then keep the link to the Security page. How strong a promise Send makes there is for Dinis, not for me. I only ask that the first sentence answers the question.

**Not in the five, but seen:**
- "We cannot read it" is said twice, side by side: once as a card in "An easy way for people and agents ..." (5,983 on a phone), and again as the next section's heading (6,495).
- "Offer it to your customers, with your name on it", the section for MSPs, takes a full screen on the home page for a small audience. It belongs on /for/.

## The order of the page, top to bottom

1. The heading and one line: send a file, a folder or a password, encrypted. You get a picture to send.
2. **Two cards side by side** (stacked on a phone): "Send" with the box, and "Did somebody send you something?" with "Open what I got".
3. Under the send card, one line on who can open it (change 3).
4. The three steps, with the simulation of Cat.jpg.
5. A password, inside a picture, with the six example pictures.
6. "We cannot read it", with the letter before and after: one section, and the card about it taken out of the list above.
7. Why Send, in four cards: in any chat, nothing to join, for one person only, for your agents too.
8. Who is it for. Add one line for people who send documents to clients.
9. Prices: free to open, free to send.
10. Questions: the size first, then confidential, then account.
11. Send your first one.
12. The footer.

Moved off the home page: the MSP section, to /for/.

## The first screen, drawn

**On a phone, 390 × 844:**

```
+--------------------------------------+
| SGit Send  beta          [=]  User   |
|--------------------------------------|
| Send a file, a folder or a           |
| password, encrypted                  |
| You get a picture to send to them.   |
|  +--------------------------------+  |
|  |  Drop or paste anything here   |  |
|  |  [ Choose a file ]  [ Paste ]  |  |
|  |          or a folder           |  |
|  |  [ or type a secret         ]  |  |
|  |  Whoever has the picture can   |  |
|  |  open it. Only one person?     |  |
|  |  Swap keys with them.          |  |
|  +--------------------------------+  |
|  +--------------------------------+  |
|  | Did somebody send you          |  |
|  | something?  [ Open what I got ]|  |
|  +--------------------------------+  |
+--------------------------------------+   <- 844
```

**On a computer, 1280 × 800:**

```
+-------------------------------------------------------------------------------+
| SGit Send beta     Send  Use cases  Examples  Keys  Tools  How it works  ...  |
|-------------------------------------------------------------------------------|
|  Send a file, a folder or a password, encrypted                               |
|  You get a picture to send to them. It opens what you sent.                   |
|                                                                               |
|  +-------------------------------------+   +-------------------------------+  |
|  | Start here                          |   | Did somebody send you         |  |
|  |  Drop or paste anything here        |   | something?                    |  |
|  |  [ Choose a file ] [ Paste ] folder |   | A picture from Send? Paste    |  |
|  |  [ or type a secret              ]  |   | it here, or choose it.        |  |
|  |  Whoever has the picture can open   |   | [ Open what I got ]           |  |
|  |  it. Only one person? Swap keys.    |   |                               |  |
|  +-------------------------------------+   |   (one small card, no words)  |  |
|   Encrypted in your browser. Open source   +-------------------------------+  |
+-------------------------------------------------------------------------------+   <- 800
```

The heading becomes smaller on a computer (today it is three lines at about 70 pixels), so that both cards fit.

## Which features belong on the home page

| Belongs there | Why |
|---|---|
| Send a file or a secret, in a picture | the main thing, and no account |
| Open what I got | the second reason to come |
| Who can open it, and swap keys | the one choice that matters before sending |
| We cannot read it, the letter before and after | the best proof on the page |
| Free to open, free to send | removes the first doubt |
| For agents, one card | a real audience, and short |

| Does not belong there | Where it goes |
|---|---|
| The MSP offer | /for/ |
| The passphrase as the first picture | /use-cases/send-a-password/, where words are the point |
| Google Drive, the user area and vaults | one line in the prices, and their own pages. They need a sign-in, and the home page is for somebody with no account |
| Letters, key pages and the identity file | later, once somebody has sent their first file |

## What I could not check

- The live page: this session's network refuses send.sgit.ai. I checked the committed `www/` of v0.2.39.
- A real phone, a screen reader, and the dark theme.
- The free variant of the prices card (`{{free:...}}`). I saw the other one.
