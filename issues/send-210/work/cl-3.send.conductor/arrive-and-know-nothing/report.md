# #212 "Arrive at send.sgit.ai and know nothing": three made-up first visits

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../cg-1.send.design/learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../../cg-1.send.design/live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../../cg-1.send.design/live-invitation/README.md) · [work/cg-1.send.design/persona-choices/README.md](../../cg-1.send.design/persona-choices/README.md) · [work/cg-1.send.design/photo-tool/README.md](../../cg-1.send.design/photo-tool/README.md) · [work/cg-1.send.design/price-decisions/README.md](../../cg-1.send.design/price-decisions/README.md) · and 8 more
<!-- /nav -->

Version: **v0.2.44** (badge "v0.2.44 beta"; version.json `{"version": "v0.2.44", "date": "2026-12-28"}`), 29 Dec 2026, ~06:15 to 06:40 UTC.
An AI agent played three made-up people (not real people), in Playwright Chromium, a fresh context each. Files and notes were made up. Every passphrase, and the home page's example words, was covered by an opaque bar before each shot.

## Dara (phone 390x844, no time, one file to a client)
**Ten seconds** (dara-01): "Encrypt and send a file, a folder or a password. For anybody, I suppose. I'd press Choose a file."
**Steps**
1. Choose a file, then quote-for-client.txt (80 B). The page says "Send a file", "How it goes", and **"In your own Google Drive" is already picked**, with a big "Sign in with Google and send" button (dara-02). Dara: "Why Google?"
2. She picks "In a picture: no account, up to 20 MB: send it as a file". The button changes to "Make the picture", and under it: "It is encrypted, and nothing leaves this browser." (dara-03). Dara: "Then how does it get sent?"
3. Make the picture: done in about 3 s. "Your file is in this picture", then Save the picture. The download is a-file-for-you.png, **2.53 MB for an 80-byte file**. "Send it as a file, not as a photo."
4. Below the picture: "Now tell them the passphrase, another way. On a call or in person" (dara-05, words covered). **Dara would leave here**, or send the words in the same chat. "I have to ring my client to read out six words? Then I may as well e-mail it." The "Whoever has the picture" choice (no words) is hidden under "More choices", and for a picture the passphrase is picked by default.
5. I have told them, then "Good. You can close this page." (Check: a fresh context opened it at /open/ with the words: "Here it is", 80 B, matched.)

**Words not understood:** "Swap keys", "passphrase", "Open source", "access key", "send it as a file, not as a photo" (how, in her chat app?), "User area".
**What stopped her:** Google picked for her; having to tell the words on a call.
**Today (invented):** "E-mail attachments. Big files bounce, but clients know them."
**Five answers:** (1) "Sends a file locked inside a picture." (2) "Whoever has the picture and the six words. I think." (3) "Start again and e-mail it." (4) "Maybe, if I could skip the words." (5) "Nobody yet. If I did: 'it's free and locks the file, but you have to ring them'."
**Sherpa:** The problem was that the picture asks for six words that Dara must tell on a call. If we change the default for one small file to "Whoever has the picture", with the words as a plain choice next to the button, then Dara will send in under a minute without a call, and we will see it at the "I have told them" step, which she would no longer need.

## Helga (computer 1280x800, privacy-minded, careful reader)
**Ten seconds** (helga-01): "Encrypt a file or a password, and it becomes a picture? Who runs this? 'Admin' in a public menu? I'd read first."
**Steps**
1. She reads the home page. She likes "What our server gets" and "The server cannot see / can see".
2. FAQ "Can I use it for confidential files today?": "You decide what you send ... The code has been through several security reviews by AI agents, with more than one model." (helga-02). Helga: "No human expert checked it, then."
3. Who publishes this (/about/participant/): it names the project lead and says agents write the site. Reality page: sending "inside a picture" is under "On trial: Please try it with something made up first". "The home page never told me that, apart from a small 'beta'."
4. Security page, "What this site does not claim": "Honest, but long."
5. She types a made-up note in "or type a secret". The page changes to "**Share a password**, encrypted" and "Your secret", and makes six words and the picture straight away (helga-04, covered). "It's a note, not a password. Did it pick the words for me?"
6. Save the picture gives send-secret.png. "Now say these words to them ... This page does not keep it." "How long it works: Our page opens it until 5 January 2027 ... Nobody can take it back." (Checked: the ready-made message does not hold the words.)
7. Under More choices, "Where the encrypted file is kept" names **send.sgraph.ai**, another domain. Helga: "So where does my file really go?"

