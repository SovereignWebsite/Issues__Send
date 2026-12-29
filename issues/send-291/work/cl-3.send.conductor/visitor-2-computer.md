# First visit to https://send.sgit.ai/learn/start/ ("Your first five minutes"), at 1280x800

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](visitor-1-phone.md) · **work/cl-3.send.conductor/visitor-2-computer.md** · [work/cl-3.send.conductor/visitor-3-phone.md](visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

Browser: Playwright Chromium, viewport 1280x800, deviceScaleFactor 1. Site version shown: "v0.2.42 beta". All content made up (passwords from "Use a made-up one", a 76-byte file `picnic-list.txt`). Two browser contexts: sender and receiver.
Clock: started 22:35:06 UTC, finished 22:40:39 UTC: 5 minutes 33 seconds.
Screenshots: *.jpg

## Steps

| # | Page words | What I did | What happened | Match |
|---|---|---|---|---|
| A0 | "Nothing to install, and no account. Try it first with something made up." | Read the table, followed "Share a secret" | /secret/share/ opened, heading "Share a secret" (top toggle says "Send a secret") | yes |
| A1 | "Go to Share a secret. Type the password, or press Use a made-up one" | Pressed "Use a made-up one" | Box filled with a made-up password (e.g. `atlas-ocean-57`) | yes |
| A2 | "The picture on the page is your message now ... Choose another drawing if you like" | Chose "Balloon" | Caption "Ready. This is your message." Picture redrawn as a balloon (04-balloon.jpg) | yes |
| A3 | "Look at the passphrase: six words." | Read the Passphrase box | Six words shown, e.g. "candy echo climb water mount candy" (one word repeated, see fault 6) | yes |
| A-extra | "Before step 4, open A message to go with it, and press Try it: open it as they will. It opens in a new tab." | Opened the box, pressed "Try it" before step 4 | Box itself says "Save the picture first. It opens in a new tab, and this one stays." New tab is the empty "Open the picture you got" page with "Choose a picture"; nothing to open, because step 4 (save) has not happened (05-messagebox.jpg, 06-tryit-tab.jpg) | no (fault 1) |
| A4 | "Press Copy the picture, Share the picture or Save the picture" | Looked for all three; pressed "Save the picture" | Only Copy and Save are shown on a computer; "Share the picture" does not appear. Save downloaded `send-picture.png` (1200x1500) and jumped straight to the words screen, so Copy is no longer offered | partly (fault 4) |
| A5 | "The page shows the six words, large. Call the other person and say them." | Read them | "Picture saved. Send it in any chat. / Now say these words to them / Call them on a number that you already had." Words large (09-words-large.jpg) | yes |
| A6 | "Press I have told them. Now this page has forgotten everything" | Pressed it | "Done / This page kept nothing, and the words are gone from it." | yes |
| B1 | "In your chat, open the picture in full size and save it" | (Receiver context) used the saved PNG | n/a (no chat) | yes |
| B2 | "Go to Open a picture, and press Choose a picture" | /secret/, pressed "Choose a picture", chose the PNG | "Someone sent you a secret ... Passphrase / Call the sender for the words." | yes |
| B3 | "It asks for a passphrase? Call the person who sent it." | Typed the six words | accepted | yes |
| B4 | "Press Open. Copy the secret to a safe place" | Pressed Open | "It is open / Plain secret / atlas-ocean-57", with "Copy" and "Hide". Same as sent | yes |
| C0 | "Then it goes one of three ways: In a picture ... Your own Google Drive ... Through our server" | Read | Send page offers two cards ("In a picture", "In your own Google Drive") and a link "I have an access key" | yes |
| C1 | "Go to Send and choose your file" | "Choose a file", picked picnic-list.txt | Preview of the text, "picnic-list.txt 76 B"; "How it goes" preselects **In your own Google Drive**, button "Sign in with Google and send" (13-send-file-chosen.jpg) | partly (fault 2) |
| C2 | "Say who can open it: whoever has the picture, whoever knows a passphrase, or one person with their key" | Looked for it on the page | Not visible: it is folded inside "More choices" ("Who can open it?"). After choosing "In a picture" it was already set to the passphrase; I opened "More choices" and confirmed (14-more-choices.jpg, 15b-picture-chosen.jpg) | partly (fault 3) |
| C3 | "Press the button. It says Make the picture, Sign in with Google and send, or with an access key Encrypt and send" | Chose "In a picture", pressed "Make the picture" | "Your file is in this picture", passphrase shown, "The picture is 2.53 MB" | yes |
| C4 | "In a picture: press Save the picture. In your chat, attach the saved picture as a File or a Document" | Pressed "Save the picture" | Downloaded `a-file-for-you.png`; "Picture saved. Send it as a file, in any chat or e-mail." | yes |
| C5 | "The other person drops the picture on Open, with no account." | Receiver context: /open/, dropped the PNG on the page, typed the words, Open | "Somebody sent you a file / This file is encrypted with a passphrase." then "Here it is", the text previewed, "Save the file" saved picnic-list.txt, byte-identical to mine | yes |
| C-Google | "Your own Google Drive. You sign in with Google" | Stopped: needs a real Google account | Not tested, as the limits say | stopped |
| C-server | "Through our server. You need an access key ... ask for one" | Followed "ask for one" and "I have an access key" | Prices page: "Buy the Starter Pack, £5, once, by card. Or write to [an e-mail address on the prices page]"; "I have an access key" opens Settings in a new tab. Stopped: no paying, no contacting | stopped |
| D | "When something goes wrong" and the "And then" links | Opened each | All load (200) with matching headings | yes |

## Faults, with words to change

1. **"Try it" cannot work at the moment the guide says to press it.** Start page: "Do you want to see what they see? Before step 4, open A message to go with it, and press Try it: open it as they will. It opens in a new tab." The share page says under that link: "Save the picture first." Saving is step 4, and pressing Save moves the page on to the words screen, where the message box is gone. Pressed before step 4, the new tab is an empty Open page (05-messagebox.jpg, 06-tryit-tab.jpg).
   Proposed: "Do you want to see what they see? At step 4, press Save the picture. Then open the saved picture on Open a picture in a new tab, and type the six words."
   (Or change the page so that "Try it" carries the picture into the new tab, then the current words are right.)

2. **Send preselects Google Drive, so a first-timer is sent to a Google sign-in.** Start page table: "Send a file | Send | nothing, for up to 20 MB". On /send/, after choosing a file, "In your own Google Drive" is selected and the only button reads "Sign in with Google and send" (13-send-file-chosen.jpg). A reader who just presses "the button" lands on Google.
   Proposed for step 1: "Go to Send and choose your file. Under How it goes, choose In a picture: it needs no account." (Better still: preselect "In a picture".)

3. **"Say who can open it" is hidden.** Start page step 2: "Say who can open it: whoever has the picture, whoever knows a passphrase, or one person with their key". On the page that choice is folded inside "More choices" and is not on screen (15b-picture-chosen.jpg).
   Proposed: "Who can open it is under More choices. In a picture asks for a passphrase unless you change it; Google Drive opens for whoever has the picture."

4. **"Share the picture" does not appear on a computer, and Copy is gone after Save.** Step 4: "Press Copy the picture, Share the picture or Save the picture, and send it in any chat." At 1280x800 only "Copy the picture" and "Save the picture" are shown; after Save the page moves on and Copy is not offered again.
   Proposed: "Press Copy the picture or Save the picture (on a phone also Share the picture), and send it in any chat. Do this once: the page then shows the words."

5. **Two different end dates for the same picture.** The saved picture says "Our page opens it until 3 January 2027. Beta." The share page and the open page say "Our page opens this picture until Monday 4 January 2027, 22:45, your time." (made 28 Dec 2026 about 22:36 UTC; 05-messagebox.jpg vs the saved PNG). Proposed: print the same date on the picture as on the page, e.g. "Our page opens it until 4 January 2027. Beta."

6. **A passphrase repeated a word.** One suggested passphrase was "candy echo climb water mount candy" (09-words-large.jpg). The guide promises "six words"; a repeat is harder to say on a call and weaker. Not a text fault on the start page; worth fixing in the word picker.

7. Small wording mismatches (minor):
   - Start page names the tool "Share a secret"; the toggle on that page says "Send a secret". Proposed: use "Share a secret" on the toggle, or "Send a secret" in the guide.
   - Start page says files go "Through our server"; the Send page's More choices says "The Send server is send.sgraph.ai", which the footer calls "the service this one grew from". Proposed on the start page: "Through the Send server (send.sgraph.ai)".
   - Step 5 of "Share a password": "The page shows the six words, large." It does, but only after Copy or Save; a reader might wait for it. Proposed: "When you have copied or saved it, the page shows the six words, large."

## What worked well
Both full round trips worked on the live site with no account: a secret in a picture (sent `atlas-ocean-57`, received the same) and a file in a picture (76-byte text in, identical file out). The words screen, the warnings about photos versus files, and the "Done" screens all said what the guide said.
