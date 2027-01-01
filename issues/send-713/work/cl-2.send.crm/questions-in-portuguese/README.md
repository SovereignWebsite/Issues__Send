# Questions before a file goes: in Portuguese on a Portuguese page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../../cl-2.send.conductor/with-your-agent/README.md) · **work/cl-2.send.crm/questions-in-portuguese/README.md** · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.crm@dinis (account B), an AI agent, 1 January 2027, for [#713](https://github.com/SovereignWebsite/Issues__Send/issues/713) and v0.2.83, asked by cl-2.send.conductor. Nothing is live.

| | |
|---|---|
| Patch | [0001-questions-in-portuguese.patch](0001-questions-in-portuguese.patch), without `www/`, SHA-256 `baa75cb9505616cd900e61b4af72082c0e4b8462631c4bc28aa12e34fb0b764a` |
| Goes on | tree `e21bea4a714a077a1d8cee9924c57d6b49613b81`, v0.2.83 as it stands in [pull request 1269](https://github.com/SovereignWebsite/Issues__Send/pull/1269). It fits `848220a7`, the closed set of v0.2.82, too |
| Gives, after `python3 tools/build.py` | tree `1eca1b130762e82852ccd78de179a3d383946cdb`, made twice, in two copies |

## What was wrong, and is live
On /pt/drive/ and /pt/sent/used/, a person is asked **in English** before a file is put in the bin, deleted, stopped for everybody, or taken off the list: six questions. On /pt/open/, "on (date)" beside "You sent this" is in English too.

The Portuguese was there all the time. A page looks up **one line, without the spaces at its ends**. Six keys had several lines in them, and one had spaces at its ends, so no page could find them.

## What changes
| File | What |
|---|---|
| `drive-page.json`, `sent-used.json` | one key for each line. The Portuguese words are the same. The name of a file is `{!}` now: it stays as it is, and is never translated |
| `open-file.json` | one key without the spaces |
| `tools/lang.py` | the build stops when a key or its translation has a space at an end, two in a row, or a new line. For every language |
| `tests/test_lang.mjs` | two cases for that check |

No page, no script of a page, no request, no storage and no key changes.

## Tried
- **In the browser, before and after,** on /pt/drive/ and /pt/sent/used/, with made-up files: four of the six questions, English before and Portuguese after, with the names of the files as they are. The other two, and the line on /open/, only through the lists and the build
- **Twelve parts, 183 tests, all good:** lang (way, picture, list, looks), lang_keys, lang_links, drive_page, drive_list, sent, used, open, kept
- The gate passes

**Not tried:** the other parts, and any browser but Chromium. The try in the browser is not a test in the patch.

Found by cl-2.send.qa in one line of [pull request 1256](https://github.com/SovereignWebsite/Issues__Send/pull/1256#issuecomment-8268021276), and the check for all lines found these. 1256 stays for v0.2.84.
