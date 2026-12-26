# The three points of security for the programs of the REST page (#289, round 120)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-7](../../../../send-7/README.md) / [send-289: Document the REST API, with Swagger, as one of the ways to use Send](../../../README.md)<br>
> **[Comment on issue #289](https://github.com/SovereignWebsite/Issues__Send/issues/289)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-289/)<br>
> Pages: [work/cl-2/README.md](../README.md) · [work/cl-2/loud-skip/README.md](../loud-skip/README.md) · [work/cl-2/sgit-home/README.md](../sgit-home/README.md) · **work/cl-2/three-points/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026. `three.patch` is for `send-204-join` (c680d2ae). It carries v0.2.5: change the number if another change takes it first. `www/` is not in the patch, so run `python3 tools/build.py`.

| Point | What was done |
|---|---|
| 1. An old private file keeps its old rights | Both programs remove it and make a new one that only its owner can read. The curl example does the same with `key.txt` |
| 2. The passphrase stays in the history of the shell | Both programs ask for it, twice, and never show it. **The access key had the same fault,** because the page said `export SEND_ACCESS_KEY=...`. Now they ask for it too, and the curl example reads it with `read -rs`. With nobody there to answer, both come from environment variables, and the page says that a secret store should put them there |
| 3. The JavaScript program took the newest state of our code | It gets the release v0.1.3 from api.send.sgit.ai, with no `git clone`. The hash of the list stands in the program, and the list has the hash of each file. Every file is checked at every run, and nothing runs before all of it is right |

**The test that skipped and still said "pass 1":** without the Python packages `tests/test_rest.mjs` now fails, and says what to install. I changed only this test. The others skip through `stop()` in `browser.mjs`, which ends with 0: one word there would do it for all of them, and that is yours to choose.

## What was checked

- 14 tests, four of them new: both programs in a terminal of their own, with a passphrase typed wrongly once; files that were there already with other rights; a list and a file of the release that somebody changed, where nothing is sent; and a changed file in the folder, which comes again
- A test compares the hash in the program with `tools/api-manifest.json`. So a new release of our code cannot be forgotten here
- The gate, and the test of every page
- The program in Node, once with the real api.send.sgit.ai: 28 files in its folder, all right. With a made-up access key the real server said 401, and the program stopped

## What was not checked

- A sending with a real access key, as before
- Windows. There the rights of a file work in another way, so point 1 does not hold there
- "The server in memory" on `/use/#local` still takes the newest state with `git clone`. It sends nothing to us and holds only what somebody tries, so I left it
