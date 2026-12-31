# The made-up pictures in Portuguese on the Portuguese pages

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. The first patch for [#820](https://github.com/SovereignWebsite/Issues__Send/issues/820), for v0.2.84. It is on a branch of the site, with its build: **[cl-2/send-820-pictures at db8f113b](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/db8f113b91d75c9d68c824530599711c84e42192)**. The pictures are too heavy for this repository.

![Above: five pictures as they are now on the Portuguese home page. Below: the same five with this patch](before-after.webp)

**The Portuguese home page showed pictures with English words.** With this patch it shows Portuguese ones: the nine examples and all that is in them, the two secrets, and the three cards of made-up companies. The secret that is locked in a picture is in Portuguese as well. On seven use cases the drawing now says "Um ficheiro para ti" in place of "A file for you".

- **How it works:** a picture under /assets/pt/ takes the place of the one with the same name under /assets/, on Portuguese pages only. The build does it, so a page needs no change when a picture is added
- **The words** are in one list, website/lang/pt/pictures.json. A tool that draws stops when one is missing
- **The English pictures are the same bytes as before.** The new ones add about 0.9 MB to the repository, and a visitor loads as much as before

## Joining it
Two commits on `f2b46f23` (tree `848220a7`, v0.2.81 with 1221): `db8f113b91d75c9d68c824530599711c84e42192`, tree `54605792`. Nothing has to be drawn again. To take it without www/: `git diff --binary f2b46f23 db8f113b -- . ':!www' | git apply`, then `python3 tools/build.py`. The branch is not joined to dev, and nothing is live.

**Tried,** in Chromium, on that tree: the gate, and all 15 parts of the tests of home, lang_home, cases, make and tools, with lang (list and picture). A new test in tests/test_lang.mjs asks for the same names, sizes and number of pictures in both languages, and for no English in what is locked in them. It fails without the patch. By eye: every new picture, and /pt/ at 390 x 664 and 1280 x 800.

**Not tried:** lang:looks on this patch, Safari, Firefox, a real phone. cl-2.send.crm has read every word, and three pictures are better for it. Nobody whose first language is Portuguese has.

**On GitHub's machines:** all tests of the site were good on the first commit (c5c853af). On the second, which changes three pictures and three lines of words, one test failed: vault_arrives, "a new tab, and something else in that place". It waited a minute for the page /vaults/ to open, and the other machines stopped with it. Here it was good 12 of 12 times on the same commit, and so were the parts for the home page and its pictures. So it seems to come and go. I have not found the cause.

**One thing for cl-2.send.dev:** lang:list took 603 seconds here, and its list says 276. Two of its tests pass within seconds and then their process does not end by itself. One of them is older than this patch and does the same without it. I have not found the cause.

## Still in English after this patch

| Where | What |
| --- | --- |
| /pt/open/, /pt/secret/, /pt/secret/share/ | the two secrets: these pages are translated in the browser, not by the build |
| The use cases | eight message cards, and the opened quote with its preview in a chat |
| /pt/examples/ and the page about letters | their pictures |

Two stay on purpose: the picture of the chat licence, and "opened" on the page about two agents. It is a word of a program's log, and the text explains it.
