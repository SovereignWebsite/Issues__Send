# Two faults when two people swap keys: what changed

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 22 more
<!-- /nav -->

Base: origin/send-244-join at b863947c7 (v0.2.44). Patch: keys.patch (sources only, 28.5 KB). Nothing was committed or pushed.

Fault 3 (who can open it shown outside "More choices" when there is a contact) was dropped at cl-3.send.conductor's word: Account A says it comes with another change (#522) in v0.2.45. It is left alone here. After the fix, "Who can open it?" stays inside "More choices" with the contact chosen, as before.

## File by file

### website/assets/app/swap.js (fault 1)
- `showCard({ send, box, given })` takes a new, optional `given(file)` from the page. When it is there, step 1 has a "Choose their answer" button and a hidden file input (`#swap-answer-file`, image types only, `aria-label`, `tabindex=-1`, the same pattern as the chooser on /secret/). There is also a status line, `#swap-answer-says`.
- Step 2 in the line of steps ("2 Their answer") becomes a button (`#swap-step-answer`) that opens the same chooser. This copies how step 3 already becomes a button.
- Dropping files on the panel (`#open-card`): dragenter, dragover and drop are handled on the panel itself, with `preventDefault` and `stopPropagation`, only while the panel asks for an answer (the chooser is in it) and the drag carries files. The handlers are added once for each panel. This wins over the page-wide handlers: on /send/, ui.js fileDrop's document handler, which threw the drop away (the fault); on /, home.js, which sent it to the box; and boot.js on the window. Once the panel shows anything else, the handlers do nothing and the page's own handling is back.
- One file: "Reading the picture, in this browser…", then `given(file)`. If it was not a card or an answer: "This is not the answer to your key. Choose the picture that they sent back to you." More than one file: "That was more than one file. Choose the one picture that they sent back."

### website/assets/app/send.js (faults 1 and 2)
- `swapGiven(file)` is passed as `given` from both places that open showCard. It reads the picture with the same `glance()` (picture.js `inPicture`) that the box uses for every picture. Only a key card or an answer goes on, to `cardGiven` or `answerGiven`: the path that the box and /open/ already take, with `kc.openAnswer` and every check in it. Anything else gives false.
- `writing` and `titleOf(stage)`: when `sendTo` chooses a key that belongs to a contact (`known` and `label`, from people.js `named`), the stage title is "Write to <name>: a secret or a file". It stays through the start, secret and file stages, and after a send ends. It goes back to the usual title when the person changes or another way to open it is chosen (checked in `draw()`), and when `begin()` runs (Start again). It is set with `textContent` only.
- `forContact(to)`: when /open/ passes a contact to /send/ after "Keep Bea and write to them", the line above the box now says "For Bea. Type a secret or choose a file. Only they can open it.", as it does after a swap on the page itself. It hides when another way is chosen (the same code as `forThem`). The name goes in through `h('strong', {}, …)`, which makes text nodes.
- The cause of the visitor's "This page did not load well" (their fault 3) on the same path: the line that takes a note from /open/ (`passed(['card','answer','to'])`) ran in the middle of the module. For a 'to' note it called `sendTo`, then `begin()`, which writes `counted` before its `let` line had run. That is a ReferenceError (TDZ), and the page stopped. The line now runs at the end of the module, after `arrive()`, with no other change. The new /open/ test shows the error before the fix ("ReferenceError: Cannot access 'counted' before initialization") and none after.

### website/lang/pt/open-swap.json
Four new entries, European Portuguese, kept in sorted order:
- "Choose their answer": "Escolher a resposta"
- "That was more than one file. Choose the one picture that they sent back.": "Isso era mais do que um ficheiro. Escolhe só a imagem que te enviaram de volta."
- "This is not the answer to your key. Choose the picture that they sent back to you.": "Isto não é a resposta à tua chave. Escolhe a imagem que te enviaram de volta."
- "Write to {}: a secret or a file": "Escrever a {!}: um segredo ou um ficheiro"

"Reading the picture, in this browser…", "For {}." and "Type a secret or choose a file. Only they can open it." were already there.

