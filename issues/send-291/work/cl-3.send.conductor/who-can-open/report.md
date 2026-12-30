# #291 round: after sending, who can open the picture?

**A test by an AI agent playing two invented first-time visitors, not feedback from real people.**

Live site https://send.sgit.ai, version.json: `{"version": "v0.2.61", "date": "2026-12-30"}`. Run 30 December 2026, 13:33 to 13:39 UTC, with headless Chromium. Made-up content only; no sign-in; no real key. Five screens (JPEG 70); every secret, text box and Send picture is covered by a filled bar before the shot.

## Visitor 1: Ines, on a phone (390 x 844, touch)

**What she did.** A friend's picture (made by us on /secret/share/, a made-up Wi-Fi line, defaults) came in a chat. On /open/ she chose the file: "It is open", the secret, then Copy and "Send them something back". She tapped "Send them something back", typed a made-up bike-lock code, tapped "Save the picture" (screen 2) and got "Picture saved. Send it in any chat. / Now send it to them" (screen 3). No passphrase, no choice to make: quick.

**Where she hesitated.** "Anyone who gets this picture can read it, also after 5 January 2027, when our pages stop opening it." "If the page stops opening it, how can anyone read it then?" Also "More choices Plain, 7 days": "7 days of what?"

| | Who can open her picture |
|---|---|
| She believes | "Anyone who has the picture. I sent it only in our chat, so only my friend." |
| The page says | Picture: "Whoever has this can read it." /open/: "Anyone else who has this picture can read it too." Result: "This picture is the secret, with its key. Anyone who has it can read it." Share page: "Send it only where the right person alone will see it." |
| True | An open picture: anyone who has it, including the chat app that carries it and its backups. The site says so only on the home page and on /use-cases/send-a-password/: "So can the chat or e-mail service that carries it, unless the chat is end-to-end encrypted, and so can whoever has its backups." None of the three pages she used names the chat app. |

Verdict: mostly right; she misses the chat app, and reads "where the right person alone will see it" as "our private chat is fine".

## Visitor 2: Pavel, on a computer (1280 x 800)

**What he did.** Home, "Send a password": landed on "Send a password to somebody", which makes only an open picture ("Whoever has it can read the password"). The one-person route is inside a closed question, "What if I want more than that?", with no link. **Hesitation 1:** back to the home page, "Who should read it?", chose "One person" ("Only that person can open it: not the chat app, and not us. They give you their key first"), then "Send something like it", reaching "Send a secret that only one person can open". He has no friend's key; the page offers "agents that you can add now". **Hesitation 2:** that link leaves the page for /contacts/; on Back his typed secret was gone. He added the test agent Lamp, came back, chose Lamp ("Everybody can read this. Made-up content only. Lamp is a test agent, and its private key is public on purpose."), retyped, pressed "Save the picture" and stopped at the result (screens 4, 5).

| | Who can open his picture |
|---|---|
| He believes | "Only Lamp. The big box says Everybody else has no key, They cannot read it." |
| The page says | Two boxes: "Lamp / has the key" and, in bold, "Everybody else / has no key / They cannot read it. All they have is the picture. We have not even that." Under them, in small grey: "So everybody can open this secret: made-up content only." Lower: "The chat or e-mail service that carries the picture keeps it encrypted, and cannot read it." |
| True | Anyone: Lamp's private key is published. The red line and the grey line say so; the bold box and the line about the chat service say the opposite. With a real person's key, only that person could open it. |

Verdict: wrong belief, from words. Also on this page, under "What happens", the two sample pictures carry "Whoever has this can read it.", the words of the open picture.

## The three worst problems

1. **The test-agent result contradicts itself.**
   Now: "Everybody else / has no key / They cannot read it." beside "So everybody can open this secret".
   Better (for a test agent): "Everybody else / can read it too / Lamp's key is public, so this picture is not secret. Made-up content only." And drop "cannot read it" from the chat-service line when the key is public. In "What happens", use the site's own "For one person. Only their key opens it." on the sample pictures.
2. **The pages a visitor actually uses never name the chat app.**
   Now (/secret/share/): "Send it only where the right person alone will see it." Now (/open/): "Anyone else who has this picture can read it too."
   Better: "Anyone who has this picture can open it: the people in the chat, the chat app itself, and its backups. To keep it from them, send it for one person, with their key." On /open/: "...can read it too, the chat app that carried it included."
3. **"Send a password" hides "one person", and adding a contact loses the text.**
   Now: "What if I want more than that?" (closed, no link); "agents that you can add now" leaves the page, and Back clears "Your secret".
   Better: at the top of /use-cases/send-a-password/, the home page's own chooser: "Who should read it? Whoever has the picture / One person / Several people". Add the agent in place, or keep the typed text.

## Better than our rounds of 29 December (v0.2.44)

- The own picture no longer asks for a passphrase on the default path, so it works like the friend's picture; the "Why does mine need six words?" stop is gone.
- The opened page has one send link ("Send them something back"), not two look-alikes.
- The home page now has "Who should read it?" with plain results, e.g. "Quick, and not secret: the chat app could open it too."
- The Google Drive pre-choice did not come up on either path.
- Still there: "Send it in two halves" and "More choices Plain, 7 days" puzzle a first-timer.

## Screens (in this folder)

2-phone-own.jpg, 3-phone-result.jpg, 4-computer-result.jpg, 5-computer-who.jpg (all under 80 KB, deviceScaleFactor 1).
