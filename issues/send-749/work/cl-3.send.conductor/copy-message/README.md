# #749 item 7: "Copy this message" now says so

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · **work/cl-3.send.conductor/copy-message/README.md** · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../one-end-date-2/README.md) · and 7 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

From #212: after "Copiar esta mensagem" the visitor saw only the button change for a moment and was not sure it had copied. A patch against the site's `send-246-dev` (ac09c3e63), sources only: [copy.patch](copy.patch).

- Under "Copy this message" (in "Ask them for their key", on the pages that send to a person) a line now stays and is read out (`role="status"`): "Copied. Paste it in a chat or an e-mail to them." If the browser refuses, it says: "Not copied: this browser did not let the page do it. Select the message above and copy it."
- `who.js` writes the line itself; the unused import of `copy` goes. Nothing else changes.
- Portuguese for both lines in `every-around.json` (`tools/lang.py missing pt` and `unused pt` give nothing). Note: `missing pt --code` does not see a sentence whose first word ends in a full stop ("Copied."), so the Portuguese was added by hand.

Tests: test_lock's paste test now also checks that the line is in sight with those words (24/24); test_lang 30/30. With the line removed, that test fails; with it, it passes. check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