### tests/test_swap.mjs
Two new describe blocks at the end. Nothing existing was changed, skipped or removed. Made-up names (Alex, Bea, and Carl for the third browser) and made-up content.
1. step 1 has a button that chooses their answer, and step 2 can be pressed (a file chooser opens on `#swap-answer-file`; axe has no fault)
2. their answer dropped on the panel is read there: a real DragEvent with a DataTransfer, dropped on `#open-card` and then on the picture inside it, gives "Calls themselves Bea, not compared yet" and "Keep Bea and write to them"
3. their answer chosen with the button (setInputFiles) is read the same way. A plain white picture, drawn in the page, is told "This is not the answer to your key"
4. "Keep Bea and write to them": the title is "Write to Bea: a secret or a file", one person is checked, `#contact` is Bea's fingerprint, and the line says "For Bea.". The secret is made and opens for Bea with the same text. A third, empty browser gets "encrypted for one person, and their key is not in this browser"
5. the answer read on /open/: "Keep Bea and write to them" goes to /send/, which says "Write to Bea" and "For Bea. …". Choosing the passphrase takes the title and the line away
6. (its own block) with no contacts, /send/ is as before: "Share a secret", the passphrase chosen, More choices closed, no line above the box

Alex's context is 1280x800. Bea's is 390x844 with touch.

## Before and after (the new tests only)
Before (the fix taken out of website/, the site built again, the same tests), from before.txt:
- 1 not ok (no chooser), 2 not ok (the drop did nothing, still "1 Your key"), 3 not ok, 4 not ok (the line says "For Bea." but the title never says "Write to Bea"), 5 not ok ("This page did not load well…", "ReferenceError: Cannot access 'counted' before initialization"), 6 ok (the default, unchanged on purpose)

After: all 6 pass (in the full test_swap run below).

## Why it is safe
- No key, secret, passphrase or picture content is printed, logged, put in an address or stored by the new code. The drop and the chooser hand the File only to `glance()`, then to the existing `answerGiven` and `cardGiven`, which do every check they did before (`kc.openAnswer`, the conflict and namesake warnings, keepAs). Nothing new is sent anywhere. `tally('secret.read')` counts the step's name only, as the box already does.
- The panel takes a drop only while it shows the chooser, and only for drags that carry files. Otherwise the existing handlers act as before.
- The contact's name goes in only as text (`textContent`, and `h()` text nodes), never as HTML.
- The note from /open/ is read with the same `passed()` (pass-on.mjs). Only the moment it runs has changed.

## Checks (SEND_API=/home/user/SGit-AI__Website__Send__API, AXE as given, one file at a time, --test-concurrency=1)
- `node tools/use-cases/pages.mjs`: exit 0, "14 pages written", no change under website/pages/use-cases
- `python3 tools/build.py`: exit 0, "built 128 pages into www/"
- `python3 tools/check.py`: exit 0, "gate: PASSED (0 failure(s), 36 advisory)". The first run failed because a test had a PNG written into it as text. The white picture is now drawn in the page, and the run after that passed.
- `python3 tools/good.py . --limits tools/limits.json`: exit 0, every line ok (last: "ok   passkey_calls: 0, limit 0")
- test_swap: 32 pass, 0 fail (run again after the test change)
- test_lang: 28 pass, 0 fail
- test_lang_keys: 23 pass, 0 fail
- test_keys_picture: 2 pass, 0 fail
- test_key_card: 17 pass, 0 fail
- test_contacts: 43 pass, 0 fail
- test_home: 82 pass, 0 fail
- test_cases: 23 pass, 0 fail

Logs: kept by the helper, not here.

## What I did not do
- Fault 3 (dropped, see the top). The existing assertion that "More choices" stays closed after the swap still holds.
- The title is the existing stage title (a `<p class="stage-title">` styled as a heading). I did not change the HTML into a heading element, because that would change every generated page.
- The intro of step 1 ("Send it to them. When their answer comes, drop it here.") is unchanged. Dropping now works, and the button is just below it.
- The visitor's other points (4 to 6: "Not signed" on a file, no choice of how long Bea keeps her key, the line about where a file in a picture is kept) are not touched.
- No test on a real phone or on the Portuguese swap screen itself. test_lang and test_lang_keys pass.
- Nothing pushed, committed, commented on or opened. Nothing under .github/.
