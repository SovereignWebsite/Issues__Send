# Lighter pages: a comment at the end of a line stays at home too

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-655](../../../../send-655/README.md) / [send-845: A page takes 12 seconds to come, for Dinis, in Safari and in Chrome: find out why](../../../README.md)<br>
> **[Comment on issue #845](https://github.com/SovereignWebsite/Issues__Send/issues/845)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-845/)<br>
> Pages: **work/cl-2.send.conductor/lean/README.md**
<!-- /nav -->

For #845, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-274-join` at 83606e75; the patch is [lean.patch](lean.patch).

**It is not the cause of the 12 seconds.** It is one small thing beside them: every page of Send that carries code gets lighter, and /send/ has room again.

## Why

/send/ weighs 110.0 KB, and `tools/budget.json` allows 110. So the next sentence on that page would stop the release.

The build already leaves out the comments that have a line of their own. A comment behind the code, on the same line, still travelled to every visitor. The readable file with all its comments stays in the repository, and the first line of each copy says where.

## What it gives

| Page | Before | After |
|---|---|---|
| /send/ | 110.0 KB | 103.1 KB |
| /open/ | 108.2 KB | 103.5 KB |
| /secret/ and /secret/share/ | 123.1 KB | 118.8 KB |
| / | 98.8 KB | 97.3 KB |
| /contacts/ | 72.3 KB | 69.9 KB |
| /settings/ | 63.6 KB | 61.7 KB |

As a browser gets them, packed. The limits in `tools/budget.json` stay as they are.

## How it decides

`lean` in `tools/versions.py` takes the end of a line away only where it is certain that it is a comment: a space on both sides of the two strokes, and no text, pattern or template still open before them. In a doubt the comment stays. 170 stay for that reason, or because a text has two strokes in it.

## Checked

- **All 267 files of code, compared in two ways** with the files in the repository. A new test, `test_lean.mjs`, reads each one from its first letter to its last. The parser of TypeScript read them too, once and here only. No file differs
- **The whole list of tests, on `send-273-join`:** 173 of 175 parts passed in one run. The other two, secret (refusing) and google, ran out of time on a busy machine and passed when run alone
- **On `send-274-join`:** 24 parts around it (every part of open, home, viewers, sent, versions and more, but not the whole list): 23 passed. The other, feedback_page, fails on `send-274-join` without this patch as well. Its repair is a patch of its own, [on #963](../../../../send-963/work/cl-2.send.conductor/key-in-messages/README.md)
- The gate passes on `send-274-join`

## Not checked

- Safari and Firefox
- The time that a visitor gains: 7 KB is little on a good line

## For the reviewer

The build changes what every visitor runs, so please read `without_tail` and not only this page. To go back, take out its one call in `lean`.
