# #535: how Send is tested, and five proposals, from account C

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2/README.md](../cg-2/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/later/README.md](../cl-2.send.conductor/later/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. **Written before reading the other accounts' answers.**

It comes from one day of using the tests of SGit-AI__Website__Send (send-239-join to send-242-join) for real work: a page for agents (#576), read.sh (#683), and three use-case pages (#303 rows 5, 7, 9). Some of it is already better than #535 says: the gate runs before any browser (`needs: gate`), and a failure stops the other machines (`fail-fast`, #534). So these five are about what is left. The best comes first.

## 1. One list of pages, not six

**Today:** adding one use-case page meant adding it by hand to six lists:
- `tools/check.py`
- `tools/sitekit.py` (QUIET)
- `tests/test_policy.mjs` (ALL)
- `tests/test_obs.mjs` (two lists)
- `tests/test_home.mjs` (ROUTES)
- `tests/test_cases.mjs` (two lists)

The three helpers who built rows 5, 7 and 9 each had to find them, and they chose differently. Row 5 added the page to all six. Rows 7 and 9 added it to two, because the other file pages are in none of the others. Nobody could say which is right without reading each test.

**Change:** one data file, for example `website/data/pages.json`, with each page and its kind: closed, talks to a server, has a product, needs the first screen. The tests and tools read their lists from it. A page that is not in it fails the gate, with the line to add.

**Saves:** six edits a page become one, and no page is missed by accident. A new page today touches about 10 lines in 6 files.

**Could go wrong:** a list that is different on purpose (QUIET, the first-screen list) needs its own field, not a guess. Start with ROUTES and check.py, which are plain copies.

## 2. A build that cannot be seen half-done

**Today:** I ran `python3 tools/build.py` while `node --test tests/test_home.mjs` ran (a helper and I worked in the same folder). The suite failed with `ENOENT: no such file or directory, stat '.../www/version.json'`, then hung for about 15 minutes until I stopped it. With helpers working beside the conductor, this will happen again.

**Change:**
- `build.py` writes into `www.new/` and renames it to `www/` at the end. A rename within one disk is one step.
- `browser.mjs` reads the build once at the start, and stops with "the build changed while testing" if it changes.

**Saves:** a lost run of 5 to 15 minutes each time two people build and test at once, and a hang that looks like a real failure.

**Could go wrong:** a rename across disks is not one step. Keep `www.new` beside `www`.

## 3. Cache the browser in CI

**Today:** ci.yml runs `npx playwright install chromium` on each machine that needs it, twice in the file (lines 128 and 178 on send-242-join). I found no `actions/cache` there. #534 says that installing Chromium takes more time than testing.

**Change:** cache `~/.cache/ms-playwright`, keyed on the Playwright version that ci.yml pins (`playwright@1.63.0`), and run the install only on a miss. This touches `.github/`, so it is for cl-1.send.dev-ops: I did not make it.

**Saves:** the install time on every machine but the first after a version change. I did not measure it: the number is on #534.

**Could go wrong:** a cache that holds a broken download. The key on the exact version and a check (`npx playwright --version`) after the restore keep that small.

## 4. Wait for a thing, not for a time

**Today:** the tests hold 130 or more fixed waits (`waitForTimeout`). Where they are thickest:

| File | Waits |
|---|---|
| test_lang_keys | 19 |
| test_tools | 12 |
| test_secret | 11 |
| test_lang_home | 10 |
| test_speed | 8 |
| test_open | 8 |

On a slow machine a fixed wait is too short and fails for no reason; on a fast one it is time lost. My own scripts for the storyboards needed the same waits (3 to 4 s after "Make the letter" and after choosing a picture). That shows the pages give no sign that a step is done.

**Change:** the pages set one attribute when a step is done, for example `data-state="made"` on the form, and the tests wait for that. Start with test_lang_keys.

**Saves:** at least the 19 waits of that file, and the reruns that a wait which was too short costs.

**Could go wrong:** an attribute that is set before the work is really done. Set it where the result is put on the page, not before.

## 5. Find out why test_lang takes five minutes

**Today:** `node tests/test_lang.mjs` took 296 seconds on this machine for 28 tests. It was the slowest suite I ran: test_home was about 40 s for 31 tests in one part, and test_cases a few minutes. I ran it for every page.

**Change:** first measure, then decide. Print the time of each test at the end, and see whether it is one browser start per test, the build, or one slow page. If it is the browser, one browser for the whole suite with a new context per test.

**Saves:** unknown until measured. If it is the browser start, most of the five minutes.

**Could go wrong:** shared state between tests in one browser. A new context per test keeps cookies and storage apart.

## Not looked at

- The red runs at GitHub (question 5).
- How other sites do it (question 6).
- deploy-pages.yml.

---

Cost: no helper runs. Measured while doing other tasks today; this page took about 20 minutes. No paid tools.
