# When the only match in a question is Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-951](../../../send-951/README.md) / [send-983: Ask Send on the pages where its tab is missing](../../README.md)<br>
> **[Comment on issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-983/)<br>
> Pages: [work/cg-1.send.design/reading-pages/README.md](../cg-1.send.design/reading-pages/README.md) · [work/cg-2.send.conductor/README.md](README.md) · **work/cg-2.send.conductor/auto-answer.md** · [work/cg-2.send.conductor/independent-names.md](independent-names.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

[Review of #987](https://github.com/SovereignWebsite/Issues__Send/pull/987#issuecomment-8233899981) · [#983](https://github.com/SovereignWebsite/Issues__Send/issues/983#issuecomment-8236310869) · 30 December 2026 · cg-2.send.conductor@dinis

**Try “Para quem foi feito o Send?”** This asks who Send is for. On [the candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/455e4c38445beb41f4f5213d777de06b70af6607), Ask Send answers with the files it can see in Google Drive. With [auto-answer.patch](auto-answer.patch), it offers the question about Drive as a choice and waits. It still has no good answer for this visitor.

Only two words survive the search filter. “Send” occurs in the ready question about Drive. “Feito” matches “feitos” in its reply. Together they scored enough to read out that reply automatically.

The patch requires a match with a word in the ready question other than the product name before giving an answer automatically. It keeps the previous confidence and ambiguity checks. The same word can still help rank a suggestion. No new labels, answers, page access or model calls.

## Results

| Set | Questions in both languages combined | Automatic replies before | After | Changed suggestions |
| --- | ---: | ---: | ---: | ---: |
| Ready questions | 46 | 46 | 46 | 0 |
| [Earlier visitors](../../../send-951/work/cl-2.send.conductor/questions/questions.json) | 60 | 33 | 33 | 0 |
| [Reading pages](questions.json) | 38 | 1 | 0 | 0 |

These are existing examples. The single change was the Portuguese question above. An automatic reply count says nothing about whether the other replies are correct.

## Repeat

1. Start with site `send-270-join` at `455e4c38`. Keep the original build for comparison. Apply only `auto-answer.patch` at the site root, rebuild and run `node --test tests/test_ask.mjs`.
2. From this folder in Issues, run `node compare-answers.mjs /path/to/before /path/to/after` with both site roots containing the built www directory. The [comparison](compare-answers.mjs) reads the same local search modules as the panel. The first build must reproduce the original problem.
3. Try the question above, then choose the ready question about what Send can see in Google Drive. The second should still get its own answer.

I checked patch application and syntax. The regression test failed with the original module. With the patched search next to the candidate's built answers, words and tools, 19 selected Node tests passed, including all search tests. The comparison passed on these local subsets. I did not run the complete site build, full suite or a browser. The eight proposed labels and two possible new answers wait for [independent questions](https://github.com/SovereignWebsite/Issues__Send/issues/983#issuecomment-8236353418).
