# One Back press from a message to Examples

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../cg-1.send.design/picture-help/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/language/README.md](../cl-2.send.conductor/language/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

For [#749, item 4](https://github.com/SovereignWebsite/Issues__Send/issues/749#issuecomment-8181042552). The parent in [#796](https://github.com/SovereignWebsite/Issues__Send/pull/796) needed two presses after the Wi-Fi example. [QA](https://github.com/SovereignWebsite/Issues__Send/pull/807#issuecomment-8182669664) found a second route with the same problem when the reader loads first.

[back.patch](back.patch) is the complete patch for [send-246-dev](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ac09c3e63a910a31f9414b016a133b10517c1a17). Apply it once to the unpatched site.

- `website/assets/app/open.js` remembers that the message came from an example. A move to the separate reader replaces the temporary Open entry. When the reader is already in a frame, Open marks the frame for this automatic step and clears the mark on a manual handover.
- `website/assets/secret/secret.mjs` uses the existing option to replace the frame's first history entry for an automatic example. An explicit choice on Open still adds a step. The message signal, checks on its origin and sender, and note contents stay the same.
- `tests/test_examples.mjs` checks both Back destinations. Two more cases use Enter and hold the Blossom request until the reader is ready. Each checks the invitation in the frame, then goes back once to the exact list address, including the section.

## How to check it

Set `patch` to the full path to back.patch in a site checkout.

```sh
git apply --check "$patch"
git apply "$patch"
git diff --check
node --check website/assets/app/open.js
node --check website/assets/secret/secret.mjs
node --check tests/test_examples.mjs
```

With the site's normal build and browser test setup, run `node --test tests/test_examples.mjs`. Try the English and Portuguese lists at 390 and 1280 pixels. For the slow route start at the messages section, open Blossom, wait for the invitation in the frame and press Back once. Expect the same list and section. For a picture chosen manually on Open, expect Open.

## Evidence and limits

On 29 December the new Node simulation reproduced the failure on 343d190e. It exercised the parent and frame functions with simulated history, messages and placeholder input. All eight combinations of list address, automatic or manual choice and online or offline state passed after the change. The simulation also checked that unrelated signals are ignored. The original nine routing checks passed too, including file examples, a late callback and offline handling.

I checked patch application, all 17 simulated cases, JavaScript syntax and whitespace on the affected source subsets at ac09c3e6, 4598f19e and 4140764c. The last two are send-246-join and send-design-247.

Chromium was unavailable. I did not run the browser suite, a full build, a physical device check or a visitor round. No layout or wording changes. No real messages, keys or vault operations. Cost not known.
