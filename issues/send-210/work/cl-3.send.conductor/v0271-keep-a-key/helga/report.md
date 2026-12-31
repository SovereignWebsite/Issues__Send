# Helga, round v0.2.71: a key of her own, kept safe

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1-board-brief/README.md](../../../cg-1-board-brief/README.md) · [work/cg-1-tools-directory/README.md](../../../cg-1-tools-directory/README.md) · [work/cg-1.send.design/after-send/README.md](../../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../../../cg-1.send.design/brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../../../cg-1.send.design/chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../../../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../../cg-1.send.design/learn-routes/README.md) · and 21 more
<!-- /nav -->

Helga is an invented person, played by an AI agent, not a real person. She has to give a relative new bank details, has read that people get tricked this way, and trusts nothing she cannot check. Her own laptop, 1366 x 768, English. This round her goal: a key of her own, kept safe even if the browser is cleared.

Site: a local build of v0.2.71 (branch send-271-join), English pages. Only the screen was used, no source code. The only text sent was made up: "Made up: test 4071".

## Steps, with the words the page showed

1. Arrived at Keys: "Your own key, so that people can send you something that only you can open." and "This browser keeps no keys for you yet." Under "Your key": "Your browser makes it, and the private half stays here. You give people a picture with the other half."
2. Before making anything, Helga opened "I have a backup of my key" to see how she would get it back. It asks for "The backup file of your key" and "The words that open it", with a button "Bring my key back" and "Nothing is uploaded." She noted: so a backup will come with words.
3. Pressed "Make my key". The card: "Give this to people. It is your key, with your name on it. ... It is not secret."
4. Typed "Helga", pressed "Put my name on it". Card: "It says Helga. You can change your name in the User area." (shots/01-key-made-picture-covered.jpg, key picture covered)
5. Read the warning beside the key (shots/02-warning-take-it-with-you.jpg):
   "Without a backup, clearing this browser loses the key, and nobody can open what was encrypted for it any more. Not you, and not us. Some browsers clear by themselves: Safari does it when you do not use a site for 7 days."
   "To keep this key when the browser is cleared, save this persona as a file: Take it with you →. That file holds your private keys and is not encrypted, so keep it like a password, and never send it to anyone."
   She also opened "About this key": "Backup: None. If this browser is cleared, this key is lost, with everything encrypted for it."
6. Clicked "Take it with you →". Landed on the User area. On her screen, the heading "Where this is kept" sits at the very bottom edge; the "Take it with you" button is below the fold, and the "Keys" card above it says "Nobody can bring it back, not us either." (shots/03-landing-after-take-it-with-you.jpg)
7. Scrolled. Read: "Take it with you. This file is not encrypted. Whoever has it is you, with your contacts and any access keys kept here. Keep it like a house key, and delete it when the move is done."
8. Pressed "Take it with you". A file downloaded: send-identity-Helga-2026-12-31.txt. The page said "Saved. Whoever has this file is you: keep it to yourself." (shots/04-file-saved-delete-when-move-done.jpg) **Key kept here.** The file's first line says, in English, that it is a Send identity with its private keys and is not encrypted (the rest was not read, as it holds private keys). Nothing on screen offered "words" for it.
9. Back on Keys, she opened "About this key" again to check. It still said: "Backup: None. If this browser is cleared, this key is lost, with everything encrypted for it."
10. Pressed "Try it: send yourself something". Send opened with: "You came here with somebody's key. What you send now can be opened only by them."
11. Typed "Made up: test 4071" in the secret box. "Ready. This is your message." Under "More choices", "One person, with their key" was already chosen: "nobody else can open it, not even you".
12. Pressed "Save the picture". The page changed to "Now send it in your chat. Your secret is encrypted, and in this picture. This page kept no copy." and "Only the owner of the key sha256:... can open it. Nobody else can, and we cannot. They open it in the browser that has their key." with three steps, "Copy the picture", "Paste it in your chat with them", "They open it". (shots/05-send-to-myself-numbers-covered.jpg, picture and key numbers covered)
13. Clicked "Open" in the top bar ("Open what you got").
14. Chose the picture. "It is open. Your key opened it, in this browser." and "Made up: test 4071". Below: "The sender wrote the text in this box, not us. We cannot say who the sender is. This page keeps nothing." **First item opened here.**

Then Helga tested the promise, as she would before trusting it with bank details. She used a fresh browser profile, as if the browser had been cleared:

