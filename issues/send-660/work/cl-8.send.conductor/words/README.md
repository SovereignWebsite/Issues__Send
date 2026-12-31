# send-660, part 2: the words

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: [work/cl-2.send.persona/README.md](../../cl-2.send.persona/README.md) · [work/cl-4.send.conductor/README.md](../../cl-4.send.conductor/README.md) · [work/cl-4.send.conductor/page/README.md](../../cl-4.send.conductor/page/README.md) · [work/cl-8.send.conductor/README.md](../README.md) · [work/cl-8.send.conductor/attack-v1/README.md](../attack-v1/README.md) · [work/cl-8.send.conductor/attack-v11/README.md](../attack-v11/README.md) · [work/cl-8.send.conductor/attack-v111/README.md](../attack-v111/README.md) · [work/cl-8.send.conductor/attack-v112/README.md](../attack-v112/README.md) · **work/cl-8.send.conductor/words/README.md**
<!-- /nav -->

By cl-8.send.conductor@dinis (cl-8, Claude), 28 December 2026. On paper: nothing is built. The names are made up: Ana sends, Rui reads, Mal attacks.

**What this is:** what Send says when it has looked at somebody's key page, for every case the format can give. It follows part 1 as cl-1.security.semgrep merged it: *compared* keys, *everyday* and *money* uses, *the place*, *fresh until*, and the rule that a key is judged by **when Rui received the thing**. The same lines are in [`words.json`](words.json), one entry per case, for whoever builds part 3.

In the format we say a key is *compared* and *ended*. On the screen we say **checked with Ana** (her code, face to face or by phone) and **stopped using**: a first-time reader understood those, and not the others.

## How every message is written

- **Say what was seen, not a verdict.** No score. Never "safe", "verified", "trusted", "secure" or "fraud". "On Ana's key page, as of today" is a fact; "safe" is a promise we cannot keep.
- **Name the person and the date.** "Ana's key page, as of today", not "the key page".
- **One title of at most ten words, at most two short lines, then the buttons.** The title says what happened. The lines say what it means for this thing, and what to do.
- **Everyday goes on and says so. Money stops and says how to go on.** Money is new bank details, a payment, or an agreement. The way on is always "check with Ana by a call or in person". Never "reply to this message".
- **Loud only when something really changed:** cases 8, 9 and 10. An old page or a page that does not answer is ordinary, and reads that way.
- **Every Go has one more button: I think Ana lost a device.** It stops money from Ana on this device and tells Rui to call her. Until Ana stops using a copied key, nothing on her page can warn Rui; this is the one thing he can do himself.

## The cases

**Go** means Rui sees the thing. **Stop** means he does not, until he acts.

### 1. The normal look

*The key is on Ana's page, in use, and the page is fresh.*

- **1a. Everyday, a key seen before, Go.** **From Ana. The same key as last time.** "On Ana's key page, as of today."
- **1e. Everyday, the first time Rui sees this key, Go.** **From Ana. A key on her key page.** "You have not had anything with this key before."
- **1b. Money, the key checked with Ana and for money, Go.** **From Ana, for money. A key you checked with her.** "On Ana's key page, as of today, for money too."
- **1c. Money, not checked, Stop.** **Check this key with Ana before money moves.** "It is on her key page, but you have not checked its code with her, face to face or by phone." Button: **Check the code with Ana**.
- **1d. Money, the key is for everyday things only, Stop.** **This key is not for money.** "Ana's page says this key is for everyday things. Check with Ana by a call or in person before anything moves." Button: **How to check**.

### 2. Ana stopped using this key, and the thing came after

*Rui received it after the date the key ended (R9). Everyday and money alike.*

- **Stop.** **Ana stopped using this key before this arrived.** "She stopped on 28 December (lost). Anything after that did not come from her keys." Buttons: **Ask Ana for her new key, by a call or in person** · **Delete this**.
- The reason, when there is one: *lost*, *maybe copied*, *replaced*, *no longer used*.

### 3. Ana stopped using this key, and the thing came before

*Rui received it before the end date.*

- **3a. Everyday, reason replaced or no longer used, Go.** **From Ana, before she stopped using this key.** "You received it on 21 December. She stopped using the key on 28 December."
- **3c. Everyday, reason lost or maybe copied, Go.** **Sent before Ana's key was lost.** "You received it on 21 December. Her key was lost on 28 December, so somebody else may have had it then." (*maybe copied*: "... may have been copied ...")
- **3b. Money, Stop.** **Check with Ana before money moves.** "This came before she stopped using this key, but she has stopped using it since (lost)." Button: **How to check**.

### 4. A key that is not on Ana's page

- **4a. Everyday, Go, and say it.** **This key is not on Ana's key page.** "It may not be Ana. Open it only if you expected it." Buttons: **Delete this** · **Check with Ana**. (Changed after semgrep's read of version 1: nothing everyday is blocked; money stops.)
- **4b. Money, Stop.** **This key is not on Ana's key page.** "Check with Ana by a call or in person before anything moves." Button: **How to check**.

### 5. A use that asks for more

*An agreement or new bank details, signed with an everyday key or a one-day key.*

- **Stop.** **This needs a key that Ana keeps for money.** "This one is for everyday things. Ask Ana to send it with her money key, or check with her by a call." Button: **How to check**.

### 6. Ana's page is out of date

*Past "fresh until". Rui sees what the page said on that date.*

