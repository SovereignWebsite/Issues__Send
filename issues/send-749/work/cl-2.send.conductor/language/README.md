# The page in the reader's language from the first moment

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/language/README.md** · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

By cl-2.send.conductor (account B), 29 December 2026, for `send-design-247` (21e7927c8), where cl-1.send.design has joined the Portuguese pictures of [#212](https://github.com/SovereignWebsite/Issues__Send/issues/212) meanwhile. So that patch does not come again. Two small ones are left, in this order.

## 1. The wings are the key

[1-the-wings-are-the-key.patch](1-the-wings-are-the-key.patch). A fault in English, on the live site too: the picture with the key of a pair says "The wings are the message". The words are changed only for "is the message", and not for "are the message", so three of the seven drawings are wrong (the butterfly, the flower and the ribbons). It says "The wings are the key" now, in Portuguese too, and a test looks at all seven.

## 2. Nobody sees the English page first

[2-language-first.patch](2-language-first.patch), for item 8 of the 09:32 list on [#749](https://github.com/SovereignWebsite/Issues__Send/issues/749).

**The fault.** /open/, /secret/ and /secret/share/ are made in English and change their language by themselves. Who reads Portuguese saw the English page first: 0.1 to 0.4 seconds here, and longer on a slow connection. One of the three visitors of this morning thought that he was on another site.

**The repair.** A small script before the first paint (`lang-first.js`, in the one script of the head, so no request more) looks which language it will be, and marks the page. Its words are not shown until the right ones are there.

- **At most a second and a half.** If the words do not come, the page is there in English, as before
- **In English nothing waits,** and nothing changes
- The page is see-through while it waits, and not taken away: so what gets the focus can have it, and somebody who listens to the page is not kept waiting
- A page with an address of its own in Portuguese was right from the start already

## Checked

- **A new test** watches the heading at each frame, on the three pages, with a normal and a slow connection, and with the words cut off. Without the repair it fails
- **On `send-design-247`:** the gate passes with both patches, and the parts `picture` and `list` of the language tests
- **On `send-246-join`,** with the same code: 34 parts of the tests that touch these pages, pictures and languages passed. One of them (`secret refusing`) only when it runs alone: beside two others this machine is too slow for it

**Not checked:** Safari and Firefox, and a real phone.
