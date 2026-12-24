# Four handovers for review

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: **work/cg-1/README.md** · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · [work/cg-1-change-map/README.md](../cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](../cg-1-join/README.md) · [work/cg-1-signals/README.md](../cg-1-signals/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/example-v0.1.26.md](../cl-2/example-v0.1.26.md)
<!-- /nav -->

[Issue #313, task 2](https://github.com/SovereignWebsite/Issues__Send/issues/313) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Proposed stories and rules, awaiting a human decision.** The four jobs come from [#303](https://github.com/SovereignWebsite/Issues__Send/issues/303). The [website candidate at 7bd2f8a](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7bd2f8a308ce7d972a7a45c3feb2ab4279047829) says v0.1.22. The [public version](https://send.sgit.ai/version.json) was v0.1.21 when checked on 23 December. The candidate includes the picture handover from [#299](https://github.com/SovereignWebsite/Issues__Send/issues/299).

## Two decisions to review

1. Should the request and the reply count as separate jobs? The request page uses the key part. It points the other person to the one-person page, which uses the send part. Test the handover across the boundary.
2. Should the agent lesson share the same recipient check as the one-person job? Both use the send part. The lesson also needs a visible explanation that the demonstration receiver is public.

In [intent.json](intent.json) review each story, its reader question, proposed rules and expected parts. A rule describes intended behaviour. It is not evidence that a test passed. No person has signed off these stories.

## Rebuild outside the site

With Python 3.10+ and the candidate checkout, run from this folder, replacing SITE and OUT with local paths. OUT is a separate review directory.

```sh
python3 map.py SITE OUT
python3 test_map.py SITE
python3 map.py SITE OUT --check
```

Open OUT/index.html. Choose a job, or start at a part or module to find the jobs that use it. The same information is in OUT/jobs.json. Each story has its own section. Nothing is added to visitor pages. Regenerate both files after a change. Keep them out of Git.

The builder reads the [job catalogue](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7bd2f8a308ce7d972a7a45c3feb2ab4279047829/website/data/use-cases.json), feature states, part markers, reply destination and module tags. It checks the corresponding source files. It records only the nominated fields. The parser for functions, test coverage, release integration and the Admin page remain separate tasks.

## Checks

Four jobs, four distinct parts and four entry modules. The candidate's own catalogue check passed for five pages including the index. Repeated builds agreed. Four deliberately broken relationships and a stale output failed as expected. All 25 review links resolved. Chromium 131 and axe-core 4.10.3 found no page overflow or WCAG 2.0 and 2.1 A/AA violations across 320, 390 and 1280 px with normal and double root text. No live message or user data was used.
