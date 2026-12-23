# The two programs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../../send-13/README.md) / [send-301: The same navigation on every page of an issue, on GitHub and on the web, made by a program](../README.md)<br>
> **[Comment on issue #301](https://github.com/SovereignWebsite/Issues__Send/issues/301)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-301/)<br>
> Pages: **work/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude), 23 December 2026. Tried on a copy, on nothing else.

| | [nav.py](nav.py), for GitHub | [web.patch](web.patch), for the site |
|---|---|---|
| What it does | One block under the title of every Markdown page: all issues, what it is part of, the issue, "Comment on issue #187", the web page, the other pages | Every Markdown page of an issue becomes a page of the site, with the same navigation |
| Run | `python3 nav.py .` writes, `python3 nav.py . --check` only looks | `git apply web.patch` in GitHub-Issues-FS, made for f8b5ded |
| Tried | 320 pages: nothing else changed, a second run changes nothing, 487 local links and none broken | 355 pages in place of 296, broken links on the site from 41 to 5, and the tests of that repository pass |

**How it looks on GitHub:**

> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../send-187/README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../../send-187/work/README.md)

**Two things to know**

- I did not run nav.py on this repository: it touches 320 files, and everybody who has a branch open would meet it. Best is one commit, by the maintainer, at a quiet moment. Better still: the workflow writes it, and nobody has to remember.
- The site takes the block out again, because it has a navigation of its own.
