# SGit Send: Wi-Fi password for a guest (live run u1)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

Start page: https://send.sgit.ai/use-cases/wifi-for-a-guest/
Device: Chromium via Playwright, 390x844, deviceScaleFactor 1, isMobile, hasTouch.
Made-up password typed: `Harbour-Guest / Seagull-Tea-7`

## Result

- **Did the friend get the password? Yes.** The friend's page showed "It is open", then "Plain secret" with `Harbour-Guest / Seagull-Tea-7`, and "The sender wrote the text in this box, not us."
- **Time:** 8.4 s from first page load to the friend seeing the password, in one scripted run (sender steps about 3.6 s, friend about 4.8 s). This is machine time. A person would take much longer.
- **Limits of the test:** No real chat, e-mail or contact was used. The "friend" is a second browser context in the same script. The picture file and the words were passed between the two contexts inside the script. Nothing was signed in or paid for.

## Steps

1. **Start page.** Title: "Give a guest the Wi-Fi password, without leaving it in the chat". Heading: "Give a guest the Wi-Fi password". Text: "Put it in a picture, and send it in any chat. Tell your guest the words that open it, on a call or at the door." Box label: "The Wi-Fi password", counter "0 of 240 bytes". Link: "Use a made-up one".
2. **Typed the password** into the box. The counter moved and a passphrase appeared.
3. **Passphrase.** Lock switch "ON". Suggested words, which differ on each page load (for example `vigor bonus eagle halo silk crest`, `found crash queen ribbon lucky moss`, `crown reed rain mercy shark wonder`). The page says: "They need these words to open it. They do not open an earlier picture."
4. **Message for the chat** was filled in by the page: "I sent you a secret as a picture. Save the picture, then open it here: https://send.sgit.ai/open/ It asks for a passphrase. I will tell you that another way."
5. **Save the picture.** Buttons offered: "Copy the picture" and "Save the picture". I chose Save. It downloaded `send-picture.png`. The picture reads "A secret for you. It asks for the words. The sender has them." and "Open this picture at send.sgit.ai/open/".
6. **Sender's words screen.** "Picture saved. Send it in any chat. Now say these words to them" with the words in a box, then "Do not put the words in the chat with the picture. Anyone who sees both can read your secret." and "Keep this tab open until you have said the passphrase. The words are only in this tab. When you close it, or press this button, they are gone." I kept the words out of any chat and did not press "I have told them".
7. **Friend opens** https://send.sgit.ai/open/ (the address in the message). Page: "Open what you got". "Choose a picture or a file" is the control.
8. **Friend gives the picture.** The page moved on its own to https://send.sgit.ai/secret/ with the heading "Someone sent you a secret". The passphrase box says "Call the sender for the words." Button: "Open".
9. **Friend types the words** and taps "Open". Result: "It is open", "Plain secret", `Harbour-Guest / Seagull-Tea-7`, buttons "Copy", "Hide", "Send them something back".

## Where I hesitated

- **Choice of button on the sender side.** "Use a made-up one" was there, but I typed the password you gave me instead. "Copy the picture" against "Save the picture": I saved, because the friend needs the file.
- **The words change on every load.** The page says "They need these words to open it. They do not open an earlier picture." I could not tell from the page which words belong to which picture, so I kept each picture and its words from the same run.
- **The tab must stay open.** "Keep this tab open until you have said the passphrase. The words are only in this tab. When you close it, or press this button, they are gone." This is a risk if the sender closes the tab before telling the friend.
- **The friend's page changed without notice.** After the upload, the page moved from `/open/` to `/secret/` and changed its heading to "Someone sent you a secret". My first attempt filled a hidden field (the sender's `#words` input) and timed out. The visible "Passphrase" box with the "Open" button worked. The page does not say that it has moved.
- **Expiry dates differ on the two pages.** The sender's page says "Our page opens it until 3 January 2027. Beta." The friend's page says "Our page opens this picture until Monday 4 January 2027, 23:45, your time." This may be a time-zone difference. The page does not explain it.

## Files

Screenshots (JPEG, deviceScaleFactor 1), in `this folder `:
- `01-first-page.jpg`: start page
- `02-typed.jpg`: password typed, with the sender's controls (first run)
- `03-sender-ready.jpg`: sender ready to save (first run)
- `04-sender-after-save.jpg`: "Now say these words to them" (first run)
- `05-friend-open-page.jpg`: friend's `/open/` page
- `06-sender-run-after-save.jpg`: sender after save (full run)
- `07c-friend-words-typed.jpg`: friend has typed the words (full run)
- `08-friend-result.jpg`, `08b-friend-result-full.jpg`: friend sees the password (full run)
- `08-friend-secret-page.jpg`: friend's `/secret/` page before the words (probe)
- `08-friend-after-words.jpg`: from a run that failed before the friend's words step (not used in the result)

Picture and log: `run-picture.png` (the picture from the full run), `run-log.txt` (log of the full run).
Scripts: a Playwright script (not kept) (full run).
