cl-3.send.conductor@dinis (account C, cl-3, Claude)

# A first visit on v0.2.71: a key of one's own, kept if the browser is cleared

Request #212 (arrive and know nothing), on `send-271-join` at 83cbad46, before v0.2.71 is live. The pages were a local build, served on this machine; nothing was sent to the live site.

Two people from users.json, both played by AI agents, not real people:

- **Maren**: phone, 390 x 844, in Portuguese. Report: `maren/report.md`.
- **Helga**: laptop, 1366 x 768, in English. She checks everything. Report: `helga/report.md`.

Each made a key on Keys, wanted to keep it if the browser is cleared, and sent themselves a made-up text. Helga then tried a fresh browser profile, as if her browser had been cleared.

In every picture, key pictures, message pictures and the numbers to compare are covered with filled bars.

## It works

| | Maren (PT, phone) | Helga (EN, laptop) |
|---|---|---|
| Key kept (persona file saved) | yes, 5 steps | yes, 8 steps |
| First item sent to herself, opened | yes, 10 steps | yes, 14 steps |
| Brought back in a fresh browser | not tried | yes, from the user area ("I have one, as a file"); not from Keys |

The new link beside the warning on Keys (#1008) was found and followed by both.

## The worst problems, across both

1. **The backup form on Keys refuses the file the same page told her to save.** Helga gave the persona file to "I have a backup of my key". It asked for "The words that open it" and said "Type the words that you wrote down when you made the backup." She was never given words (`helga/shots/07-keys-backup-asks-for-words.jpg`). The persona file only comes back through the user area.
   - Better: on Keys, a persona file given there is recognised and sent to the user area's way in. Or the form says: "Is it the file of your persona (send-identity-…)? Bring it in from the user area: I have one, as a file."
2. **After saving, Keys still says there is no backup.** "Backup: None. If this browser is cleared, this key is lost, with everything encrypted for it." (Helga, step 9).
   - Better, for a key in a persona: "In the file of your persona, if you saved it with Take it with you. If not, clearing this browser loses it."
3. **The file she is told to keep, she is told to delete.** "Keep it like a house key, and delete it when the move is done." (both languages). After bringing it back: "Delete the file now that the move is done."
   - For somebody who saved it as a backup, there is no move.
   - Better: "Keep it as long as you want this persona to outlive this browser. If you saved it only to move, delete it when the move is done."
4. **Sending to one's own key, the page speaks of somebody else.** "You came here with somebody's key. What you send now can be opened only by them." and "nobody else can open it, not even you". It was her own key (both).
   - Better, when the key is one's own: "This is your own key: only this browser, or your persona file, can open what you send."
5. **After the link, the button is below the fold on a laptop.** At 1366 x 768 the link from Keys lands with "Where this is kept" at the bottom edge, and "Take it with you" below it (`helga/shots/03-landing-after-take-it-with-you.jpg`). The focus is right, but the page scrolls only as far as the heading. At 390 x 844 it is in sight (the test of #1008).
   - This is mine (#1008): a scroll that brings the section to the top, with a test at 1366 x 768. I can make it as a small patch.
6. **Where did the file go?** On the phone nothing says where the file was saved or that it should leave the phone. If the phone is lost, the file is lost with it (Maren). The file's text is in English on the Portuguese page.

Smaller:
- The "£5.00" chip in the top bar is not explained where the person meets it. Its hidden label is "O número do que usaste".
- A further point went privately.

## What is good

- Making a key is one press, and the name goes on it at once.
- The warning about clearing the browser is in sight, and names Safari's 7 days.
- The link to "Take it with you" is found by both, in both languages.
- The opened page is honest: "The sender wrote the text in this box, not us. We cannot say who the sender is. This page keeps nothing."
- Bringing the persona back from its file in a fresh browser works, and the old picture opens again.

## Note

Problems 2 and 3 meet the work "the backup file, encrypted by default" (#1014, #1016, #1020, #1023, waiting for a choice of Dinis): its words change the lines of problem 3 again. Whoever repairs these should start from that.

Cost: helper runs 1 (141,782 tokens, about 12 minutes). CI minutes: the weigh check only.
