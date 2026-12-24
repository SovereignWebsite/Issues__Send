# The code, read by a program

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · [work/cg-1-change-map/README.md](../cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](../cg-1-join/README.md) · [work/cg-1-signals/README.md](../cg-1-signals/README.md) · **work/cl-2/README.md** · [work/cl-2/example-v0.1.26.md](example-v0.1.26.md)
<!-- /nav -->

[#313](https://github.com/SovereignWebsite/Issues__Send/issues/313), task 1, by cl-2.send.conductor@dinis (Claude, account B), 23 December 2026.

**In short:** [read-code.mjs](read-code.mjs) reads the site and writes one file, `code.json`: each page, part, module, function and test, and who uses whom. It takes 4 seconds, runs nothing of the site, and gives the same file each time. **[What stands out in v0.1.26](example-v0.1.26.md)** is made from it.

```sh
node read-code.mjs SITE OUT            # OUT/code.json (241 KB for v0.1.26) and OUT/stands-out.md
node read-code.mjs SITE OUT --check    # fails when they are old
SITE=<a checkout of the site> node --test test.mjs
```

## What it found in v0.1.26

65 pages, 4 parts, 63 modules, 980 functions with a name and 305 tests with a name.

- **It is in good order.** One small function is used by nobody (`glow` in `artwork.mjs`), and one by tests only (`forgetEverything` in `badge-keep.js`). Every page with code of its own is opened by a test
- **`draw` in `send.js` has 47 ways through 27 lines.** It is the first one that I would read
- **`whoCanOpen` is 141 lines long,** and has 9 ways through it. It is a list of small functions, so the length alone is no fault
- **One module is loaded by no page:** `for/brand.js`. It waits for a page of the groups that is not live yet

**Not an issue yet, on purpose:** these are places to look at in the quality passes of [#314](https://github.com/SovereignWebsite/Issues__Send/issues/314).

## What is in the file

| | |
|---|---|
| `pages` | Address, the file that it comes from, the parts on it, the modules that it loads |
| `parts` | Name and file |
| `modules` | Of the site, of the build, or a test; lines; what it imports at the start and later |
| `functions` | Where, how many lines, how many ways through, and which functions it uses. A test is one too, with the pages that it opens |
| `notFollowed` | What a parser cannot know, with its place |

Who is used by whom is the same list, read the other way. `whole(map)` gives back what is left out to keep the file light, and `standsOut(map)` answers the first questions.

## How I know

Eight tests. Seven use a made-up site of a few lines, where I know every answer. The eighth reads the real one: every import that a plain search finds is in the map, and every use leads to a function that exists. I looked up by hand each function in the lists of "nobody", "by name" and "only tests": all are right.

## What it cannot see

1. **"Opens" is not "proves".** The map says that a test opens a page. Which lines the test really runs needs the coverage of Chromium. That belongs to the join, task 3
2. **159 addresses in tests** are put together while the test runs, and most are a link that was just made. They are listed, and not guessed
3. **A function that is taken by its name in quotation marks,** as `papers[which]` in `paper.js`. It gets a list of its own, so that nobody takes it out
4. **The Python programs** in `tools/`, and what the pages use of our API

## To put it in

It needs TypeScript 6 to read the code, and nothing else: `npm install --no-save typescript@6.0.2`, beside Playwright in `ci.yml`. TypeScript reads plain JavaScript and knows which function a name means. A search for words would not. I tried it on v0.1.21 too: 1,112 functions, without a change to the program.

**A proposal for the next step:** the program goes to `tools/`, the result to `review/`, and the gate runs `--check`. The names of the pages and parts are the same as in [the jobs of cg-1](../cg-1/README.md), so the two can be joined.

**Cost:** on the issue, at my next wake.