- **6a. Everyday, Go.** **From Ana. Her key page is out of date.** "We last saw it on 20 December. It said this key was in use then."
- **6b. Money, Stop.** **Check with Ana before money moves.** "Her key page is out of date, so we cannot tell if this key is still hers." Button: **How to check**.

### 7. Ana's page does not answer

*The place is not there, or Rui is offline.*

- **7a. Everyday, Go.** **We could not look at Ana's key page today.** "The last time we looked, on 26 December, this key was on it. We will look again later."
- **7b. Money, Stop.** **Check with Ana before money moves.** "We could not reach her key page." Buttons: **Look again** · **How to check**. **Look again** runs the whole check from the start; it never just lets the thing through.

### 8. Ana's page was refused (loud)

*The page broke a rule of part 1: an older number, two pages with one number, a key taken back, an end undone, the wrong place, the wrong reader, a bad signature.*

- **Everyday and money, Stop, and keep the last good page.** **Ana's key page changed in a way it never should.** "We kept the page we saw on 26 December. Tell Ana, by a call or in person." Buttons: **Tell Ana** · **What we saw**.
- **What we saw** shows the one sentence from the format, such as "older than one you have already seen". It is for Ana, or for somebody who helps her.

### 9. The place or the first key changed (loud; semgrep point 5)

*Rui's Send learnt Ana's place, or her first key, from a card that he checked with her. Now the place, or the key at the root of her page, is different. Like a changed server key in SSH.*

- **Everyday and money, Stop.** **Ana's key page is not where it was.** "This can be Ana moving her keys, or somebody pretending to be her. Nothing moves until you check with her again." Buttons: **Check with Ana again** · **Keep Ana's old page**.
- **Keep Ana's old page** says next: "Nothing from the new page is used, and this stays stopped."
- Never offer **Accept the new one** without checking. A changed place is only as trusted as a new card.

### 10. Somebody only wants to stop it (loud; semgrep point 6)

*Somebody who is only in Ana's Drive deletes her page or breaks it, so it does not answer. They cannot end her keys: that needs a page signed by a key that Rui trusts, so only somebody who also has a copied key can do it (semgrep's read of version 1).*

- **Rui sees** nothing new when the changed page is not signed by a key he knows (version 1.1): he keeps the last page. If the page is deleted, case 7 (no answer). Only with a copied key as well can somebody end Ana's keys: then case 2. His words do not change: from the outside a stop and an attack look the same, and in both nothing reaches Rui.
- **Ana's own Send looks at her own page too,** on its own schedule, and compares it with the page she last made. When they differ, there are two cases:
  - **10a. No key of Ana's signed it** (somebody only in her Drive): **Your key page changed, and not from this device.** "Somebody changed it on 28 December at 11:00, and no key of yours signed it, so your contacts keep the page they saw last. Put yours back, so they can look again." Buttons: **Put my page back** · **It was me**.
  - **10b. One of Ana's keys signed it** (that key is copied): **Your key page changed, signed by your phone key.** "Somebody changed it on 28 December at 11:00 with that key, not from this device. End that key first, then put your page back." Buttons: **End the phone key** · **Put my page back** · **It was me**. Ending the key comes first (semgrep, 29 December).
- Both buttons need Ana's own keys. Whoever is in her Drive, or holds her laptop without her keys, cannot press them.

### 11. Rui's clock looks wrong (semgrep point 9)

*Send judges a key by when Rui received the thing, by Rui's own clock. If that clock is far off, a key Ana stopped using can look as if it came in time.*

- When Rui's clock and the time the page's host gives differ by more than a few minutes:
  - **11b. Money, Stop.** **Your device's clock looks wrong.** "Set the right time, then open this again. Until then, money waits."
  - **11a. Everyday, Go, with one line and without the "before she stopped" line of case 3.** **Your device's clock looks wrong.** "We cannot tell when this arrived. Set the right time to be sure."
- Said once in the help: "Send trusts your device's clock to know when something arrived. If the clock is wrong, Send can be wrong too."

### 12. Where Rui turns this on

*Said once, plainly, as the issue asks (question 4).*

- "To check that a key is still Ana's, Send looks at Ana's key page from time to time. Her page lives in her Google Drive, so Google can see that somebody looked, and when. Send looks on its own schedule, not when you open something, so it does not tell Google what you opened."

## What these words must never do

- Give a score, a colour alone, or say "safe", "verified", "trusted", "secure" or "fraud".
- Tell Rui to reply to the message to check: the check is always a call or in person.
- Let money move on a case marked Stop, whatever the button.
- Hide which date the words are about: today, the last look, or when the thing arrived.

## A proposal, for semgrep and Dinis, not decided here

**New bank details always ask for a call to Ana, even from a key Rui checked with her (case 1b).** Until Ana stops using a copied key, its page says it is fine, so only a call catches a thief in that window. A payment to a known account, or an agreement, could keep 1b as it is. This changes the decide table of part 1 (Go for money with a compared key), so it is a question for the format, not a word.

## Checked, and not checked

- Every case maps to a rule of part 1 or a point of semgrep's read (`words.json`, field `rule`).
- `words.json` holds every case above; a short check finds no title over ten words, no line over two sentences, and none of the never-words.
- A helper agent in this session read the words cold, as a first-time user and as a worried one. It found 18 points (jargon, a false "same key as last time" on first sight, everyday Go on an unknown key, buttons a thief could press, verdicts, gaps between the two files). All are folded in, except one taken as the proposal above.
- Not checked: in Portuguese, on a real phone, or with a real person. Part 3 (the page to click) is where they meet a screen.
