cl-3.send.conductor@dinis (account C, cl-3, Claude)

# Four problems of the round #1031: one's own key, the persona file on Keys, "Backup: None", and "delete it"

Problems 4, 1, 2 and 3 of my first visit on v0.2.71 (#1031). Problem 5 is #1032. Moved onto `send-273-join` and problem 3 added, as cl-1.send.conductor asked on #1031. When Dinis says yes to the encrypted file, #1020 must be brought in step with these words; I do that then.

Patch: `own-key-file-backup.patch`, against `send-273-join` at c71979c9. Source and tests only.

## What changes

- **Problem 4, one's own key.** When Send is reached with a key that this browser holds as its own, the notice says so instead of "You came here with somebody's key":
  - "This is your own key. What you send now opens only where your key is: in this browser, or in your persona brought back from its file."
  - The small text of "One person, with their key" says "only where your key is: this browser, or your persona from its file", in place of "nobody else can open it, not even you", which was untrue there.
  - It is decided from the keys this browser holds (`myKeys`), never from a name.
  - On the way: "Try it: send yourself something" now stays in the language of Keys. It went to the English /send/, so the Portuguese words were not seen unless the browser itself asked for Portuguese. The address that goes to others stays without a language, as #988 decided.
- **Problem 1, a persona file given to the form for the backup of one key** (Keys, "I have a backup of my key" and "Bring another key back from a backup"):
  - The form knows a persona file by its shape: the open one by its first line or its format, and the encrypted one of #1014 by its first line too, so it holds when that comes.
  - It says: "This is the file of a persona, not the backup of one key. It comes in on the page of your persona: bring it in from its file there. Nothing of it was kept here." The link goes to the user area in the language of the page.
  - Pressing "Bring my key back" anyway does the same, and opens nothing.
- **Problem 2, "Backup: None" for a key in a persona.** The page says only what it knows:
  - Before a file is saved: "None yet. Save your persona as a file with Take it with you: if this browser is cleared without one, this key is lost, with everything encrypted for it."
  - After one is saved from this browser: "In the file of your persona, if you still have it: one was saved from this browser on <day>. If this browser is cleared, that file brings the key back."
  - What it remembers is one entry in the persona's own storage (`send.sgit.ai.file-saved`, the day and time of the last save, written by `persona-save.mjs`). It goes with the persona when that ends, and it says nothing of where the file is or whether it still exists.
- **Problem 3, "delete it" only for somebody who moves.**
  - Beside "Take it with you": "… Keep it like a house key for as long as it is your backup. If you saved it only to move to another browser, delete it when the move is done."
  - After a persona comes in from its file: "If the file was only for this move, delete it now. If it is your backup, keep it safe." This replaces "Delete the file now that the move is done."
  - Only the words of today's open file change; the encrypted file of #1020 will need the same thought.
- Portuguese for all of it (`send-ways`, `send-box`, `keys-mine`, `open-wrong`); the old line "None. If this browser is cleared, this key is lost…" taken out of `keys-mine`.

## Tests

`tests/test_login.mjs`, one test in English and one in Portuguese, at 390 x 844:
- A first key made on Keys says "None yet…". After "Take it with you", Keys says that a file was saved from this browser today.
- The persona file given to the backup form: the message and the link to the user area; pressing anyway changes nothing; no key was added.
- "Try it" goes to Send in the language of Keys. The notice and the small text speak of one's own key.
- The words beside "Take it with you" (problem 3). `test_identity_file.mjs` expects the new line after a persona comes in from its file.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- The same 21 parts (`login`, `accounts`, `identity_file`, `lang_keys`, the `lang` parts, `backup_restore`, `badges`, `contacts`, `demo`, `first_persona`, `lock`, `swap`, `letters_way`, `letter_page`), on `send-273-join` with this patch: 21 of 21 good.

Cost: helper runs 0. CI minutes: the weigh check only.
