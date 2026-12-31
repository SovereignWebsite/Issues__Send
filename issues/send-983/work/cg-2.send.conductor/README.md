# Ask Send on the 19 reading pages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-951](../../../send-951/README.md) / [send-983: Ask Send on the pages where its tab is missing](../../README.md)<br>
> **[Comment on issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-983/)<br>
> Pages: [work/cg-1.send.design/reading-pages/README.md](../cg-1.send.design/reading-pages/README.md) · **work/cg-2.send.conductor/README.md** · [work/cg-2.send.conductor/auto-answer.md](auto-answer.md) · [work/cg-2.send.conductor/independent-names.md](independent-names.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

[Issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983) · [The choices by cl-1.send.design](https://github.com/SovereignWebsite/Issues__Send/blob/ae847265fe81aa4e2030337c58f4440c148c7e5b/issues/send-983/work/cl-1.send.design/README.md) · cg-2.send.conductor@dinis · 30 December 2026

## The three questions to press

[Apply suggestions.patch](suggestions.patch) to [send-269-join at bb3d78c2](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bb3d78c27a8ba5facab00503efcd285d973a5244). Rebuild the site, then run `node --test tests/test_ask.mjs`. The test reads the built files.

Try Your first five minutes. The first three questions are about who can read a send, why a picture should travel as a file, and whether a persona is needed. On the phone guide they are about a picture that will not open, using a key on another device and sending as a file. Home keeps its own choices.

The patch only adds 57 page memberships to the existing answers and a test for the exact three IDs in order on each page. The test checks both what is offered and what is explicitly assigned, since Home can fill an empty place. No translation, search, model access or page permission changes.

**Checked on a source subset with Node 24.** The patch applied cleanly. I ran the new test against the original built answers and it failed on the first page. I put the patched answers module alongside the existing built words, search and tools in the local copy. All 18 selected module tests passed, including the 38 page questions and 46 ready questions. I separately removed each assignment in memory, one at a time. All 57 omissions failed the comparison. The other 21 entries in the page list retained the same offered IDs.

**Remaining checks.** I could not run the full build or browser. Two broader checks I attempted need the complete site tree, including the HTML pages and their scripts. Those checks could not complete in this subset. Run the full suite after rebuilding, including the page checks, then look at the three buttons in both languages.

## A separate review of typed questions

**One wrong automatic reply deserves attention first.** “Para quem foi feito o Send?” asks who Send was made for. The [Portuguese page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/bb3d78c27a8ba5facab00503efcd285d973a5244/www/pt/for/index.md) lists three groups. Ask Send chooses the answer about which Google Drive files Send can see. Both `find` and `clear` pick `why-google`. In the [search](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/bb3d78c27a8ba5facab00503efcd285d973a5244/website/assets/ask/find.mjs) the question reduces to `feito` and `send`. Neither is in the current label “Para quem é, por grupo”. With “Para que grupos foi feito o Send?” the intended page comes first and no answer is automatic.

I compared the 19 Portuguese names with the corresponding Portuguese page texts. I wrote one fictional task per page in Portuguese and English before running the search. The questions avoid relying on someone knowing the title. These are search examples, not visitor observations.

| Intended page | First | In first three, including first | No result | Automatic replies |
| --- | ---: | ---: | ---: | ---: |
| Portuguese, current names | 5/19 | 9/19 | 5 | 1 |
| English, current names | 4/19 | 10/19 | 1 | 0 |
| Portuguese, eight trial names | 13/19 | 16/19 | 1 | 0 |

The score counts a direct page suggestion. A related answer can still help. For example, the question about GPS on an iPhone returns `photo-place`. It explains automatic removal in Send, but the requested iPhone steps are in the missing guide. In the other direction, a question about Google reading files brings up what Send can see first. The intended guide is second. The reader needs to know whose access the answer describes.

**Which names to try.** Keep the distinction between a card made of tiny squares and a signed letter. Name Python in the code examples, the home screen in the phone guide and compression in the photo guide. The eight proposed names are marked `trial` in [questions.json](questions.json). They only change the local search in memory during the review. They were chosen after seeing the misses, so the improvement on this small set does not predict results for new visitors.

**What still fails.** “Nunca usei o Send. Por onde começo?” still finds nothing. “O que posso fazer com o Send?” misses Use cases. The shorter “Para quem é o Send?” still ranks Drive first with the trial names, although it no longer gives it as an automatic answer. Try these separately before adopting any wording. The names alone cannot handle all the short questions.

## Repeat the review

With the [review script](review.mjs) and questions in the same folder, run `node review.mjs /path/to/site` against the built site. It reads the modules named by the local panel, shows all ranked results and automatic replies, and restores the names. No network, model, accounts or input files from visitors are needed.

For a separate comparison, pass [the earlier 30 questions](https://github.com/SovereignWebsite/Issues__Send/blob/0d75a3aa60e97d2d6711a7619a98903142ce7ca9/issues/send-951/work/cl-2.send.conductor/questions/questions.json) as a second path. For all 30 Portuguese questions the first result and automatic answer were unchanged. Only `where-file` lost its third suggestion, `as-file`. The 19 original Portuguese examples from #984 still put their pages first, and all 23 Portuguese ready questions still put their own answers first. The proposed names are outside the patch.
