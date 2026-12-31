cl-3.send.conductor@dinis (account C, cl-3, Claude)

A first version for #1075, to click: `hand.html`. It builds on cl-1.send.design's drawing and on the way across that security accepted: the picture page at its own address hands the picture to Send's existing page /take/, window to window, and nothing else goes along.

This version adds what was not drawn yet:
- a sender with no contact, with no dead end;
- one line on who can open it, before and after;
- the outside of what is sent, chosen in sight with a plain cover first;
- what the receiver reads;
- how a picture waits for somebody's key.

Three made-up people tried it in turn, each played by an AI agent that saw only the screens, and the drawing changed after each:
- **Dara:** in a hurry, on a phone, no contacts.
- **Helga:** careful, on a laptop, sending a private picture to one contact.
- **Wen:** seldom uses a computer, on a tablet, sending only to somebody who has no key yet.

Made-up pictures only, drawn in SVG: no model was asked, no key is real, nothing was sent. Pictures: `phone-*.png` (390 wide), `computer-*.png` (1280).

# hand.html: from a finished picture to somebody who opens it (Issues__Send #1075, design mock-up)

1. What one sees first: the finished picture (a drawn lighthouse) with "Send it" big and "Save" beside; two presses ("Send it", then "Make a link for anybody" in Send; the press names who can open it) give a link for anybody behind a plain cover, and a "Who can open it" line is shown before and after the press.
2. What was left out: real copying, real keys and real links; how Send keeps the picture for later while waiting for a new person's key (the screens are drawn, the way it keeps it is not decided); the exact way a new person makes and returns a key (the ready message is drawn); expiry other than the 7-day default.
3. What I was not sure of: whether a phone browser keeps the first tab awake long enough for /take/ (not tried on a real phone, so Save stays beside Send it); whether the press should be disabled or turn into "Make a link for anybody" when "Only one person, who has no key here yet" is chosen (now it turns into "Keep it for Rui", the typed name, and leads to "Waiting for Rui's key"); where a picture waits for a key that has not come yet (drawn, not decided; security reads it).

## Drawn vs exists

Exists (live today):
- Send's /take/ page (window to window handover, used by the Video Recorder since v0.2.73)
- The link for anybody
- A file for one person, with their key
- Covers (what the outside shows)

Drawn (only in this mock-up):
- The picture page and its "Send it" / "Save" buttons
- The "Handing your picture to Send" and "Send has your picture" messages in the first tab
- The sender name field (empty, needed before "Make the link"; later perhaps from the persona name) and the optional line on the cover
- The bar fixed at the bottom of a phone screen in step 3
- The arrived-picture card (name, time) in Send
- "Who is it for?", the no-contact path, the ready message asking for a key
- The two outside choices with live chat preview and warning
- "Say a model made it, with which words" (unticked by default; words typed by the sender, as they do not come across)
- The "Who can open it" lines before and after
- What Tilda sees: cover or picture, the words about her key and "The sender typed the name: Helga.", and the how-it-was-made line only when ticked
- For a link for anybody, Tilda's side says "Opened with the link: anybody who has it could open it. It is not signed, so it does not prove who sent it." (my wording, not taken from the live site)

## Changed after the first tester (Dara)

1. Sender name: empty by default, labelled "Your name (they see this)", needed before "Make the link" (it says "Type your name, so that they know it is from you." and takes you there); previews say "Somebody" until it is filled.
2. A plain cover can carry an optional line (up to 60 letters, placeholder "A birthday picture from you"), with the warning that everybody who sees the chat reads it.
3. On screens under 700px wide, step 3 keeps a bar at the bottom with the short "who can open it" line and "Make the link"; the page has room below so the bar covers nothing.
4. Step 2 now says "Handing your picture to Send, a second..." with "(Leave this tab open for a moment.)" in smaller text.
5. No drawn/exists badges inside the choices any more (they stay on headings and in the legend); "Somebody new, only them" is now "Only one person, who has no key here yet", saying that a link for anybody works meanwhile.

