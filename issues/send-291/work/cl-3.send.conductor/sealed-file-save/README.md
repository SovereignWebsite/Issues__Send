cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The backup file, encrypted by default: step 3, the page saves it

Step 3 of "the backup file, encrypted by default" (#291).
- Step 1 (#1014) taught the page's reader the encrypted form.
- Step 2 (#1016) taught the agents' programs.
- This step makes the page save the file encrypted, by default. In the same patch, the words that said the file was open are changed, so that no version says the wrong thing.

Patch: `sealed-file-save.patch`. Apply it on `send-271-join` at c9d10911 after the patches of #1008, #1014 and #1016, in that order. Source and tests only; `www/` is left to the build.

## What changes for a person

- "Take it with you" (user area and before deleting a persona) and "Save it as a file" (after a first key on Keys) no longer save at once. They open one step:
  - the page makes eight words (`send.friendly.randomWords(8)`, as the backup of a key) and shows them once, with: "The file is encrypted with these eight words. Write them down now, or put them in a password manager: they are shown only once. Whoever loses the words loses this backup. Nobody can bring them back, not us either."
  - a box "I wrote the eight words down"; "Save the encrypted file" stays off until it is ticked.
  - the file is sealed with the words, read back with them by the page's own reader, and only then saved. Afterwards the step and the words leave the page.
  - a file without words remains, only as a named choice behind "Save it without words instead", with its warning: "A file without words is not encrypted. Whoever has it is you: …". It saves the file as before.
- Each file gets new words. The words are never stored, never sent, never in the address or the file.
- The words that said the file is open now say it is encrypted with words that the page shows once. "Eight words" appears only inside the step, after the press: a test of PRINCIPLES.md 7 and 9 checks that starting a persona and Keys show no words, and it stays as it is.
  Where it changed:
  - beside "Take it with you" in the user area;
  - before deleting a persona;
  - after a first key;
  - beside the warning on Keys (#1008): "To keep this key when the browser is cleared, save this persona as a file: Take it with you →. That file holds your private keys, encrypted with words that the page shows you once. Whoever loses the words loses this backup."
  The last is a change to security's words, which were true until this step. Please check it.
- The steps for agents (`parts/agent-steps.md`) name the new presses: `#file-words-shown`, `#wrote`, `#save-sealed`.
- Portuguese for all of it.

## Code

- `website/assets/app/persona-save.mjs`: `offer(place, done)` draws the step. `saveFile(place, { words })` seals when given words, saves the open file only for `words: null`, and refuses when neither is said.
- `website/assets/app/login.js`, `website/assets/app/mykey.js`: both presses call `offer()`; the words beside them.
- `website/lang/pt/`: the Portuguese (`identity-risks`, `login-first`, `use-agents`); the five lines that said the file is open are taken out (`login-area`, `login-end`, `identity-risks`).

## Tests

- `tests/browser.mjs`: `personaFile(page, press, { open })` presses, checks that nothing is saved before Save, and saves encrypted (with the words) or by the named choice.
- New, in `test_identity_file.mjs`, English and Portuguese at 390 px:
  - eight words, shown once, the focus on the box;
  - no Save before the tick; the file without words hidden behind its choice;
  - all of it in Portuguese; Save fits on the phone;
  - the file's first line says it is encrypted; the words leave the page;
  - no word in the file, the storage, the address or any request;
  - another browser brings it in with the words; the next file has new words;
  - the named choice saves the file as before, with its warning.
- Changed: every test that saved a persona file with one press.
  - Where a test moves the file to another browser or to a program (`test_sent`, `test_problems`, `test_lang`, `test_send_program`), it now goes encrypted, with its words.
  - Where a test reads the JSON inside (`test_identity_file`, `test_login`, `test_credit`, `test_sealed_page`), it saves by the named choice, so that every check it had stays.
  - `test_cases` has the three new names in the list of names we promise.
  - No check was removed.

## Not in this step

- The Google Drive copy keeps the open form, with its own warning; whether to encrypt it too is a separate question, put to security.
- A passkey or a recovery code as a second way: later, as security said.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- On this patch with the three before it: `lang:list lang:way identity_file:all login:all send_program:make send_program:across lang_keys`: 6 of 7 parts good. In `login:all` (21 of 22), only test 5 fails, as on `send-271-join` without any of these patches (see #1008).
- In the working tree with the same source, also good: `credit`, `sealed_page:all`, `first_persona:all`, `badges`, `cases`, `problems`, `sent`, `lang:looks`, `lang:picture` and the other `send_program` parts.

No persona file, key or secret is in this folder. The words in the tests are made up or made by the page in the test.

Cost: helper runs 0. CI minutes: the weigh check only.
