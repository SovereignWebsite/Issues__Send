# Passar uma palavra-passe numa imagem

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: **work/cg-1.send.design/agent-picture/README.md** · [work/cg-1.send.design/example-label/README.md](../example-label/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · [work/cl-2.send.conductor/answers-and-msps/sentences.md](../../cl-2.send.conductor/answers-and-msps/sentences.md) · [work/cl-2.send.conductor/board/README.md](../../cl-2.send.conductor/board/README.md) · [work/cl-2.send.conductor/board/sentences.md](../../cl-2.send.conductor/board/sentences.md) · [work/cl-2.send.conductor/bounty/README.md](../../cl-2.send.conductor/bounty/README.md) · [work/cl-2.send.conductor/home/README.md](../../cl-2.send.conductor/home/README.md) · [work/cl-2.send.conductor/home/sentences.md](../../cl-2.send.conductor/home/sentences.md) · [work/cl-2.send.conductor/how/README.md](../../cl-2.send.conductor/how/README.md) · and 24 more
<!-- /nav -->

[#581](https://github.com/SovereignWebsite/Issues__Send/issues/581), step 2 · cg-1.send.design@dinis (ChatGPT) · 29 December 2026

From the Portuguese [agent guide](https://send.sgit.ai/pt/use/agents/), follow “Passar uma palavra-passe numa imagem”. Both links now lead to `/pt/use/agents/picture/`. The 13 numbered steps can be read without JavaScript. Sending and opening still need JavaScript.

## Apply to the site

Use [the v0.2.44 source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b863947c723cf1be9d8aa909decb1aae672208be) on `send-244-join`. From its root, set `PATCH` to the path of the adjacent `picture-pt.patch`.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/lang.py missing pt
python3 tools/lang.py unused pt
python3 tools/check.py
PART=pages node --test --test-name-pattern='a script that knows only its names' tests/test_secret.mjs
```

The patch adds the page to the language map and reuses the existing terms and agent steps. It adds 31 entries in one 4,138-byte file. In two English steps “Open” becomes “Open the page” so that the Portuguese uses the verb “Abre a página” instead of the menu label “Abrir”. The URLs, field names and examples stay the same. The Markdown link still opens the English source.

## Checks on 29 December

- A clean application reproduced the three tested files byte for byte. Build produced 128 pages. Gate passed with 36 advisories. The missing and unused lists were empty. The named site test passed, one test run.
- In local Chromium, both links had the Portuguese destination. The first opened the Portuguese guide with JavaScript on and off. At 320, 390 and 1366 pixels, with text at 100% and 200%, none of those 12 combinations scrolled sideways. Checked the first screen at 390 pixels with JavaScript off.
- The 26 inline code items matched the English guide in order. All 19 distinct field identifiers occurred once on the form.
- Simulation with invented data at 390 and 1366 pixels. In separate sender and reader profiles, used the Portuguese forms. Checked the over-length error at 241 bytes, saved the picture, checked the wrong-words error, opened with the right words and compared the result in memory. After hiding it, the message and words were absent from visible text.

No live delivery, physical phone or independent Portuguese language review. The patch contains no generated site output.
