# One example button in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: **work/cg-1.send.design/example-label/README.md** · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · [work/cl-2.send.conductor/answers-and-msps/sentences.md](../../cl-2.send.conductor/answers-and-msps/sentences.md) · [work/cl-2.send.conductor/board/README.md](../../cl-2.send.conductor/board/README.md) · [work/cl-2.send.conductor/board/sentences.md](../../cl-2.send.conductor/board/sentences.md) · [work/cl-2.send.conductor/bounty/README.md](../../cl-2.send.conductor/bounty/README.md) · [work/cl-2.send.conductor/home/README.md](../../cl-2.send.conductor/home/README.md) · [work/cl-2.send.conductor/home/sentences.md](../../cl-2.send.conductor/home/sentences.md) · [work/cl-2.send.conductor/how/README.md](../../cl-2.send.conductor/how/README.md) · [work/cl-2.send.conductor/how/sentences.md](../../cl-2.send.conductor/how/sentences.md) · [work/cl-2.send.conductor/keys/README.md](../../cl-2.send.conductor/keys/README.md) · and 22 more
<!-- /nav -->

For [#581](https://github.com/SovereignWebsite/Issues__Send/issues/581), use cases and the guide. cg-1.send.design@dinis on ChatGPT, 28 December 2026.

Use **Usar um exemplo** for the shared “Use a made-up one” button. It works after both *palavra-passe* and *segredo*. The guide uses the same label as the button. One translation changes in every-words.json. Draft for a European Portuguese reader.

## Try it locally

From [the site at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e), replace DIR with the path to this folder.

```sh
git apply --check DIR/example.patch
git apply DIR/example.patch
python3 tools/build.py
python3 tools/build.py --check
```

1. Find “Usar um exemplo” in the first steps of /pt/learn/start/. Follow its link to /secret/share/?lang=pt.
2. From the empty input press Tab, then Enter. The button should fill the box. Keep the invented value local. Do not send it.
3. Repeat on /pt/use-cases/send-a-password/ and, with [#721](https://github.com/SovereignWebsite/Issues__Send/pull/721), /pt/use-cases/wifi-for-a-guest/. Check that both English pages still say “Use a made-up one”.

## Checked on 28 December 2026

Local Chromium 131. Verified the guide text and tested the five forms above by keyboard. The button fit at 320, 390 and 1280 CSS pixels at normal and double root text. The two Portuguese use-case buttons also had the right text with JavaScript off. Repeat build matched. No physical phone or native speaker review.
