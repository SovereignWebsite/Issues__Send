# First visit on a phone: send.sgit.ai/use/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

This test was carried out by an AI agent playing a first-time visitor. It was not a person.

**Result: yes. The friend opened the secret.** In a second, separate phone context, the friend saw "Garden gate code 4471, made up" under "It is open".

**Time by the clock:** start Mon 28 Dec 2026 23:51:23 UTC, end 23:54:01 UTC. That is about 3 minutes of wall-clock time for the scripted runs. My reading and thinking between runs is not counted.

Setup: Playwright Chromium, phone context 390x844, isMobile, hasTouch, deviceScaleFactor 1. The sender and the friend were two separate browser contexts in the same script (run.js). Only the saved picture (as bytes) and the six passphrase words passed between them.

## Steps

| # | Page's exact words | What I did | Result | Match |
|---|---|---|---|---|
| 1 | "Use it: examples" ... "Sending needs an access key." | Read the start page (/use/). It is code for developers. | No send box here. The access key line made me think I could not send without paying or signing up. | no |
| 2 | "Menu" | Tapped Menu | Menu opened. "Send" is the first item. | yes |
| 3 | "Send a file or a secret" | Tapped it | /send/ opened, with "Start here" and "or type a secret" | yes |
| 4 | "or type a secret" | Typed "Garden gate code 4471, made up" | After a moment the view changed to "Share a secret", with a picture and "The words that open it: ... Say them on a call, not in the same chat." | yes |
| 5 | "Save the picture" | Tapped it | A PNG downloaded (send-secret.png). The page said "Picture saved. Send it in any chat." and "Now say these words to them". | yes |
| 6 | "A message to go with it" | Read it | Ready-made text that points to /open/ and says the passphrase will follow another way. Not sent anywhere. | yes |
| 7 | (friend) "They open it here: https://send.sgit.ai/open/" | In the second context, opened /open/ | "Somebody sent you a picture, a link or a text? Give it to this page." | yes |
| 8 | (friend) "Choose a picture or a file" | Gave it the picture | "Someone sent you a secret", "Passphrase", "Call the sender for the words." | yes |
| 9 | (friend) "Open" | Typed the six words and tapped Open | "It is open" / "Plain secret" / the made-up text | yes |

## Where I hesitated or guessed

- **Start page.** /use/ is the wrong door for someone who just wants to send something. Its words "Sending needs an access key" nearly stopped me, because the task rules ban getting a key. Only the menu showed that a secret needs no key.
- **Step 4.** Nothing on the page says what will happen when I type. There is no "Next" button: the view simply changes. On my first run (going in through the menu), I took a screenshot one second after typing and the page still looked the same. On later runs the change showed within about 2.5 seconds. I am not sure whether the first run was a timing quirk.
- **Passphrase.** The page chose a passphrase for me without asking. I accepted it. I could not find where to choose "open" (no passphrase) without opening "More choices".
- **Friend.** I guessed the friend would go to /open/ from the message text or from the words printed on the picture ("Open this picture at send.sgit.ai/open/"). Both pointed to the same place.

## Faults (exact words, then proposed words)

1. /use/: "Sending needs an access key."
   Proposed: "Sending a file through these examples needs an access key. To send a secret as a picture, you need no key: go to Send a file or a secret."
2. /use/ has no link near the top for people who are not developers.
   Proposed line at the top: "Not a developer? Send a file or a secret here, with no account."
3. /send/: "or type a secret". It does not say what happens next.
   Proposed: "or type a secret: we turn it into a picture as you type"
4. /open/, after opening: "Plain secret". This shows on a secret that needed a passphrase, so "plain" reads as "not protected".
   Proposed: "The secret (text)"
5. /send/: "Your browser encrypts it, and you hand it over as a picture. A file opens with it, and a secret is in it." The second sentence is hard to follow.
   Proposed: "For a file, the picture holds the key to open it. For a secret, the picture holds the secret itself, encrypted."

## What I did not try

- Sending a file, a vault, Google Drive, "Swap keys with somebody", or sending to one person by their key.
- "Copy the picture", "Share the picture", "Send it in two halves", and secrets with no passphrase.
- A wrong passphrase, an expired picture, opening the picture as a screenshot, or a paste.
- Anything that needs an access key, an account, payment or contacting anyone.
- Real phone hardware, an on-screen keyboard, screen readers, and the Portuguese pages.

## Screenshots (JPEG, quality 70)

01-start.jpg, 02-menu.jpg, 03-send.jpg, 05-secret-view.jpg, 08-say-words.jpg, 12-message.jpg, 09-friend-open.jpg, 10-friend-after-picture.jpg, 11-friend-opened.jpg, 13-the-picture.jpg
