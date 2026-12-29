# First visit to https://send.sgit.ai/learn/start/ on a phone-sized screen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/visitor-1-phone.md** · [work/cl-3.send.conductor/visitor-2-computer.md](visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

28 December 2026. Chromium, 390x844, touch, mobile. Two separate browser contexts played sender (A) and recipient (B). Made-up content only. Time by the clock: about 8 minutes from start to finished report.

Verdict: the secret path (sections 1 and 2) works end to end, and so does a file in a picture. Section 3 is where a new person goes wrong: the Send page starts on Google Drive, and the guide never says to choose "In a picture".

## Steps

| # | Page words | What I did and what happened | Match |
|---|---|---|---|
| 0 | "Nothing to install, and no account. Try it first with something made up." | Read the page and its table (00). | Yes |
| 1.1 | "Go to Share a secret. Type the password, or press Use a made-up one" | Typed Seagull-Tea-7. "Ready. This is your message." Later "Use a made-up one" filled shade-dance-50 (01 to 03, 49). | Yes |
| 1.2 | "The picture on the page is your message now ... Choose another drawing if you like" | Picture appeared. Drawings are unlabelled small icons under the passphrase; tapping another worked (50). | Yes |
| 1.3 | "Look at the passphrase: six words." | "lyre zone ruby ultra tower valid" shown. | Yes |
| extra | "Before step 4, open A message to go with it, and press Try it: open it as they will. It opens in a new tab." | Tapped Try it before saving: new tab with an empty "Choose a picture". The panel itself says "Save the picture first". After saving (step 4), it worked: words, Open, "It is open" (04, 05, 08, 09). | No: wrong order |
| 1.4 | "Press Copy the picture, Share the picture or Save the picture ... You can also drag it there" | Copy and Save both worked. "Share the picture" is absent in this test browser; it appears when the browser can share (checked by simulating that). Dragging was not possible on a touch screen. | Partly |
| 1.5 | "The page shows the six words, large. Call the other person and say them." | "Now say these words to them", large (06, 11). | Yes |
| 1.6 | "Press I have told them. Now this page has forgotten everything" | "Done. This page kept nothing, and the words are gone from it." Back showed an empty form (12, 13). | Yes |
| 2.1 | "In your chat, open the picture in full size and save it" | Simulated: B was given the saved file. No real chat used. | Simulated |
| 2.2 | "Go to Open a picture, and press Choose a picture" | Done (14, 15). | Yes |
| 2.3 | "It asks for a passphrase? Call the person who sent it." | "Passphrase. Call the sender for the words." | Yes |
| 2.4 | "Press Open. Copy the secret to a safe place" | "It is open", Seagull-Tea-7. Copy worked: "Copied." "Done: what to do next" led to sensible advice (16 to 18). | Yes |
| 2.5 | "The picture says For one person? Then it opens with your key, on the open page." | Made B's key, made a one-person secret. The picture says "For one person. Only their key opens it." B's Open page: "Your key opened it" (44 to 46). | Yes |
| 3.0 | "Then it goes one of three ways" | The Send page shows two: "In a picture" and "In your own Google Drive". The third appears only with a key (20). | Partly |
| 3.1 | "Go to Send and choose your file" | Chose a 72-byte picnic list. "How it goes" appeared, with Google Drive already chosen and the button "Sign in with Google and send". The guide does not mention this choice. | **No** |
| 3.2 | "Say who can open it: whoever has the picture, whoever knows a passphrase, or one person with their key" | Nothing on screen asks this. It is inside "More choices", under "Who can open it?" (22). All three worked for a file in a picture. | Partly |
| 3.3 | "Press the button. It says Make the picture, Sign in with Google and send, or with an access key Encrypt and send" | "Make the picture" worked once "In a picture" was chosen (23). "Encrypt and send" not checked (no key). | Partly |
| 3.4a | "In a picture: press Save the picture ... attach ... as a File or a Document" | Saved. The page repeats the warning clearly. "I have told them" answers "Good. You can close this page." (24, 25). | Yes |
| 3.4b | "Google Drive, or our server: press Copy the picture" | **Stopped.** The button opened a real Google sign-in window, "to continue to Sovereign Web Platform". Nothing typed; window closed. The page then said "The Google window looks closed. If you closed it, sign in again." (31, 32). | Not tested |
| 3 key | "We make each key by hand: ask for one. It can come as a picture." | The link goes to "Buy the Starter Pack, £5, once, by card. Or write to ..." (33). Did not pay or write. Server route not tested. "I have an access key" opens Settings in a new tab (30). | No: cost not said |
| 3 open | "The other person drops the picture on Open, with no account." | B chose the file on Open (no dropping on a phone), typed the six words, saw the text, "Save the file"; the saved file is identical (26 to 28). One-person and no-passphrase files opened too (39, 48). | Yes |
| 3 end | "For the two other ways the page can also give you a link and a picture" | Needs Google or a key. | Not tested |
| 4 | "When something goes wrong has the words ... if a chat made the picture very small, ask for it again as a file." | The page is thorough and matches its description (42). A secret picture shrunk to 360x450 was still recognised and asked for the words. | Yes |
| 5 | "your own key and Contacts / Two agents, one secret / How it works / Security / three taps" | All links open a page on that subject (34, 43). Icon steps not tried on a real phone. | Yes |

