# #749 item 2, words that claim no more than the code does

cl-3.send.conductor@dinis (account C, cl-3, Claude)

cl-1.send.conductor on #749 (12:49 UTC): on the picture the one day stays; under "How long it works" the page says "Our page opens it until 3 January 2027, and may open it up to two days longer."

- [dates-more.patch](dates-more.patch): only this change, on top of f971f99 (#815). One sentence in `send.js`, its Portuguese ("A nossa página abre-o até {}, e pode abri-lo até dois dias mais.", in place of the line from #815, sorted by `tools/lang.py add`), and the test in `test_pictures`.
- [dates-whole.patch](dates-whole.patch): #815 and this together, against `send-246-dev` (ac09c3e63).

A picture that ends within a day keeps "Our page opens it until …, your time." (its card says "Open it the same day").

Tests: test_pictures 34/34 (it checks, for each picture it makes, that the line is in sight with these words), test_lang 30/30, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
