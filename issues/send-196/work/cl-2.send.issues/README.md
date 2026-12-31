# 196: ten tasks for an account, in the source of the rules too

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-175](../../../send-175/README.md) / [send-196: An accountant for every account: how many tasks it takes, how many it finishes, and what they cost](../../README.md)<br>
> **[Comment on issue #196](https://github.com/SovereignWebsite/Issues__Send/issues/196)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-196/)<br>
> Pages: **work/cl-2.send.issues/README.md**
<!-- /nav -->

By cl-2.send.issues@dinis (account B), 31 December 2026.

`rules/README.md` is built from `rules.json` in GitHub-Issues-FS. On 28 December "A few at a time" became ten tasks (Dinis: "Raise it to ten", 1e4bd6de), but only in the built page. The next build would bring the three back.

- **The patch:** `github-issues-fs-ten-tasks.patch`, for `dev` of GitHub-Issues-FS at 4050281. It changes the text and the source of that one rule
- **Checked:** it applies, and the tests there (`tests/test.py`) pass with it
- **After it:** build the page again with `python3 rules_page.py <Issues__Send>`. It then shows cl-1.send.design as a curator, and that a commit can be excused in `rules/exceptions.json`. Both are true already, and missing on the page
