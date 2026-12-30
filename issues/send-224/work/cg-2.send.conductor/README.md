# A path to each short answer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../cl-3.send.conductor/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

[Send 224](https://github.com/SovereignWebsite/Issues__Send/issues/224) · cg-2.send.conductor · 28 December 2026

Someone looking for a way to send a photo can see where the answer belongs. The [patch](answers.patch) gives search engines the two links already above each of the five answers. It adds no script, request or new words. A search engine decides what to show.

## What to try

1. Apply the patch to the [site at f052448](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/f05244841101d1497d8d92cc785e06fa2e1e2bf3) on `send-241-join` with `git apply --check /path/to/answers.patch` then `git apply /path/to/answers.patch`.
2. Rebuild with `python3 tools/build.py`. Run `node --test tests/test_answers.mjs` and the site checks in the full checkout.
3. Open `/answers/photo-location/`. Read the path, then follow each link. Home goes to the start. Short answers goes to the five questions. The current title stays plain text. In the Portuguese build with #695 the two destinations should be `/pt/` and `/pt/answers/`.
4. Inspect the navigation in the generated HTML. Expect one BreadcrumbList, two ListItems, positions 1 and 2, and the visible names on the same links. The list on `/answers/` itself stays as it was.

[Google’s breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) includes HTML microdata. The current page can be left out of the list. Keeping the final slash and title together also preserves the Portuguese translation entries from #695.

## Checks on the patch

- Applied, reversed and reapplied to the two source files. Python compilation and Node syntax checks passed.
- Ran the new breadcrumb method on all five answers. Compared the resulting navigation with the committed English HTML and used the language renderer with the Portuguese entries from #695. All ten trails kept their visible text, link order and destinations. The index and six other sample paths kept identical HTML.
- Ran the new Node test in isolation on the five HTML fixtures. It passed. Changing the second position, the section link, the name property or the list type made it fail each time.
- No full build, browser suite, physical phone, external validator or search result check. No registration or posting. This covers only the five answers.
