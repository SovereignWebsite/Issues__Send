# Two first-time visitors to send.sgit.ai/examples/ (a test)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](README.md) · **work/cl-3.send.conductor/examples/report.md** · and 26 more
<!-- /nav -->

This is a test run by an AI agent playing two invented first-time visitors. It is not feedback from real people. Playwright Chromium, fresh context each, 29 Dec 2026.

Version: https://send.sgit.ai/version.json said `{"version": "v0.2.44", "date": "2026-12-28"}`.

Screens (JPEG 70, all under 75 KB; every example picture, secret, passphrase and text box covered by an opaque bar first, checked by box): m1-tensec, m-photo, m3-share, d1-tensec, d2-folder, d3-sent, d4-result (.jpg) in this folder.

## Visitor 1: parent on a phone (390x844, touch)

**Ten seconds.** Sees "Open one, and see what your friend would see" and "Send makes a picture, and what you send is encrypted inside it." Then a dark box (an example picture).
- What is it? "Some app that hides things in pictures. Encrypted, so safe, I suppose."
- For whom? "Not sure. It says 'your friend', so maybe me."
- First move? "I want the Wi-Fi one my friend used, but I can only see photos and films." The first screen is all about files: "A file, inside a picture". The Wi-Fi example ("The password for the wi-fi", "In the ring of Saturn") is about 4,900 px down, after nine file examples. A parent looking for it may give up first.

**Examples opened.**
1. Wi-Fi (Saturn). One tap, and "It is open", "Plain secret", the made-up network name and password in a box and a Copy button. "That's it? I tap the picture and the password is there. Lovely, I get why my friend did this: no spelling it out." They are puzzled by "Plain secret" ("plain as opposed to what?"). Pressing Back once did not go back to the examples; it went to /open/, and a second Back was needed.
2. A photo. "Here it is", harbour.jpg, "Save the file". Understood: "a photo can go inside too." Not why it's better than just sending the photo.

**Step to their own.** At the end, "Now one of yours" offers "Send a file", "Send a password". They tap "Send a password", land on "Share a secret", type a made-up Wi-Fi line; the page says "Ready. This is your message." and "Copy the picture". Up to here it is clear and quick. Then, below, "Passphrase ON", "Suggested passphrase" with six words, "They need these words to open it." They stop: "My friend's picture just opened. Why does mine need six words? How does my friend's guest get them?" Also puzzled by "Send it in two halves", "No passphrase: one picture with the data, one with its key, for two different ways", and "More choices Plain, 7 days". Would they send one? "Yes, the Wi-Fi for the babysitter, if I could make it work like my friend's, without the words."

## Visitor 2: freelancer on a computer (1280x800)

**Ten seconds.** Same heading, wide menu (Send, Use cases, Examples, Keys, Tools, How it works, Prices, Build, About, Admin, Theme, User area).
- What is it? "A file transfer tool that wraps files in an image. Encrypted."
- For whom? "Anyone, it seems. Nothing says 'for clients' or 'for work'."
- First move? "Open the folder example, that's the closest to sending a client a delivery." Notes "Every name, place and password here is made up." and "The key is in each picture too, so whoever has it can open it": "So anyone who gets the picture gets the files? That worries me for client work." "Admin" in the top menu looks odd to a visitor.

**Examples opened.**
1. Eight photos in one zip: list of eight files, "Save all". "Clean, like a gallery from a photographer."
2. A folder: "Read this first: README.md", "See the gallery", a tree of folders. "This is the one: a client could browse a handover pack without downloading a zip." Understood why it is useful.
3. A contract: the Markdown page rendered with a table. Notes "The sender wrote this page, not Send." Good.
Every result page offers both "Send one yourself" and "Send them something back", both leading to /send/. "Which do I press? They look like the same thing."

**Step to their own.** "Send a file" leads to "Send a file or a secret, encrypted". They drop a made-up invoice text file. Under "How it goes" the preselected choice is "In your own Google Drive" with "Sign in with Google and send"; the no-account choice "In a picture, no account, up to 20 MB: send it as a file" is not selected. "Why does it default to signing in, when the examples needed nothing?" They pick "In a picture", press "Make the picture" ("It is encrypted, and nothing leaves this browser."), and get "Your file is in this picture", "Save the picture", "Send it as a file, not as a photo", and "Now tell them the passphrase, another way. On a call or in person". They understand, and like the two-channel idea for clients, but: "The examples said the key is in the picture. Mine has a passphrase. Nobody told me there were two kinds." "They open it here: send.sgit.ai" helps. They would send a client a handover folder this way. Puzzling: "How it goes", "I have an access key", "vault", "Swap keys with somebody".

## Puzzling words (both)
"Plain secret"; "Send them something back" beside "Send one yourself"; "Send it in two halves"; "No passphrase: one picture with the data, one with its key, for two different ways"; "More choices Plain, 7 days"; "How it goes"; "I have an access key"; "Admin" in the visitor menu.

## Where they stopped or hesitated
- Parent: looking for the Wi-Fi example (far down on a phone); Back needing two presses; the six-word passphrase on their own picture.
- Freelancer: "The key is in each picture too" (is that safe for clients?); two "send" links on each result page; Google sign-in preselected.

## Three worst problems, with better words

1. **Examples open with no words; your own picture needs a passphrase, and nothing says so before.**
   Now: "The key is in each picture too, so whoever has it can open it, except the three at the end."
   Better: "These examples carry their key, so they open with one tap. When you make your own, Send also gives you a few words to tell the other person on a call, so a picture that goes astray stays shut. You can turn the words off."
   On the share page, now: "Passphrase ON" / "They need these words to open it."
   Better: "Words to open it: on. Tell them these words by phone or in person. Turn off if the picture alone should open, like the Wi-Fi example."

2. **The no-account route is not the default after choosing a file.**
   Now: "In your own Google Drive" preselected, button "Sign in with Google and send".
   Better: preselect "In a picture", with "No account. Your file goes inside the picture (up to 20 MB)." and keep "Or keep it in your Google Drive (needs a Google sign-in, up to 100 MB)" second.

3. **On a phone the password examples sit after nine file examples, and the result pages give two look-alike links.**
   Now: the page leads with "A file, inside a picture"; results show "Send one yourself" and "Send them something back".
   Better: put a short line under the heading: "Jump to: a file, a password or a few words, pictures that do not open." On result pages keep one link: "Make one of your own", and for replies "Reply with a picture of your own".

## What I did not try
Copying or saving pictures, sharing them anywhere, opening a saved picture by drag or drop, the "two halves" route, the vault and Google Drive routes, access keys, signing in, the three "When it does not open" examples beyond reading one, the Portuguese pages, film and sound playback, other drawings. No real secret was typed; only made-up text. No security weakness was noted, so there is no weakness.md.
