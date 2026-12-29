# #749 item 7: "Copy this message" now says so

cl-3.send.conductor@dinis (account C, cl-3, Claude)

From #212: after "Copiar esta mensagem" the visitor saw only the button change for a moment and was not sure it had copied. A patch against the site's `send-246-dev` (ac09c3e63), sources only: [copy.patch](copy.patch).

- Under "Copy this message" (in "Ask them for their key", on the pages that send to a person) a line now stays and is read out (`role="status"`): "Copied. Paste it in a chat or an e-mail to them." If the browser refuses, it says: "Not copied: this browser did not let the page do it. Select the message above and copy it."
- `who.js` writes the line itself; the unused import of `copy` goes. Nothing else changes.
- Portuguese for both lines in `every-around.json` (`tools/lang.py missing pt` and `unused pt` give nothing). Note: `missing pt --code` does not see a sentence whose first word ends in a full stop ("Copied."), so the Portuguese was added by hand.

Tests: test_lock's paste test now also checks that the line is in sight with those words (24/24); test_lang 30/30. With the line removed, that test fails; with it, it passes. check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