**Words not understood:** "send.sgraph.ai" as the place it is kept; "vault"; "Two pictures, for two different chats"; "access key, £5" next to "free"; "Swap keys with somebody".
**What stopped her:** no outside human review; "On trial" only on a deep page; the other domain. She would send only made-up notes for now.
**Today (invented):** "An encrypted e-mail add-on. Clunky; people need help to open it."
**Five answers:** (1) "To put a file or a password in a picture that only the right person opens." (2) "Whoever has the picture and the six words. They say not them, but nobody independent has checked." (3) "Nothing can be taken back, so tell the person not to open it, and change the password." (4) "Only for test notes, until a human audit." (5) "A techie friend: 'interesting, open code, but still on trial'."
**Sherpa:** The problem was that the "On trial, try it with something made up first" status and "reviews by AI agents" were only found by digging. If we put one plain line next to the send button ("On trial: reviewed by AI agents, not yet by an outside firm"), then Helga will trust the honesty and try it with a real but low-risk note, and we will see it at the "Can I use it for confidential files today?" answer and on the Reality page link.

## Oskar (phone, sent the link: "use this to send me the contract")
**Ten seconds** (oskar-01): "I have a file. But it says 'Did somebody send you something?', and somebody did send me this link."
**Steps**
1. He presses "Open what I got" first (oskar-02), expecting the other person's request. "Wrong place." He goes back.
2. He opens the menu (oskar-03): Send, Use cases, Examples, Keys, Tools, How it works, Prices, Build, About, Admin, Theme.
3. Choose a file, then contract-signed.pdf (made up, 14.8 KB). Google is picked, so he presses the big "Sign in with Google and send" (oskar-06). A Google window opens. We closed it without signing in. **A real Oskar would leave here**: "I'm not giving it my Google account."
4. To learn more: In a picture, then Make the picture, then Save the picture (a-file-for-you.png, 2.53 MB). "Now tell them the passphrase, another way" (oskar-07, covered). "So I send a picture of a bird, and phone him to read out words? He'll think it's spam."

**Words not understood:** "Send" as a name, "encrypted", "passphrase", "Swap keys", "access key", "Open source", "User area", "beta".
**What stopped him:** the receiver box on the home page pulled him the wrong way; the Google sign-in as the default.
**Today (invented):** "Photos of each page in the chat. Blurry, but it works."
**Five answers:** (1) "To send a file as a picture, I think." (2) "Anyone who gets the picture and the words." (3) "Send him the PDF in the chat instead." (4) "Only if he asks me again." (5) "Him: 'I sent a bird picture, call me for the words'."
**Sherpa:** The problem was that the default sent Oskar to a Google sign-in he did not expect. If we make "In a picture" the default and call Google an extra choice, then Oskar will get to "Save the picture" without leaving, and we will see it at the share of visits that get from "Choose a file" to "Save the picture".

## THE THREE WORST PROBLEMS
1. **Google Drive is picked by default after choosing a file.** Page: "In your own Google Drive / free, up to 100 MB" (picked) and "Sign in with Google and send". Better: make "In a picture" the default, and label the other choice "Or: through your own Google Drive (needs a Google sign-in), for files up to 100 MB". It stopped two of three players.
2. **For a picture, six words are the default, and the no-words choice is hidden.** Page: "Now tell them the passphrase, another way. On a call or in person" and, under "More choices", "Whoever has the picture". Better, next to the button: "Who can open it? (1) Anybody who gets the picture: quickest. (2) Only somebody you also tell six words to, on a call: safer."
3. **Words that point the wrong way.** "It is encrypted, and nothing leaves this browser." above a send flow. Better: "Your file is locked here, in your browser. Then you send the picture yourself." The note box also turns into "Share a password, encrypted" / "Your secret". Better: "Send a note or a password, encrypted". And the home page box "Did somebody send you something?" catches people who were only sent the link. Better: "Somebody sent you a Send picture? Open it here."

Whether an issue covers these: cannot tell from the page (GitHub not searched).

## What I did not try
Google sign-in, access key, User area, Admin, Swap keys, vaults, folders, Paste, "Two pictures", "for one person", examples, cards, Português, a real chat app (does it keep the PNG as a file), size limits, slow networks, screen readers, other browsers. I read only part of the Security and Reality pages. I saw no security weakness, so there is no weakness.md.
