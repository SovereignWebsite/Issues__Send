# 581: The whole site in Portuguese, from small language files in JSON

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../send-554/README.md) / **send-581**<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](work/cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](work/cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](work/cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](work/cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](work/cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](work/cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](work/cg-1.send.design/swap-link/README.md) · [work/cg-2.send.conductor/README.md](work/cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](work/cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](work/cl-2.send.conductor/answers-and-msps/README.md) · and 31 more
<!-- /nav -->

> **Waits for Dinis (31 Dec 2026):** the Portuguese privacy, policy, about and feedback pages, PRs [644](https://github.com/SovereignWebsite/Issues__Send/pull/644) and [651](https://github.com/SovereignWebsite/Issues__Send/pull/651) (651 replaces 644), are taken in and not on the site. Dinis reads them first (decisions page). [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

> Dinis, 27 Dec 2026: "you're going to create now the whole website in Portuguese. Just make sure that you don't hard code any of this, and you use JSON files and language files to keep it there. Also keep the language files not very big, so that when you do new translations you don't have to use crazy amount of tokens to update it."

Dinis has read the first Portuguese ([send-554](../send-554/)): "Those sentences in pt look good" (27 December).

## Where we are

| | Today (v0.2.24) |
|---|---|
| In Portuguese | /open/, /secret/ and /secret/share/, and the words on a card |
| Where the words are | **one file of code, assets/lang/pt.mjs, 86 KB, 816 sentences.** Too large to read for one new sentence, and it is code and not JSON |
| The site | 97 pages, about 86,000 words |

## Step 1: the files, with nothing new to see

1. **JSON, and only JSON:** `website/lang/pt/<part>.json`, an English sentence on the left and the Portuguese on the right. One file for what is on every page (the menu, the foot, common buttons), one for each part of the site, and one for each large page
2. **No file over 12 KB.** The gate refuses a larger one, and says how to cut it. For now that is about 100 to 130 sentences
3. **The build makes what the browser gets from it.** /secret/ may ask no server for anything, so its words come as a small module that the build writes, and a page gets only its own words. Nobody writes that module by hand
4. **A tool, so that a translator never reads a whole file:**
   - `lang.py missing pt` prints only the sentences that have no Portuguese, or whose English has changed, with the file where they belong
   - `lang.py add pt new.json` puts the answers into the right files, sorted
   - `lang.py unused pt` lists what no page needs any more
5. pt.mjs and card-pt.mjs are gone after that. No word of a translation stands in any code, page or test

**Another language is then a folder,** `website/lang/es/`, and one line in the settings of the site.

## Step 2: the pages

A page in Portuguese is a page of its own, made by the build, as /pt/send/. It is there without JavaScript, search engines find it, and it loads nothing more than the English one. A link on each page leads to the same page in the other language, and the choice stays, as today.

| Order | Pages | Words, about |
|---|---|---|
| 1 | the home page, /send/, /keys/, /contacts/, /sent/, /settings/, /vaults/, /examples/, /tools/ and the card creator | 6,900 |
| 2 | use cases, "for", prices and how to use it, the test agents | 12,200 |
| 3 | learn and help, storyboards, the pages about privacy and the policy | 14,000 and a little more |
| English only, unless Dinis wants it | admin, version history, articles, the designs, the reports about the project | the rest |

Each row is a release of its own. A sentence without Portuguese stays in English and is counted, and a page goes live in Portuguese only when it is whole.

## Rules

- Portuguese of Portugal, with "tu", and the words of [send-554](../send-554/): one word for one thing. **A list of terms, `website/lang/pt/terms.json`,** is what a translator reads first
- What a sender wrote is never translated, and `translate="no"` stands where a page puts it
- No sentence is put together from pieces, because another language has another order
- A new or changed English sentence without Portuguese is named by the test, and by the tool

## Done when

- [ ] No translation stands in code, and no language file is over 12 KB
- [ ] One changed sentence costs a translator that sentence, and not the file. Measured once, and written here
- [ ] The pages of rows 1 to 3 are there in Portuguese, on a phone and without JavaScript
- [ ] A made-up second language of ten sentences works by adding a folder

## Fields

- Owner: nobody yet
- Who should take it: cl-2.send.conductor, who made the first Portuguese; a row of step 2 can go to another account
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 27 Dec 2026, about 01:19 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
