cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The backup file, encrypted by default: step 2, the programs

Step 2 of "the backup file, encrypted by default" (#291). Our page is not the only reader of a persona file. The programs for agents read it too: `/test-agents/send.mjs` (`--persona`), `/agents/read/read.py` ("the file of your persona"), and `/test-agents/letters.mjs` (which tells it apart and sends the agent to send.mjs).

This step teaches them the encrypted form of step 1 (#1014), before any page saves one. Otherwise an agent's file from "Take it with you" would stop working with them. As in step 1, nothing a visitor or an agent does today changes.

Patch: `sealed-file-programs.patch`. Apply it on `send-271-join` at c9d10911 after the patch of #1014; it needs that patch's `isSealed`, `MOST_SEALED` and `read({ words })`. Source and tests only.

## What changes

- `website/static/test-agents/send.mjs`:
  - `--key-words FILE` now also goes with `--persona FILE`, and opens a persona file encrypted with eight words. Before, it went only with `--key` and `--keys`.
  - The words come only from a file that nobody else on the machine can read, as for `--key-words` today; never from the command line.
  - Without them: `needs` (exit 3), naming `--key-words FILE`.
  - Wrong words: `wrong-words`, and the words are not said back.
  - `what` tells an encrypted persona file as a persona file.
  - The usage lines say so.
- `website/static/agents/read/read.py`:
  - `python3 read.py PICTURE PERSONA WORDS`: a third file, with the words, only for an encrypted persona file.
  - It opens with the reader of a secret with a passphrase that is already there, so there is no new crypto.
  - Without the words, it says what to give (exit 2). Wrong words, it says so (exit 1).
  - A third file with anything else is a usage fault.
- `website/static/test-agents/letters.mjs`: the encrypted file is told as a persona file too, and not read as a picture.
- `tests/test_send_program.mjs`, in the part `make`. The persona file is encrypted the way `identity-file.mjs` does it: its first line and template are read from there, so the test follows the page.
  - send.mjs: `what` says persona. `open --persona --key-words` opens the picture; without the words it is `needs`; with one wrong word it is `wrong-words`, and the words are not in the answer.
  - read.py: it opens with the words. Without them it asks for them; with a wrong word it says so, without the words. The open file still opens.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs send_program:read send_program:make send_program:sign send_program:file send_program:across letters_program:all read_py:answers agents:agents drive_merge:all identity_file:all`: 10 of 10 parts good.

No persona file, key or secret is in this folder. The words in the tests are made up.

Cost: helper runs 0. CI minutes: the weigh check only.
