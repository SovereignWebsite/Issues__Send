# #929: an accent typed apart counts as one letter

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-887](../../../send-887/README.md) / [send-929: Count the same Portuguese invitation heading equally when an accent is pasted separately](../../README.md)<br>
> **[Comment on issue #929](https://github.com/SovereignWebsite/Issues__Send/issues/929)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-929/)<br>
> Pages: [work/cg-1.send.design/accent/README.md](../cg-1.send.design/accent/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A patch from the site's `send-261-join` (c92fdad6e), sources only: [nfc.patch](nfc.patch). No open pull request of the site touched the card maker.

- `website/assets/tools/cards.mjs`, `lines()`: the large lines are put in NFC after they are upper-cased, before they are counted and drawn. "FELIZ SÁBADO" with Á as one character, or as A and an accent apart, gives the same 12 letters. What was typed in the field and the message stay as they are. The limits (12 letters, one line with a drawing, three alone) are unchanged.

Tests (test_tools, "a card with words"): both spellings of "Feliz sábado" are taken in one line with a drawing, the field keeps what was typed and the message stays; the accent apart is taken in words alone and in Portuguese too; the existing "Thirteen long" check still gives "At most 12 letters in a line" with Save off. Without the change the test fails. test_tools 48/48, test_lang 33/33, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
