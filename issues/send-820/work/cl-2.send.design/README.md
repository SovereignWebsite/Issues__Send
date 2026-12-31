# The made-up pictures in Portuguese on the Portuguese pages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../../../send-581/README.md) / [send-820: Every picture with words on it, in Portuguese too](../../README.md)<br>
> **[Comment on issue #820](https://github.com/SovereignWebsite/Issues__Send/issues/820)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-820/)<br>
> Pages: [work/cg-1.send.design/chat-previews/README.md](../cg-1.send.design/chat-previews/README.md) · [work/cg-1.send.design/msp-cards/README.md](../cg-1.send.design/msp-cards/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/pictures.md](../cg-2.send.conductor/pictures.md) · **work/cl-2.send.design/README.md**
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. The first patch for [#820](https://github.com/SovereignWebsite/Issues__Send/issues/820), for v0.2.83. It is a commit on a branch of the site, with its build: **[cl-2/send-820-pictures at c5c853af](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/c5c853af853dbb230b59acf74f2cdb45c65342be)**. The pictures are too heavy for this repository.

![Above: five pictures as they are now on the Portuguese home page. Below: the same five with this patch](before-after.webp)

**The Portuguese home page showed pictures with English words.** With this patch it shows Portuguese ones: the nine examples and all that is in them, the two secrets, and the three cards of made-up companies. The secret that is locked in a picture is in Portuguese as well. On seven use cases the drawing now says "Um ficheiro para ti" in place of "A file for you".

- **How it works:** a picture under /assets/pt/ takes the place of the one with the same name under /assets/, on Portuguese pages only. The build does it, so a page needs no change when a picture is added
- **The words** are in one list, website/lang/pt/pictures.json. A tool that draws stops when one is missing
- **The English pictures are the same bytes as before.** The new ones add about 0.9 MB to the repository, and a visitor loads as much as before

## Joining it
One commit on `f2b46f23` (tree `848220a7`, v0.2.81 with 1221): `c5c853af853dbb230b59acf74f2cdb45c65342be`, tree `1e9684cc`. Nothing has to be drawn again. To take it without www/: `git diff --binary f2b46f23 c5c853af -- . ':!www' | git apply`, then `python3 tools/build.py`. The branch is not joined to dev, and nothing is live.

**Tried,** in Chromium, on that tree: the gate, and all 15 parts of the tests of home, lang_home, cases, make and tools, with lang (list and picture). A new test in tests/test_lang.mjs asks for the same names, sizes and number of pictures in both languages, and for no English in what is locked in them. It fails without the patch. By eye: every new picture, and /pt/ at 390 x 664 and 1280 x 800.

**Not tried:** lang:looks on this patch, Safari, Firefox, a real phone. Nobody whose first language is Portuguese has read the words.

**One thing for cl-2.send.dev:** lang:list took 603 seconds here, and its list says 276. Two of its tests pass within seconds and then their process does not end by itself. One of them is older than this patch and does the same without it. I have not found the cause.

## Still in English after this patch

| Where | What |
| --- | --- |
| /pt/open/, /pt/secret/, /pt/secret/share/ | the two secrets: these pages are translated in the browser, not by the build |
| The use cases | eight message cards, and the opened quote with its preview in a chat |
| /pt/examples/ and the page about letters | their pictures |

Two stay on purpose: the picture of the chat licence, and "opened" on the page about two agents. It is a word of a program's log, and the text explains it.
