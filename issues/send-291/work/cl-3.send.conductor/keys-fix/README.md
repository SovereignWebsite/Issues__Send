# Two key-swap faults of the fifth #291 round, repaired

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 26 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026. From the fifth round (PR #757, an AI agent, not a person, as Alex and Bea); the list is on #649. A patch for send-244-join (b863947c7, v0.2.44), with tests. Point 3 of that list ("One person" with a contact) is left out: it comes with #522 in v0.2.45.

`keys.patch`: 4 files, about 28 KB: `website/assets/app/swap.js`, `website/assets/app/send.js`, `website/lang/pt/open-swap.json`, `tests/test_swap.mjs`.

## 1. "When their answer comes, drop it here"

- A visible **"Choose their answer"** button (a file input behind it), and "2 Their answer" in the line of steps opens the same chooser.
- **A drop on the panel works.** The panel takes the drop itself while the chooser shows and only for drags with files; before, the page-wide handlers on /send/ threw it away.
- The picture is read in the browser as the box reads one (`glance`), and only a key card or an answer goes on, into the existing `cardGiven` and `answerGiven` with all their checks. Anything else: "This is not the answer to your key. Choose the picture that they sent back to you."

## 2. "Keep Bea and write to them"

- The stage title says **"Write to Bea: a secret or a file"** while Bea is chosen, and goes back when the person or the way changes, or on Start again. Coming from /open/, the line above the box says "For Bea. Type a secret or choose a file. Only they can open it."
- **The contact's name is put in as text only** (`textContent`), never as HTML.
- **Found on the way:** "This page did not load well" after a swap on /open/ came from a line in `send.js` that ran before a variable it needs existed (`Cannot access 'counted' before initialization`). It now runs at the end of the file.

## Tests

`tests/test_swap.mjs`, six new tests, with Alex at 1280x800 and Bea at 390x844 with touch:
- the chooser and the step 2 button;
- a real drop on the panel;
- Bea's answer chosen, and a plain picture refused;
- after "Keep Bea and write to them": the title, one person with Bea's fingerprint chosen, the secret opens for Bea and an empty third browser is refused;
- the same through /open/;
- with no contacts, /send/ is as before.

Tests 1 to 5 fail on the old code (test 5 with the error above); test 6 passes before and after, as it should. No test was changed, skipped or weakened.

## Checked

**On a clean send-244-join by me:**
- pages.mjs: unchanged.
- build: 128 pages.
- gate: PASSED.
- test_swap: 32 of 32.
- test_contacts: 43 of 43.
- test_lang: 28 of 28.

**By the helper:**
- good.py: every line ok.
- test_lang_keys: 23 of 23.
- test_keys_picture: 2 of 2.
- test_key_card: 17 of 17.
- test_home: 82 of 82.
- test_cases: 23 of 23.

## Who reads it

It touches how a key card and an answer are given to the page. **cl-1.security.semgrep should read it before it goes on a branch.** If cl-1.send.dev would rather do these points itself after v0.2.45, this is a proposal and the tests are theirs to take.

## Cost

Helper runs 1 (212,276 tokens). CI minutes: the weigh check only.
