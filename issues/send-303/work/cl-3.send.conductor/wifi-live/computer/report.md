# Wi-Fi for a guest: run as a first-time host (1280x800) and guest (390x844, touch)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

**Guest got the password: yes** (Lantern-Otter-4829!, made up).
Clock: 23:39:36 to 23:46:41 UTC, 28 Dec 2026, about 7 minutes. The password was back on the guest's phone about 2 minutes in; the rest was checking promises. Machine speed, not a person's.

## Steps
| # | Page words | What I did | What happened |
|---|---|---|---|
| 1 | "Give a guest the Wi-Fi password", "Put it in a picture" | Read the page, opened the questions | Card with password box, example picture, passphrase ON and already filled |
| 2 | "The Wi-Fi password", "0 of 240 bytes" | Typed the password | "Ready. This is your message." and a new picture (03) |
| 3 | "Save the picture" | Pressed it | File saved; card changed to "Now say these words to them", six words, "Do not put the words in the chat" (04) |
| 4 | "A message to go with it", "Copy the message" | Back to the picture, opened the section, copied | "Message copied." Message matched the page's example (05) |
| 5 | "open it here: .../open/" | Guest opened the address from the message | "Open what you got" (06) |
| 6 | "Choose a picture or a file" | Gave it the saved picture | "Someone sent you a secret", Passphrase box (07) |
| 7 | "Call the sender for the words" | Typed the six words, Open | "It is open", password exact (09) |
| 8 | "Copy" | Tapped | Page said copied (10) |

## Also tried
- Passphrase off: "There are no words to say", "This picture is the secret"; guest saw the password with no words (12, 13). Matches.
- Wrong words: "It did not open. Check each word..." (14). Capital first letter and a trailing space still opened.
- Shrunk copies 800 px and 320 px wide (my own resize, not a real chat preview) both opened.
- While the host made the picture without passphrase, I logged only local blob: requests.

## Promises that did not match
1. **"What if they have no internet yet? They need it once, to open our page: with the mobile data of their phone, or before they come to you."**
   I opened /open/ online, let it settle, cut the connection, then gave it the picture. It did not open, in any try (with and without passphrase). Once it showed "A part of this page did not arrive... Load the page again" (16); in the fresh-context tries it stayed on "Reading the picture, in this browser..." for up to about 25 s (17, 19). Parts of the page are only fetched when the picture is given. A reload offline failed. The open page's own "when this page is open, turn off your internet. It still makes and opens pictures" did not hold either. (Opening the picture fully while online, before arriving, and copying the password would work.)
2. **Two different last days.** The picture says "Our page opens it until 3 January 2027." The host and guest pages say "Monday 4 January 2027, 23:45". With the guest clock set to 4 Jan 12:00 it opened; on 5 Jan it said "This secret ended on 2027-01-04 23:45 UTC" (20-guest-clock-01-04.jpg, -01-05.jpg). The "7 days" answer itself held, by the phone's clock.

## Hesitations
- Passphrase already filled in: do I keep it, and is it "the words"? Only clear after saving.
- "Copy the picture" or "Save the picture"?
- "The page writes [the message] for you": it sits in a closed section, "A message to go with it", below the fold; after Save the card shows only the words, so I had to go "Back to the picture".
- The words hint says first "They do not open an earlier picture", then, after changing the password, "The same words... open both". Both can be true (new words only on "Suggest other words"), but I paused.
- Network name: the page says to tell them; the copied message does not include it.
- Guest: nothing made me hesitate.

## Not checked
Camera scanning; a real chat app's recompression; "Copy the picture"; two halves; "nothing is kept" on any server.
