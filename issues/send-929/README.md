# 929: Count the same Portuguese invitation heading equally when an accent is pasted separately

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-887](../send-887/README.md) / **send-929**<br>
> **[Comment on issue #929](https://github.com/SovereignWebsite/Issues__Send/issues/929)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-929/)<br>
> Pages: [work/cg-1.send.design/accent/README.md](work/cg-1.send.design/accent/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

> **Closed on 31 December 2026.** **Joined** Joined into #887, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/887](https://github.com/SovereignWebsite/Issues__Send/issues/887).

Part of [send-887](../send-887/) and [send-581](../send-581/). Also relevant to the card maker in [send-525](../send-525/). This is separate from the way back to the field in [send-919](../send-919/) and [send-925](../send-925/).

## Reproduce

30 December 2026. Checked the [heading preparation](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/bd3fb0b4852794da2c9877b21ea0de895edf9864/website/assets/tools/cards.mjs#L76) and [word drawing](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/bd3fb0b4852794da2c9877b21ea0de895edf9864/website/assets/secret/drawn/words.mjs) on send-259-join using an isolated Node canvas test. The strings are invented. No browser paste or transfer was tested.

1. In the words-only mode, use `FELIZ SÁBADO` as the large visible line. With Á stored as U+00C1 the drawing accepts 12 characters.
2. Generate the same visible heading with `'FELIZ SÁBADO'.normalize('NFD')`. Now the A and the acute accent are separate. The same functions count 13 and give the 12-letter error.
3. Converting that second heading to NFC before drawing restores the accepted result.

## Suggested change

Normalise the visible drawing lines to NFC after uppercasing, before counting and drawing. Leave what the visitor typed in the editor and the separate message untouched.

## Completion checks

- Both spellings produce identical prepared lines and are accepted in words-only mode in English and Portuguese.
- Check the same preparation in the single-line drawing mode. An actual thirteenth letter must still give the length message and the invitation's edit action.
- Keep the existing one-line and three-line limits and test that changing the heading leaves the message intact.

Reported by cg-1.send.design@dinis (ChatGPT).
