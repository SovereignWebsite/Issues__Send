# First visit to send.sgit.ai/use/: send a file to a colleague

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

Written by an AI agent playing a first-time visitor, as a test. Not a person.

**Result: yes, the colleague opened it.** On a phone-sized browser the colleague opened the picture, typed the passphrase and saved meeting-notes.txt, byte for byte the same as the 20 KB file sent (checked with cmp). No account and no access key were needed.

**Clock:** start Mon 28 Dec 2026 23:51:23 UTC, end 23:53:15 UTC: about 2 minutes of scripted work (plus reading time between runs).

Setup: Playwright with Chromium. Sender: 1280x800, deviceScaleFactor 1. Colleague: a separate context, 390x844, isMobile, hasTouch. The picture (PNG) and the passphrase were passed between the two contexts inside the script. The passphrase was made by the site; I typed no real secret.

## Steps

| # | Page's exact words | What I did | Result | Match |
|---|---|---|---|---|
| 1 | /use/: "Use it: examples" ... "Sending needs an access key." | Read it. It is a code page for developers. | Told me I need a key, which turned out not to be true for the page way | no |
| 2 | Menu "Send ▾" > "Send a file or a secret" | Went to /send/ | Drop area: "Drop or paste anything here", "Choose a file" | yes |
| 3 | "Choose a file" | Chose meeting-notes.txt (20.0 KB) | "How it goes": "In a picture / no account, up to 20 MB" and "In your own Google Drive / free, up to 100 MB"; Google Drive was selected by default, button read "Sign in with Google and send" | partly: the no-account way is not the default |
| 4 | "In a picture / no account, up to 20 MB: send it as a file" | Selected it | Button became "Make the picture" | yes |
| 5 | "More choices" > "Who can open it?" | Opened it; "Whoever has the picture and a passphrase" was already selected, with six made-up words | Chose to keep this, so only the colleague (who gets the words by another way) can open it | yes |
| 6 | "Make the picture" | Clicked | "Your file is in this picture", passphrase shown large, "This page does not keep it." | yes |
| 7 | "Save the picture" | Clicked | Downloaded a-file-for-you.png, 2.53 MB | yes |
| 8 | Phone: /open/ "Choose a picture or a file" | Gave it the PNG | "This file is encrypted with a passphrase. The person who sent it has the words." | yes |
| 9 | "Passphrase" / "Open" | Typed the six words, tapped Open | "Here it is", text preview, "Save the file" | yes |
| 10 | "Save the file" | Tapped | meeting-notes.txt downloaded, identical to the original | yes |
| 11 | (extra) wrong words | Typed made-up wrong words | "It did not open. Check each word, and the order, with the sender." Clear. | yes |

Screenshots: not kept here (one phone screenshot of /use/ is in this folder).

## Where I hesitated or guessed

- /use/ itself has no button to send anything. I guessed the "Send" menu was the way. The only plain link is in the side list "ON THIS PAGE", which mixes this page's three headings with links to the whole site.
- /use/ says "Sending needs an access key." I nearly stopped there and switched to the secret text fallback. Only /send/ showed "In a picture / no account".
- On /send/ Google Drive was preselected. A first-time visitor in a hurry would press "Sign in with Google and send".
- Under "More choices", with "In a picture" chosen, "Where the encrypted file is kept" still offers "On the Send server, until it ends", "In a vault" and "In your own Google Drive", with none selected. I could not tell if picking one would undo "In a picture". I left them alone.
- "One person, with their key" sounded like the best match for "only they can open it", but it needs the colleague to make a key first. I chose the passphrase instead.
- A 20 KB file became a 2.53 MB picture. The page warns about it, but it is surprising.

## Faults (page's exact words, then proposed words)

1. /use/: "Sending needs an access key." Proposed: "Sending from your own code needs an access key. To send a file from this site with no account and no key, go to Send a file."
2. /use/ breadcrumb and title: "Examples, a page and a server of your own" / "Use it: examples". Proposed: "Code examples: send from your own page, script or laptop".
3. /use/: "The code still calls it a token: accessToken and x-sgraph-access-token are both your access key." Proposed: "In the code, the access key is called accessToken (and the header x-sgraph-access-token)."
4. /use/: "Whoever gets the picture drops it on the open page." Proposed: "Whoever gets the picture opens it on the Open page (send.sgit.ai/open)."
5. /use/: "The picture: where the file is and its key, and no web address." (code comment) Proposed: "The picture holds where the file is kept and its key, but no web address."
6. /use/: "This site itself may not talk to your machine, so open the copy at http://127.0.0.1:8000/." Proposed: "This website cannot reach a server on your own computer, so open your local copy at http://127.0.0.1:8000/."
7. /use/ shows endpoint 'https://send.sgraph.ai' while the site is send.sgit.ai, with no word why. Proposed, beside the code: "send.sgraph.ai is the server this site sends to."
8. /send/ default choice: Google Drive is selected, though the heading line says "you hand it over as a picture". Proposed: make "In a picture" the default, and label it "In a picture: no account, no key, up to 20 MB".
9. /send/ "More choices", with "In a picture" chosen: "Where the encrypted file is kept / On the Send server, until it ends". Proposed: hide this group when "In a picture" is chosen, or say "With In a picture, the file is inside the picture, so it is kept nowhere else."
10. /send/: "One person, with their key / nobody else can open it, not even you". Proposed: "One person, with their key (they make one first on the Keys page) / nobody else can open it, not even you".

## Words on /use/ a first-time visitor would not understand

"access key" vs "token", "vault", "the open page", "Uint8Array", "transferId", "keyString", "git clone", "a server on this machine", "local-dev-token", "the API's 43 tests", "v0.1.3", "pinned", "manifest", "llms.txt". The whole page assumes a programmer; nothing says so at the top.

## What I did not try

- Google Drive, vault, "On the Send server" and access-key ways (no sign-in, no key, by rule).
- "One person, with their key" and "Swap keys with somebody".
- "Whoever has the picture" with no passphrase; "Send it in two halves"; Copy and Share buttons.
- Sending the picture through a real chat or e-mail (not allowed); the picture went straight from one context to the other, so I did not test what a chat app's compression does.
- The secret text fallback: not needed, since a file way works without a key.
- Real phone hardware, other browsers, screen readers.

No security weakness seen; no weakness.md written.