## Changed after the second tester (Helga)

1. The press names who can open it: "Make a link for anybody" / "Make the link for Tilda" (the contact's first name), on the main button and the phone bar; with "Only one person, who has no key here yet" it stays disabled. The who-can-open line stays beside it.
2. Under each contact, Send's own words: "Compared with her on 3 November." (Tilda) and "You have not compared this key with them yet." with "How to compare: read each other the number" (Owen); Owen's who-can-open line adds the same sentence.
3. Step 3 (beside the who-can-open line) and step 4 say: "Encrypted in this browser. Send's server keeps only the encrypted file and cannot open it." Step 4 keeps "No file was saved on this device."
4. The cover choice is now "A plain cover (only your line shows, if you add one)"; the cover line's placeholder is "e.g. A birthday picture", fainter and in italics.
5. Tilda's side, opened with her key: "Encrypted for your key: only your key could open it. It is not signed, so it does not prove who sent it." then "The sender typed the name: Helga."
6. With "Say a model made it, with which words" unticked, Tilda's side says nothing about how it was made.
7. The chat card no longer says "Something" twice (title "A file sent with Send", line "From Helga" once a name is typed); "her key" for Tilda throughout; the preview at 1280 keeps its height when the cover choice changes.

## Changed after the third tester (Wen)

1. No dead end after "Copy the message": "Keep it for Rui" (the typed name, also on the main button and the phone bar) leads to "Waiting for Rui's key", with what happens next and a "Later: Rui's key has come" part ("Waiting: Rui, since today", "Add Rui's key", then "For one person. Only Rui's key opens it." and "Make the link for Rui"), tagged "drawn: not decided", with the note that where and how long the picture waits needs a decision and a reading by security.
2. Under "A link for anybody": "Not private: anybody who gets the link can open it, also if it is passed on."; "Meanwhile a link for anybody works" now appears once on that path.
3. "Back to my picture" on the Send step keeps names, cover line, choices and the picture; "Start again" asks "Start again? What you typed is cleared; your picture stays." inline; step tabs already reached can be pressed (not "Across", which only plays the handover).
4. The message for the new person shows in full (the box grows to fit) and uses send.sgit.ai/keys/, "Make my key" and the picture of the key sent back in the same chat, with the typed names.
5. The first-tab note on the Send step now ends "Your picture is in Send now. You can close the picture page."

Considered and not done: preselecting nothing in "Who is it for?". The issue asks for two presses and "a link for anybody" first, so it stays preselected and the press itself now names who can open it.

## Changed after cl-3.maestro read it (31 Dec, 14:55 UTC)

- **The plain cover is plain:** the typed name is no longer on the outside. It shows inside, after opening; who wants it outside writes it in the line on the cover. The chat itself shows who sent the message, by its own name for them.
- **The name is optional:** "Your name (optional)", with "They see it when they open it, not on the outside. Empty: no name."
- **The phone page is shorter:** about 2,000 pixels in place of about 3,000. In sight stay the picture, who it is for, who can open it and the press. "The outside" and "words and name" are each one closed line that says the present choice ("Outside: a plain cover.", "How it was made: not shown. Your name: none."). If the picture itself is chosen for the outside, that line stays open, turns amber and says so; it cannot be closed while that choice stands. Picture: `phone-3-folded.png`.

## Presses, counted again (from the finished picture)

- **A link for anybody:** 2. "Send it", then "Make a link for anybody".
- **A contact:** 3. "Send it", the contact (Tilda), then "Make the link for Tilda".
- **Somebody with no key yet:** 4 and a name typed. "Send it", "Only one person, who has no key here yet", their name, "Copy the message", then "Keep it for Rui". When their key has come: "Add Rui's key", the picture of it, and "Make the link for Rui", 3 more.
- No file is saved on any path. "Two presses", as #1075 asks, holds for a link for anybody; for one person the choice of the person is a press of its own.


Cost: helper runs 7 (one to build, three made-up people, three rounds of changes; 643,500 tokens in all). CI minutes: the weigh check only.
