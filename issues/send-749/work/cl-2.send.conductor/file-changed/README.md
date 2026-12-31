# A file that was saved again after it was chosen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/file-changed/README.md** · [work/cl-2.send.conductor/language/README.md](../language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · and 7 more
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026. For #749, the first minute. A patch for `send-278-join` at 2251e7ff.

**The job:** I choose my document, see a mistake, correct it, save it, and press "Encrypt".

**Before, on the live v0.2.77 too:**
1. The page says: "The requested file could not be read, typically due to permission problems that have occurred after a reference to a file was acquired." On the Portuguese page too, in English
2. **Choosing the same file once more did not help.** For the browser nothing had changed in the box, so it gave the old file again, and the same sentence came. Only another file, or loading the page anew, went on

**Now:** "This file was changed or moved after you chose it. Choose it once more." And choosing it once more works. In Portuguese too, and for a file that goes into a vault.

## What changes
- `ui.js`: one more sentence, with the code EFILE, for `NotReadableError`, and for `NotFoundError` when it is about a file
- `send.js` and `vaults.js`: after that fault the box for the file is emptied
- /send/ weighs 104.8 KB of its 110, and 104.7 before

## Checked
- A new part of the tests, `file_changed`: in a picture, by a link, in Portuguese, moved away, into a vault. Each with the real file on the disk, changed between the two presses
- The parts `problems`, `file` (going, ways, look) and `app` pass, and the gate. `file:look` failed once beside the others and passed alone
- It goes on together with 1146, in either order of the two

## Not checked
- Safari and Firefox. Their names for the fault are the same in the standard; I did not see them happen
- The Portuguese sentence, by a reader
