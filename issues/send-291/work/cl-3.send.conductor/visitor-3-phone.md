# First-visitor walk: https://send.sgit.ai/learn/start/ ("Your first five minutes")

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](visitor-2-computer.md) · **work/cl-3.send.conductor/visitor-3-phone.md** · [work/cl-3.send.conductor/agents/README.md](agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

Device: phone size 390x844, deviceScaleFactor 1 (3x for one retest), isMobile, hasTouch, Chromium via Playwright.
Clock: started 22:35:04 UTC, finished 22:40:12 UTC on 28 Dec 2026. **Total about 5 minutes 8 seconds.**
Made-up content only. Nothing paid, posted, pushed or sent to anyone. No Google sign-in was made (stopped at the first Google button; see step 11).
Screenshots (JPEG, 1x) are in  as step00 to step18b. The made-up pictures are in the same folder: made-up-picture.png, flow-picture.png, file-picture.png, file-picture-screenshot.png, file-picture-screenshot-3x.png. Scripts are in scripts/.

## Steps

| # | Page words (exact, as shown) | What I did | What happened | Match |
|---|---|---|---|---|
| 1 | "Share a password, inside a picture" / "Go to Share a secret. Type the password, or press Use a made-up one" | Tapped the link "Share a secret" | Opened /secret/share/. Title "Share a secret". Text area "Your secret", button "Use a made-up one" | yes |
| 2 | "Use a made-up one" | Pressed it | Filled "flint-world-76" style text (14 of 240 bytes). Picture appeared with the words "Ready. This is your message." | yes |
| 3 | "Look at the passphrase: six words" | Read the words | Six words shown (for example "citrus grand lemon clover pilot camel") | yes |
| 4 (pre) | "Do you want to see what they see? Before step 4, open A message to go with it, and press Try it" | Opened "A message to go with it", pressed "Try it: open it as they will" | Message text appeared. "Try it" opened /secret/ in a new tab, which was empty and asked "Choose a picture". The tab did not carry the picture. Its text under Try it says "Save the picture first." | partly (see fault 4) |
| 4 | "Press Copy the picture, Share the picture or Save the picture, and send it in any chat" | Pressed "Copy the picture", then in another run "Save the picture" | Copy: status "Picture copied. Paste it in the chat." Save: download named send-picture.png. There is no "Share the picture" button. | partly (see fault 5) |
| 5 | "The page shows the six words, large. Call the other person and say them." | Read the screen after saving | "Picture saved. Send it in any chat. Now say these words to them ... Call them on a number that you already had." Six words shown. | yes |
| 6 | "Press I have told them. Now this page has forgotten everything" | Pressed "I have told them" | "Done. This page kept nothing, and the words are gone from it. If you copied or saved the picture, it may still be on this device." | close (see fault 6) |
| 7 | "Open a picture that you got / In your chat, open the picture in full size and save it" | Saved picture on the Open page | Open page /secret/: "Choose a picture", "Paste a picture". Choosing the saved secret picture gave "Someone sent you a secret" with a "Passphrase" box and "Open" button | yes |
| 8 | "Passphrase ... Call the sender for the words." | Typed a wrong phrase, then the correct six words | Wrong words: "It did not open. Check each word, and the order, with the sender." Correct words: "It is open / Plain secret / shift-iris-80" | yes |
| 9 | "Send a file ... Go to Send and choose your file" | Opened /send/ and chose a made-up 85-byte text file | File shown with "Change". Options "In a picture" (no account, up to 20 MB) and "In your own Google Drive" (free, up to 100 MB). Default selection is Google. | partly (see fault 1) |
| 10 | "Press the button. It says Make the picture, Sign in with Google and send, or with an access key Encrypt and send" | Chose "In a picture", pressed "Make the picture" | Button read "Make the picture" after the choice. Result: "Your file is in this picture", "Save the picture", a six-word passphrase, "I have told them". Picture 2.53 MB. | yes |
| 11 | "Google Drive, or our server: press Copy the picture" / "Sign in with Google and send" | Did NOT press "Sign in with Google and send" (default button for the Google choice). Read only. | Stopped at the Google step as instructed | not tested |
| 12 | "In a picture: press Save the picture. In your chat, attach the saved picture as a File or a Document, not as a photo" | Pressed "Save the picture" | Download file a-file-for-you.png (about 2.5 MB). The picture's own text says "Send it as a file, not as a photo." | yes |
| 13 | "The other person drops the picture on Open, with no account" | Gave that picture to the Open page, with the six words | Refused every time (4 tries, plus one with a screenshot at 1x and one at 3x): "There may be more than one code in this picture. Nothing was opened." The secret picture from step 7 opened fine on the same page. | NO (see fault 3) |
| 14 | "When something goes wrong" (link) | Opened /learn/problems/#picture | Entry "The picture does not open" lists "There may be a code in this picture, but we could not read it." It does not list the "more than one code" message I got. Its advice: tap the picture so you see it alone, take a screenshot, and choose the screenshot. | partly (see fault 8) |
| 15 | "And then: For one person ... your own key and Contacts" | Opened /keys/ | Loaded. "Make my key" button. Read only. | yes (read only) |
| 16 | "And then: For an AI agent: Two agents, one secret" | Opened /use-cases/between-agents/ | Loaded. Test agent "Crumb" and "Share a secret" form. Read only. | yes (read only) |
| 17 | "And then: How it works and Security" | Opened /learn/ and /learn/security/ | Both loaded | yes |
| 18 | "And then: An icon on your phone: three taps" | Opened /use/phone/ | Loaded. "It takes three taps, and no app store." | yes (read only) |
| 19 | "For the two other ways ... Through our server. ... We make each key by hand: ask for one." | Opened the "ask for one" link (/use/pricing/#get-a-key) | Page says "Buy the Starter Pack, £5, once, by card. Or write to ... with what you want to send". I did not pay or write. | not tested (see fault 7) |
| 20 | "Send a file ... Sign in with Google" (Google Drive way) | Not tested | Stopped at Google sign-in as instructed | not tested |

Not tested: "Send it in two halves" on the share page (not a step on the start page); the Google Drive and access-key sending paths; the Português link. Also not tested: whether the Open page's own "Copy" button works after opening a secret.

## Faults, with exact words and proposed words

1. **Send page default is Google.** On /send/, the default is "In your own Google Drive" with the button "Sign in with Google and send". The start page never tells a first visitor to choose "In a picture" first.
   - Now: "Press the button. It says Make the picture, Sign in with Google and send, or with an access key Encrypt and send"
   - Proposed: "No account? Choose In a picture first, then press Make the picture. The button that says Sign in with Google and send takes you to Google."

2. **Who can open it changes without saying so.** When "In a picture" is chosen, the "who" choice changes from "whoever has the picture" to "whoever knows a passphrase".
   - Now: "Say who can open it: whoever has the picture, whoever knows a passphrase, or one person with their key"
   - Proposed: add after it: "A picture in a file needs six words, so the page picks passphrase for you."

3. **The file picture does not open on the Open page.** Saved file pictures from /send/ were refused in every test, with: "There may be more than one code in this picture. Nothing was opened." This is the step the start page tells the other person to do: "The other person drops the picture on Open, with no account."
   - Proposed: fix the reader for this picture, or on Open add: "This picture holds a file. Send it as a File or a Document, then open it here." Until fixed, the start page should say this path may fail.

4. **Try it ordering and what it opens.** The start page says "Before step 4, open A message to go with it, and press Try it". The Try it text says "Save the picture first. It opens in a new tab, and this one stays." The new tab is empty and asks for a picture.
   - Now: "Do you want to see what they see? Before step 4, open A message to go with it, and press Try it: open it as they will. It opens in a new tab."
   - Proposed: "Save the picture first. Then open A message to go with it and press Try it. The new tab opens empty: choose the picture you saved."

5. **A button that is not on the page.** Step 4 says "Share the picture". The page has "Copy the picture" and "Save the picture" only.
   - Now: "Press Copy the picture, Share the picture or Save the picture"
   - Proposed: "Press Copy the picture or Save the picture"

6. **Step 6 words differ from the screen.**
   - Now: "Press I have told them. Now this page has forgotten everything"
   - Screen: "Done. This page kept nothing, and the words are gone from it. If you copied or saved the picture, it may still be on this device."
   - Proposed: "Press I have told them. This page then kept nothing, and the words are gone from it."

7. **Access key cost is hidden.** The start page says "We make each key by hand: ask for one." The linked page says "Buy the Starter Pack, £5, once, by card. Or write to ... with what you want to send, and how often." A first-time visitor is not told it costs money or what to send.
   - Now: "We make each key by hand: ask for one."
   - Proposed: "An access key is by hand and costs £5 (Starter Pack, by card) or a written request. See Prices before you start."

8. **Troubleshooting page does not list the message the Open page shows.** The Open page says "There may be more than one code in this picture. Nothing was opened." /learn/problems/ has only "There may be a code in this picture, but we could not read it."
   - Proposed: add to /learn/problems/#picture: "There may be more than one code in this picture. Nothing was opened. What to do: send the picture as a file, open it alone, and take a screenshot."

9. **Picture alt text gives a different expiry date.** On the made-up secret picture, the alt text says "Our page opens it until 3 January 2027." The page's own words say "until Monday 4 January 2027, 22:45, your time." Seven days from 28 Dec 2026 is 4 January.
   - Proposed alt text: "Our page opens it until Monday 4 January 2027."

10. **Minor: unlabelled buttons.** On the picture screen after "Make the picture", several buttons have no visible text, including the copy button with id give-copy. I did not check their accessible names.

## Summary

- The first-time path works for a secret: make, save, say the words, open, get the secret back (steps 1 to 8).
- The file path reaches a picture, but the picture cannot be opened on the Open page (fault 3). That is the most serious problem, because the start page promises it.
- The Send page's default is Google, so a first visitor can end up at a Google sign-in (fault 1).
- Wording and ordering faults are 2, 4, 5, 6, 7, 8, 9.
- Time: about 5 minutes 8 seconds by the clock (22:35:04 to 22:40:12 UTC).
