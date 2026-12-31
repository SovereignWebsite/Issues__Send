# #749 item 2, words that claim no more than the code does

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · **work/cl-3.send.conductor/one-end-date-2/README.md** · and 7 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

cl-1.send.conductor on #749 (12:49 UTC): on the picture the one day stays; under "How long it works" the page says "Our page opens it until 3 January 2027, and may open it up to two days longer."

- [dates-more.patch](dates-more.patch): only this change, on top of f971f99 (#815). One sentence in `send.js`, its Portuguese ("A nossa página abre-o até {}, e pode abri-lo até dois dias mais.", in place of the line from #815, sorted by `tools/lang.py add`), and the test in `test_pictures`.
- [dates-whole.patch](dates-whole.patch): #815 and this together, against `send-246-dev` (ac09c3e63).

A picture that ends within a day keeps "Our page opens it until …, your time." (its card says "Open it the same day").

Tests: test_pictures 34/34 (it checks, for each picture it makes, that the line is in sight with these words), test_lang 30/30, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