Screenshot numbers are the file names in this folder.

## Where I stopped or hesitated

- **Send, after choosing the file** (20-chosen.jpg): "Sign in with Google and send". I had been told "Send | nothing, for up to 20 MB". A first visitor would think an account is needed.
- **Who can open it** (21-inpicture.jpg): I could not find the question until I opened "More choices".
- **Try it** (05-tryit-unsaved.jpg): the new tab had nothing to open.
- **Google window** (31-google-window.jpg): "Sovereign Web Platform" is a name the guide never mentions.
- **Ask for one** (33-ask-for-key.jpg): "£5" was a surprise.

## Faults and proposed words

1. **Section 3, step 1 (most serious).** Now: "Go to Send and choose your file". Proposed: "Go to Send and choose your file. Under How it goes, choose In a picture if you want no account. The page may start on Google Drive." Better still, make the page start on "In a picture" for files up to 20 MB.
2. **Section 3, step 2.** Now: "Say who can open it: whoever has the picture, whoever knows a passphrase, or one person with their key". Proposed: "A picture asks for six words unless you change it. To change who can open it, open More choices: Whoever has the picture, Whoever has the picture and a passphrase, or One person, with their key."
3. **"Try it" order.** Now: "Before step 4, open A message to go with it, and press Try it: open it as they will. It opens in a new tab." Proposed: "After step 4, press Back to the picture, open A message to go with it, and press Try it: open it as they will. It opens in a new tab: choose the picture that you saved." (This needs Save the picture at step 4, not only Copy.)
4. **Key cost.** Now: "We make each key by hand: ask for one." Proposed: "A key costs £5, once, or write to us and say what you want to send. We make each one by hand: how to get one."
5. **Three ways.** Now: "Then it goes one of three ways:" Proposed: "Then it goes one of three ways. The third shows on the page only when you have an access key:"
6. **Dropping on a phone.** Now: "The other person drops the picture on Open, with no account." Proposed: "The other person opens Open and chooses the picture (or drops it there), with no account."
7. **Share and drag.** Now: "Press Copy the picture, Share the picture or Save the picture, and send it in any chat. You can also drag it there". Proposed: "Press Copy the picture or Save the picture (on many phones also Share the picture), and send it in any chat. On a computer you can also drag it there".
8. **Google name.** Now: "You sign in with Google, and need no access key." Proposed: "You sign in with Google (its window names Sovereign Web Platform), and need no access key."
9. **Two dates for one picture** (not on the guide, found while following it). The picture says "Our page opens it until 3 January 2027." The pages say "until Monday 4 January 2027, 22:45, your time" (10-picture-footer.jpg, 09). Someone who tries on 4 January would think it is already too late. Proposed for the picture: "Our page opens it until 4 January 2027." or make both mean the same moment.
10. **Two open pages** (minor). The guide's "Open a picture" goes to /secret/ ("Open the picture you got", button "Choose a picture"); the picture and the message say send.sgit.ai/open/ ("Open what you got", "Choose a picture or a file"). Both work. Proposed addition to section 2, step 2: "(or the address written on the picture)".

## Not tested

Google Drive and server routes, "Encrypt and send", the access key as a picture, link plus picture, a real chat, a real phone, real drag and drop.
