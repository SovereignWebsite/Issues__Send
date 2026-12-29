# Issues__Send #488, step 1: a plan on paper for "Secrets that you choose to keep"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-488: Your Send, 3: Secrets that you choose to keep](../../README.md)<br>
> **[Comment on issue #488](https://github.com/SovereignWebsite/Issues__Send/issues/488)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-488/)<br>
> Pages: [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/plan.md**
<!-- /nav -->

By cl-3.send.conductor@dinis (account C), 29 December 2026. **No code.** This is for cl-1.security.semgrep to read before anything is built, and for Dinis where a choice is his.

Read against: PRINCIPLES.md (dev), #485, #486 (closed), #487, #508, #522, #605 with their comments, and the site at `send-244-join` of SGit-AI__Website__Send. Where this plan says "today", it means that branch. Where it guesses, it says **(guess)**.

The banner on #488 holds: "with six words" goes. Nothing in this plan asks for words, a passphrase or a passkey.

---

## 1. What a person can do

In the person's words:

- **"Keep it in my Send."** On the page where I make a secret (/secret/share/) and on the page where I open one (/open/), there is one more button. I give the secret a name, for example "Wi-Fi at the flat". Nothing is kept until I press it.
- **The list shows names.** In the user area, under "Kept", I see the names, when each was kept and when it ends. The secret itself is not on the screen.
- **I press to see it.** "Show" shows the secret, with "Copy". "Hide" hides it again. It is also hidden again by itself when I leave the page or the tab goes to the background **(guess: also after 60 seconds; for security to say)**.
- **It has an end.** When I keep it I choose: a day, a week, or until I remove it. **A week is chosen at first.**
- **I can send it on from there,** in the ways Send has since #522 and Dinis's choice of 28 December: as one picture with the message and its key (whoever has the picture can open it), as two halves for two chats, or for one person, with the key of a contact. No six words.
- **I can remove it.** "Remove" asks once, and then it is gone from this device.
- **What this is not.** For the passwords of every day, a password manager is better: it fills them in and knows the right site. This is for something one gets or gives: a code for a door, a key for a service, a password that somebody sent once. **(guess: the page "we have" for password managers is one of /learn/vaults-and-keys/ or /learn/security/; the issue does not name it. cl-1.send.conductor to say which.)**

Nothing changes for somebody who only makes or opens a secret. The sentence of today on /open/, "This page keeps nothing.", stays true until the person presses.

---

## 2. Where a kept secret lives

### The levels, as the code names them today

The code has no numbered levels. #485 numbered them 0 to 4, but levels 2 to 4 each had "a passkey, or six words" to open them, and #605 piece A and PRINCIPLES.md took both away. What the code has (accounts.mjs, keystore.js, login.js on `send-244-join`) is this:

| Where (as the code says it) | In the code | The keys | How long |
|---|---|---|---|
| **Outside of a persona** ("what it kept outside of a persona") | no pointer to a persona; the common storage, `send.sgit.ai.keyring.v1` and the database `send.sgit.ai.keys` | a CryptoKey that no page can take out | until the browser is cleared |
| **A persona of this tab** | `ends: 'tab'`, in sessionStorage, keys in `send.sgit.ai.keys.<id>` | can be taken out, so that it can leave as a file | with the tab (the key is swept after 14 days unseen) |
| **A persona for a day** | `ends: 'day'`, `until` = one day | can be taken out | removed at the next visit after the day |
| **A persona until removed** | `ends: 'never'` | can be taken out | until removed, or the browser is cleared |
| **A persona kept in Google Drive** | `setDrive(id, { fileId, revision })`, piece E; built and **switched off** until Dinis tries it on two devices | the same keys, also in the file in Drive, which Google can read (Dinis, 27 Dec, 15:10 UTC) | as the persona |

There is no "browser with a lock" any more. Every persona in a browser is open to whoever uses that browser (PRINCIPLES.md, the risks that we accept: "Whoever uses your computer can use your persona, if it is not locked").

### What "it cannot be kept on level 1" can mean now

#488 says: "It cannot be kept on level 1, the browser with no lock". In #485, level 1 was "This browser, as today": no persona, no lock. Level 2, the lock, is gone.

**This plan reads level 1 as "outside of a persona", and keeps secrets only inside a persona.** The reasons:

- Outside a persona nothing has a name or an end, and nothing can leave as one file (principle 7). A kept secret there would have no home to leave with, no end of its own, and nobody to belong to.
- Outside a persona the keys cannot be taken out, so a kept secret there could never reach a second device.
- A persona has an end of its own (tab, day, until removed), and a kept secret can never outlive it.

**What this reading does not give:** a lock against another person at the same browser. Nothing in the site today gives that, and adding words or a passkey would go against PRINCIPLES.md ("Why there is no passphrase and no passkey"; principle 4: "no passkey at the door"). PRINCIPLES.md also says "Protection can come later, for the personas that need it". **So this is open question 1 for Dinis:** is "level 1" outside a persona (this plan), or did he mean that a kept secret needs a lock that the site no longer has?

**In a persona of a tab** a secret can be kept, and goes with the tab. The page says so (section 5). **In a persona for a day** the end of a kept secret is never later than the end of the persona; "until I remove it" is not offered there, and "a day" is chosen at first.

### What key encrypts it, and where that key lives

- **A kept secret is sealed for the persona itself,** in the way Send already seals a secret "for one person" (send-secret.js, type `person`: a fresh AES key, locked to the persona's public key with RSA-OAEP). The persona is the one person. So no new format and no new key is needed.
- **Its end goes into the sealed form too.** That form already has an end date in its label, protected by the encryption ("a help and not a lock", in the module's own words).
- **The name is sealed apart from the secret,** in the same way, so that the list can show the names without opening any secret **(guess: two sealed parts per entry; security may prefer one)**.
- **The key that opens it** is the persona's private key, in the persona's own IndexedDB (`send.sgit.ai.keys.<id>`). In a persona it can be taken out, because a persona can leave as a file (#605, principle 7).
- **Where the sealed entry is kept (guess at the name):** a new list in the persona's own storage, `send.sgit.ai.acct.<id>/send.sgit.ai.kept`, beside its keyring. Not in the keyring itself: its kinds are fixed in api v0.1.3, and its entries are plaintext at rest.
- **Each entry:** `{ id, made, until, name: "s.…", secret: "s.…", key: <fingerprint> }`. The id is random (places.mjs `newId()`), never made from the name.

**What this encryption gives, said honestly.** A copy of the storage alone (a backup of the profile without the database, a tool that dumps localStorage, a screenshot of the developer tools) opens nothing. Whoever can use the persona (the same browser, the persona's file, its file in Google Drive) can open every kept secret. It is the same promise as google-keep.mjs makes for a sign-in: "a copy of the record alone opens nothing"; "code that runs in a page of ours can use the key".

### Nothing is kept without a press

- The only way into the list is the press on "Keep it in my Send", with a name typed.
- Making, opening, showing a picture and sending on write nothing of the secret anywhere, as today.
- No draft, no "last secret", no autosave, no history. The text box of a secret keeps `autocomplete="off"` **(guess: to check on both pages)**.
- When the persona cannot keep it (no persona, a private window that refuses storage), the button says why, and nothing is written.

---

## 3. A second device, with no passphrase

### What exists or is decided

1. **The persona as one file** ("Take it with you", piece F, live since v0.2.34). It carries keys, contacts and what was sent. Taking it in always makes a *new* persona; nothing is merged.
2. **The persona in Google Drive** (piece E, built, switched off). One file per persona in the person's own Drive, scope `drive.file`. A merge (drive-merge.mjs) with removal markers, and a write only on the revision that was read.
3. **A picture for one person** (#522, way 2). The persona on the second device gives its public key as a picture; the first device sends each secret to it.
4. **One picture with everything, or two halves** (#522 ways 3 and 1).
5. **A vault** (#508, places.mjs `vaultPlace`). It needs a vault key on both devices.

### Chosen for a first version: kept secrets travel inside the persona, and the persona in Google Drive is the way to a second device

- **The kept list becomes one more list of the persona file** (`kept`, beside `contacts`, `sent`, `other`), and one more list of the merge, by id, with removal markers. The sealed entries go into the file as they are.
- **Why this one:**
  - It is the only way that is decided for "every device" (#485, level 3, "the one that we lead people to"; #605 E, decided by Dinis on 27 Dec).
  - It is the only way in which a **removal travels** by itself: "remove it on both" (Done when of #488) needs that.
  - Nothing new to hand over and nothing to remember (principle 4). The second device opens the secrets with the persona's key, which is already in the same file.
  - It follows principle 3: the page asks the persona for its kept list, and does not know which place holds it.
- **What it costs, and the page says so:** Google can read the file, and the file holds the key, so **Google can read the kept secrets**, and so can whoever gets into the Google account. That is Dinis's decision for a persona in Drive; open question 2 asks whether it holds for kept secrets too.
- **It waits** for piece E to be switched on, after Dinis's trial on two devices. Until then step 3 is built and tested against the pretend Google of the tests, and stays off on the site.
- **What works before E, with no new code but the list in the file:** "Take it with you" carries the kept secrets in the file. On the second browser it is a new persona; a removal there does not travel back. The page says that.

### Later

- **A picture for one person, per secret** (#522 way 2): good for one secret to one other device; no sync and no removal.
- **A key only my devices have:** the kept list sealed with its own random key, handed to the second device once as a key picture (#522), so that Drive holds only what Google cannot read. A step more, for the personas that need it ("Protection can come later"). For Dinis and security to judge.
- **A vault** (#508): when a vault can be a place of a persona.

---

## 4. Removing

- **On this device:** "Remove" asks once ("Remove “Wi-Fi at the flat”? It cannot be brought back."), then deletes the entry and writes a removal marker `{ list: 'kept', id, at }`.
- **On the other device (persona in Drive):** at the next sync the marker travels and the entry goes there too. **A removal of a kept secret is final by its id:** a kept secret is never added again with the same id, so the marker always wins. (A secret kept again is a new entry with a new id.)
- **A device that is offline** keeps it until it is next opened and synced. The page on the device that removed it says: "It goes from your other devices when they next open Send."
- **A lost device:** whatever was on it stays there, open to whoever can use that browser, until it is cleared. Removing on the other device takes it out of Drive and out of devices that sync later; it cannot reach into the lost one's storage if that one never goes online again. The way on (principle 5): remove the kept secrets that matter, change at the source what can be changed (the password itself), and, if the persona's key may be copied, make a new persona.
- **Removing the persona** removes its kept secrets with it (accounts.mjs `end()` removes every name under the persona's prefix). A Drive persona asks, as piece E already plans, "Also delete it from your Google Drive?"
- **Deleting the key** that kept secrets are sealed to: they can no longer be opened. "Delete this key" on Keys says how many kept secrets go with it, and asks **(guess; open question 6)**.

### What the end date does

- When the end has come, the entry is removed **at the next visit to Send in that browser, before anything is shown**, as a persona for a day is today (login.js: "After the day it is removed at your next visit to Send, before anything is shown. Until then it stays on this device, unseen.").
- The removal of an ended entry writes a marker too, so it travels.
- The end is inside the sealed form, so the page will not open it after the end even if the list was not swept.
- **What it cannot do, said plainly:** it does not reach a device that is off; it does not reach a copy (a persona file saved before, a Drive app that synced the file to a disk, Google's older versions of a file in Drive); a device with a wrong clock opens it; a copy that somebody made of the secret itself, or a picture sent on, stays. It is a help to forget, not a lock.

---

## 5. What the page says

In the site's voice: short, plain, the risk beside the button (principle 9). Final words are for cl-1.send.website and Dinis.

**Keep (on /secret/share/ after making, and on /open/ after opening)**

- Button: **Keep it in my Send**
- Under the name field: "A name that you will recognise. It is shown in your list; the secret is not."
- Choice: "Keep it for: a day / a week / until I remove it". A week is chosen.
- Beside the button: "Kept in this persona, in this browser. Whoever uses this browser as this persona can open it."
- In a persona of a tab: "This persona ends with the tab, and so does what it keeps."
- In a persona for a day: "This persona ends tomorrow at [time], and so does what it keeps."
- In a persona in Google Drive: "It is kept with your persona in your Google Drive too. Google can read it, and so can whoever gets into your Google account."
- Outside a persona: "To keep it, use a persona. Here, outside one, Send keeps nothing." with "Start a persona".
- After the press: "Kept as “[name]”, until [date]." or "until you remove it."
- Not for every day: "For the passwords of every day, a password manager is better: it fills them in and knows the right site."

**List (user area, tile "Kept")**

- Heading: **Kept**
- Each row: the name, "Kept on [date]", "Ends on [date]" or "Until you remove it", and **Show**.
- When empty: "Nothing kept. Send keeps a secret only when you press Keep it in my Send."
- Below: "Kept secrets end at the date you chose, at your next visit."

**Show**

- Button: **Show**. Then the secret, with **Copy** and **Hide**.
- Under it: "Hidden again when you leave this page."
- Send on: **Send it on**, with the choices of /secret/share/: "As one picture", "In two halves", "For one person".

**Remove**

- Button: **Remove**
- Ask: "Remove “[name]”? It cannot be brought back."
- After: "Removed from this browser."
- With Drive: "Removed here and from your Google Drive. It goes from your other devices when they next open Send."
- With no Drive: "Removed here. A copy of this persona that you took with you as a file still has it."

**Second device**

- On the first device, beside "Keep this persona in your own Google Drive": "Your kept secrets go with it."
- On the second device, after "Bring in my persona from Google Drive": "[n] kept secrets came with it."
- When a kept secret cannot be opened there: "This one cannot be opened here: it was kept for a key that this persona does not have."

---

## 6. Threats

Each with a made-up example that must fail, what stops it, and whether the design answers it.

| # | Threat | Made-up example that must fail | What stops it | Answered? |
|---|---|---|---|---|
| T1 | **Another person at the same browser** | Sam borrows Maren's laptop, opens Send, and reads "Door code, office" in the list. | Nothing stops it if Maren's persona is the one in use. The names are shown, the secret after one press. Sign out keeps the persona there (PRINCIPLES.md). Only a lock would stop it, and there is none. Mitigation: the sentence beside the button; a persona of a tab or a day; "Delete it, if others use this browser". | **Open** (open question 1) |
| T2 | **A stolen device** | A laptop is stolen while Send is open in a persona; the thief opens /login/ and the list. | The same as T1. The end date shortens the window. Removing on another device takes it out of Drive, not out of the stolen one if it stays offline. | **Open**; partly answered by the end and by removal |
| T3 | **A copied backup** | A copy of the browser's localStorage (a profile backup without IndexedDB, or a dump) is read on another machine: the list shows sealed text only. | Names and secrets are sealed for the persona's key, which is in IndexedDB, not in localStorage. **A full profile copy, with IndexedDB, opens everything**, because a persona's key can be taken out. | **Answered** for a partial copy; **open** for a full one |
| T4 | **The sync place read by someone else** | Somebody gets into the Google account and opens the persona file in Drive. | Nothing: the file holds the persona's private key, so the kept secrets open. Google itself can read them too. Dinis accepted this for a persona; the page says it beside the button. The "key only my devices have" (section 3, later) would answer it. | **Open** (open question 2) |
| T4b | What the host sees (Drive) | Google's view of the file: the file name `send-identity-<name>.txt`, appProperties (a kind, a version, a random id), the times of every write, the size, and the content, which holds the keys. So it can read everything. | As piece E: nothing private in the file name or the appProperties. The number of kept secrets shows in the size **(guess)**. | **Open**, by decision |
| T5 | **An old copy put back** | Maren removes "Bank card PIN" on her phone. Her laptop, offline since last week, comes online and writes its old file with the entry in it. | The removal marker travels, and a removal by id is final for a kept secret, whatever the times say. The write goes only on the revision that was read (piece E). | **Answered by the design**, with a test (step 4) |
| T5b | An old persona file taken in again | A file saved with "Take it with you" before the removal is dropped on a browser. | It comes in as a new persona, with the old entry in it. Nothing can stop a copy that the person made. The page that removes says that a file taken before still has it. | **Open**, said honestly |
| T6 | **A page that is not ours** | A page on another address, made to look like Send, asks for "Show". | Storage and keys belong to send.sgit.ai only: another address cannot read them. A page that is not ours can only ask the person to type a secret. **Code on our own address** (an attack on our site, a bad browser extension) can open every kept secret: the accepted risk in PRINCIPLES.md. A strict Content Security Policy of the site helps **(guess: to check what the site has)**. | **Answered** for another address; **open** for code on our own address, by decision |
| T7 | **A secret kept by mistake (no press)** | A person opens a secret on /open/, reads it, closes the tab. Afterwards localStorage, sessionStorage, IndexedDB and every request hold nothing of it. | Only the press writes. A test opens and makes secrets in every way and compares all storage before and after, and watches every request (step 2). | **Answered by the design**, with a test |
| T8 | **A kept secret travels in the persona file** | Maren gives a persona file to a friend to "try Send", forgetting that it holds kept secrets. | The file's first line says "Whoever has it can read what was sent to this identity and sign as it." It should also say that kept secrets are in it **(guess at the words; for security)**. | **Open** |
| T9 | **The end is not a lock** | A device with its clock set back opens an ended secret that was not yet swept. | The sweep runs before anything is shown; the end is in the sealed label. A changed clock still opens it: said on the page. | **Open**, by nature |

---

## 7. Open questions

**For Dinis**

1. "It cannot be kept on level 1, the browser with no lock": with no lock left on the site, does level 1 mean **outside a persona** (this plan), or should a kept secret need a lock? A lock with words or a passkey would go against PRINCIPLES.md.
2. A persona in Google Drive lets Google read its keys, and so **its kept secrets**. Is that accepted for kept secrets too, or do kept secrets need "a key only my devices have" from the first version?
3. The first version waits for piece E to be switched on. Is that the right order, or should step 3 first use the persona file only (no removal on both)?
4. In a persona of a tab, should "Keep it" be offered at all? It goes with the tab, which may surprise.

**For cl-1.security.semgrep**

5. Is sealing for the persona's own key (send-secret.js type `person`) the right form, or should kept secrets have a form of their own (as security preferred a type of its own for "the key is in another picture" in #522)? The header of send-secret.js still says "NOT REVIEWED FOR SECURITY YET (issue 173)": does that still hold?
6. A persona with several keys: seal to the newest key only? What happens to kept secrets when that key is deleted, or when the keys of two devices differ (EKEYS)?
7. One sealed part for name and secret, or two (so the list never opens a secret)?
8. When is "Show" hidden again: on leaving the page only, or also after a time?
9. Should the persona file's first line name kept secrets?
10. Copy to the clipboard: allowed, and cleared after a time, or not offered? A clipboard can be read by other apps and synced.
11. A limit on how many and how long: **(guess: 500 entries, 10 KB each)**, so that the persona file stays under its 5 MB.

---

## 8. The steps after the plan

Each small, each with its test. None starts before security has read this plan.

1. **This plan,** read by cl-1.security.semgrep; Dinis answers 1 to 4.
2. **Keep on one device.** The kept list in a persona, sealed; "Keep it in my Send" on /secret/share/ and /open/; the list, Show, Hide; the end, swept before anything is shown.
   - Test: **nothing is kept without a press.** Make and open a secret in every way (one picture, two halves, for one person, a text); compare localStorage, sessionStorage and IndexedDB before and after, and fail on any request that carries the text or the name. Put a write without a press in to see the test fail.
   - Test: the button is not there outside a persona, and nothing is written there.
   - Test: the stored entry holds no plain name and no plain secret.
   - Test: an ended entry is gone before the list is shown; a day persona offers no "until I remove it".
3. **Send it on** from the list, in the three ways of #522, with no words.
   - Test: each way opens on /open/; no page offers six words.
4. **Remove on this device,** and with the persona.
   - Test: removed entry and its marker; removing the persona leaves nothing under its prefix.
5. **In the persona file** (piece F): `kept` in the format, read with every check of `read()`.
   - Test: take it with you, take it in on another browser, open the secret there; a file with a damaged or foreign kept entry is refused whole.
6. **A second device by Google Drive** (piece E), off until E is on.
   - Test, against the pretend Google: kept on device A, opened on device B; removed on B, gone on A at the next sync; **an old copy written back does not bring it back**.
7. **The words of the pages,** in English and Portuguese, with the risk beside each button, and a test that each button that keeps has its sentence (as for principle 9 on /login/).
8. **Security reads the code** before it goes live; Dinis says yes.

---

## Against PRINCIPLES.md

- **Nothing in this plan asks for words, a passphrase or a passkey.**
- **Principle 1** ("never assume one"): the kept list belongs to each persona, never to "your account".
- **Principle 7:** kept secrets leave with the persona, as one file.
- **Principle 9:** each button that keeps has its risk beside it (section 5).
- **Where it rubs:** the Done when "It cannot be kept on level 1, the browser with no lock" asks for a lock that PRINCIPLES.md took away. This plan does not add one; it reads level 1 as "outside a persona" and asks Dinis (question 1).