15. Keys, "I have a backup of my key", chose her saved file, left "The words that open it" empty (she was never given any), pressed "Bring my key back". The page said: "Type the words that you wrote down when you made the backup." Dead end. (shots/07-keys-backup-asks-for-words.jpg)
16. Went to the User area instead. In a fresh browser it shows "A new persona, in one press" and, further down, a closed line "I have one, as a file": "The file of a persona, saved with Take it with you, here or in another browser. It comes in as a new persona of this browser."
17. Chose the file there. "Helga is here, from its file: 1 key, 0 contacts, 0 files sent. Delete the file now that the move is done." (shots/06-restored-from-file-delete-the-file.jpg)
18. Opened the same picture again in that browser: "It is open. Your key opened it, in this browser." and the made-up text. So the file does bring the key back, but only from the User area, not from the Keys page that sent her to save it.

## Time and steps

- To a kept key (file saved): 8 steps. For Helga, about 4 minutes, as she reads every line (estimate). The agent's run took about 1 minute.
- To the first opened item: 14 steps. For Helga, about 7 minutes (estimate). The agent reached it about 3 minutes after starting.
- To proving the file works after a cleared browser: 18 steps, about 11 minutes for her (estimate), including one dead end.

## Helga's answers

- **What is this site?** "A site that encrypts a message into a picture in my own browser. My key lets people lock something that only I can open. It says it is beta and that the code is open."
- **Who can read what I sent?** "Only whoever has my key: me in this browser, or anyone who gets hold of that file. The page was clear the file is not encrypted. It also said the site cannot read it. I could not check that myself."
- **What would I do if it goes wrong?** "Browser cleared: bring back the file. But the Keys page asked me for words I was never given, and only the User area took the file. Laptop lost: the file is in my Downloads on the same laptop, so I would need a copy elsewhere, on a stick in a drawer. The page never said that, and twice told me to delete the file."
- **Would I use it for something real?** "Not yet for the bank details. The Keys page still says 'Backup: None' after I saved a file, and the place for a backup wants words that do not exist. When a page about safety contradicts itself, I stop. There was also a check that did not add up (a point went privately)."
- **What did I believe that is not true?**
  - She believed a backup comes with words ("The words that open it"). The "Take it with you" file has no words and is not encrypted.
  - She believed "Backup: None" meant her download had failed. The file was fine; the page just does not know about it.
  - She believed "Nobody can bring it back, not us either" (User area, Keys card) meant the file would not help. It did bring the key back.
  - She believed she should keep the file. Both the User area and the restore message tell her to delete it "when the move is done".

## The three worst problems, worst first

1. **The Keys page's own backup box rejects the file the Keys page told her to save.**
   Now: "The words that open it" ... "Type the words that you wrote down when you made the backup."
   Better: "The words that open it (leave this empty for a file saved with Take it with you)", and accept that file here; or, if it cannot, say "A file from Take it with you comes back in the User area: I have one, as a file."
2. **After saving the file, the Keys page still says there is no backup.**
   Now: "Backup: None. If this browser is cleared, this key is lost, with everything encrypted for it."
   Better: "Backup: a file was saved on 31 December 2026 (send-identity-Helga-2026-12-31.txt). If you still have it, you can bring this key back." (or, if the page cannot know: "Backup: we cannot tell whether you kept a file. Take it with you saves one.")
3. **The file she was told to keep is then twice called something to delete.**
   Now: "Keep it like a house key, and delete it when the move is done." and "Delete the file now that the move is done."
   Better: "Keep this file somewhere safe, away from this computer, such as a USB stick in a drawer. It is your only way back if this browser is cleared. Delete it only if you no longer want this key."

A further point went privately.

## What is good

- The warning is right beside the key and does not soften it: "Not you, and not us."
- It is honest that the file is not encrypted and is "you"; "How your key is kept" even names bad browser extensions.
- "Take it with you →" lands on the right section, and the download works with a clear "Saved." line.
- The file really does bring the key back: after a fresh browser and a restore, the old picture opened.
- The opened page does not overclaim: "We cannot say who the sender is."

## Shots

- shots/01-key-made-picture-covered.jpg: the key card, key picture covered in black.
- shots/02-warning-take-it-with-you.jpg: the warning and the "Take it with you →" line.
- shots/03-landing-after-take-it-with-you.jpg: where the link lands on a laptop screen.
- shots/04-file-saved-delete-when-move-done.jpg: "Saved." and "delete it when the move is done".
- shots/05-send-to-myself-numbers-covered.jpg: "Now send it in your chat", picture and key numbers covered.
- shots/06-restored-from-file-delete-the-file.jpg: the restore message in a fresh browser.
- shots/07-keys-backup-asks-for-words.jpg: the Keys backup box asking for words.
