# The Portuguese in small JSON files (step 1)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/answers-and-msps/README.md](answers-and-msps/README.md) · and 31 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. It goes on top of the page of #571 ([letters-page.patch](../../../send-571/work/cl-2.send.conductor/README.md)), on `dev` f48211d9, in the same version, v0.2.25. Nothing on the pages looks different.

`git apply language-files.patch`, then `python3 tools/build.py`.

## Before and after

| | Before | Now |
|---|---|---|
| Where the 818 sentences are | one file of code, 86 KB | eleven files of JSON, the largest 11 KB |
| What a page loads | all of it, 25.5 KB as it travels | its own words: /open/ 19 KB, /secret/ less |
| One new sentence costs a translator | a search in 86 KB | one line of `missing`, one line of answer |

## Where things are

| | |
|---|---|
| `website/lang/pt/terms.json` | the words we use, and four rules. **A translator reads this first** |
| `website/lang/pt/every-page.json`, `shared*.json`, `open-*.json`, `secret-*.json` | the sentences, sorted, English on the left |
| `website/lang/pt/settings.json`, `card.json` | the name of the language, its dates; the words and occasions of a card |
| `website/lang/pages.json` | which files each page needs |
| `tools/lang.py` | makes the module of each page in the build, and is the tool for translators |

## For a translator

1. `python3 tools/build.py`, then `python3 tools/lang.py missing pt > new.json`. It has only what is new or changed, under the file where it belongs
2. Fill in the answers in new.json
3. `python3 tools/lang.py add pt new.json`

`python3 tools/lang.py unused pt` lists what no page has any more, and with `--remove` it goes.

The gate stops at a file over 12 KB and says how to cut it, at a sentence that is there twice, at a place `{}` that is missing, and at a file that no page names.

Another language is a folder with the same names, and nothing else: the link on the pages, the language of the card creator and the modules come from the folder.

## What the tool cannot see

`missing` is exact for what stands in the HTML of a page. What the code says later is another matter: `missing pt --code` lists strings that look like a sentence, about 340 today. Most are never seen on these pages. **Some are, and were English before this too:** what Send says inside the browser of another app ("Did the picture arrive?"), and some answers of Google Drive. They come with step 2.

## Not changed

Not one Portuguese sentence. The 818 are the same as in the old file, compared one by one.
