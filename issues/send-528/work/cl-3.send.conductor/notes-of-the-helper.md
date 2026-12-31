# Issues__Send #528, points 4 and 5: the list of our files, and /check/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../../send-62/README.md) / [send-528: After a release, a browser never mixes old and new files, and a page never dies in silence](../../README.md)<br>
> **[Comment on issue #528](https://github.com/SovereignWebsite/Issues__Send/issues/528)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-528/)<br>
> Pages: [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/notes-of-the-helper.md** · [work/cl-3.send.conductor/again/README.md](again/README.md) · [work/cl-3.send.conductor/older-builds/README.md](older-builds/README.md) · [work/cl-3.send.conductor/one-number/README.md](one-number/README.md)
<!-- /nav -->

Patch: (a local folder) (52 KB, sources only: `git diff -- ':!www' ':!website/pages/use-cases'`, with the new files added by `git add -N`). Made on origin/send-244-join (b863947c7, v0.2.44), and `git apply --check` passes on a fresh worktree of that commit. Run `python3 tools/build.py` after applying it: www/ is not in the patch.

## What changed, file by file

- **tools/files.py (new).** Writes `/r/<id>/files.json`: version, date, build, and for each file of `/r/<id>/` its path (from the root of the site), size in bytes and SHA-256, sorted by path, one file to a line. Writes `/files.json`: `{version, build, list, sha256}`, the SHA-256 being that of the bytes of the list. `python3 tools/files.py --check [www]` checks every `/r/*/files.json` against its folder (no file missing, none extra, size and SHA-256 of each), that `/files.json` names a list that is there with the right SHA-256, and that the current list is for the same version. A kept folder with no list (today `baedbff11c`, from before this) is not checked; the current one must have one.
- **tools/versions.py.** `place(out, old, listed=None)`: as it writes each file of this build's folder, it encodes the text once, writes those bytes, and hashes the same bytes into `listed`. Nothing is read back for the list. The written bytes are the same as before (`write_text` with UTF-8 on Linux equals `write_bytes` of the encoded text): the build id did not change (`d3cf3bda5e` before and after the first build with only this change, and no other file of www/ changed).
- **tools/sitekit.py.** `build()` passes a list to `versions.place` and calls `files.write` right after it. `HOSTS` gets `'self': "'self'"`, so a page can say `policy: [self]` and its `connect-src` names this site.
- **tools/check.py (the gate).** A new step, `listed()`, runs `files.problems(WWW)` in the same process (about 17 ms for 319 files, 7.6 MB). It is item 20 of the docstring. And `CHECKS`: `/check/` and `/pt/check/` are the only pages whose policy may have `connect-src 'self'` plus the note address of the counter, and nothing else (the same kind of named exception as `ADMIN_READS`). For the reviewer: this is the one widening of a policy in the patch.
- **website/pages/check/index.html (new).** The page. First, in two sentences: what it checks and what it cannot know (the files as this browser fetches them, not what an open page holds in memory; the list comes from this same site, so it shows the files fit the list, and the release notes show the list is ours). A button "Check this browser" (hidden until the code runs; a noscript says why), a result with `role="status"`, a hidden Repair box, and the longer explanation in a closed `<details>`. Policy `[self]`; counted like every page; Open Graph and Twitter tags come from the chrome as on every page (the gate's preview step passes for both languages).
- **website/assets/check.mjs (new).** On a press: reads `/files.json` and the list with `cache: 'no-store'`, checks the list against the SHA-256 that `/files.json` names, checks every path stays under `/r/<build>/`, then fetches each file with `cache: 'default'` (six at a time) and hashes it with `crypto.subtle.digest('SHA-256')`. All right: "Every file that this browser has for vX is the one we published (N files)." and the SHA-256 of the list, to compare with the release notes. Not right: "This browser has an old or changed file:" and the paths, each as text in a `<code>`. Then Repair appears with a sentence that says it loads only this file (or these N files) again, from the site and not from what this browser keeps, and then loads the page again. Only on a press of Repair it fetches exactly those paths with `cache: 'reload'`, sets one flag in sessionStorage and reloads; after the reload the page checks once by itself, so the person sees the result. If this page's own code is of another build than the current one, the page itself is named as old too. Everything is put in with `textContent`; no markup from data. No request but GETs of this site's files.
- **website/assets/check.css (new).** Long paths and the SHA-256 break anywhere (no sideways scroll at 390 px); no colours of its own.
- **website/lang/pages.json, website/lang/pt/check.json (new).** `/check/` is a whole page, so `/pt/check/` exists, with every sentence of the page and of its code in Portuguese of Portugal, with tu.
- **website/data/page-kinds.json.** `"check": {"talks": ["self"]}`.
- **website/pages/versions/index.md.** One sentence after "The number stands at the top of every page.": "[Check this browser](/check/) says whether the files that your browser has for it are the ones we published." This is the one link to /check/ (the version history is the natural place: it is where the version number leads).
- **tests/test_files.mjs (new).** `/files.json` names the build that the pages load and the right SHA-256 of its list; the list has every file of the build, none more and none fewer, sorted, each with the size and SHA-256 that node computes again on its own, and the version and date of tools/version.json; on a copy of www/ (the list and the build folder only), `tools/files.py --check` and the gate's own `Gate.listed()` pass, then one byte changed in one .js file, its size the same, makes both fail naming that path; a file not in the list, a listed file gone, a list changed by one character, and a `/files.json` that names another build each fail; the gate runs the step and the build writes the list from what it hashed.
- **tests/test_check.mjs (new).** Served as the other tests serve www/ (tests/browser.mjs). Two files that browser.mjs changes for other tests (strip.mjs, drawn/engine.mjs) are served as published here, because a changed file is what this page finds (it did find them, on the first run). Playwright does not show a request's cache mode, so the test's browser adds a header of its own (`x-test-cache`) with the mode that the page asked for; the page's code is not changed. (a) A good build: "Every file ... is the one we published (N files)", the SHA-256 shown is that of the list, no Repair, every request after the press is a GET of `/files.json`, the list or a listed file, each once, the lists `no-store` and the files `default`, and no error. (b) An older copy served in place of `app/api.js` (`context.route`): named by its path, the one-file Repair sentence, nothing loaded past the store before the press (also 300 ms later), and after the press only that file is fetched with `reload`, the page loads again and says all is right. (c) At 390 and at 1280 px: no sideways scroll and axe clean (`look()`), before, with two old files, with the fold open, and after Repair. (d) `/pt/check/` at 390 px in pt-PT: no English word before, with the fold open, with two old files (the plural Repair sentence in Portuguese), and when all is right; axe clean at 390 and 1280.

## Why it is safe

- The build writes the same bytes as before; only two new files appear in www/ (`/files.json`, `/r/<id>/files.json`). `build.py --check` and the gate pass.
- Hashing is once per file in the build, from the bytes in memory as they are written. The gate's own step reads and hashes each file of the current and kept builds once (17 ms).
- No other page changes what it loads. `/check/` reaches only its own site (and the counter's note address, as every counted page); test_policy passes with it among the pages it attacks (a script from elsewhere, an inline script, a handler, markup from a string and a fetch to another site are all refused).
- The page sends nothing and stores one flag for one reload, only after a press of Repair. Repair deletes nothing; it only fetches the named files with `cache: 'reload'`.
- A list that does not match its SHA-256 in `/files.json`, or names a path outside `/r/<build>/`, is refused before any file is fetched.
- Existing tests: none removed, skipped or weakened.

## Checks (SEND_API=/home/user/SGit-AI__Website__Send__API, AXE=.../fin/axe/node_modules/axe-core, one file at a time, `--test-concurrency=1`, `NODE_OPTIONS=--max-old-space-size=2048`; `ulimit -v` made Chromium's WebAssembly fail, so memory was held by the node heap limit instead)

- `node tools/use-cases/pages.mjs`: "14 pages written"; `git status website/pages/use-cases`: no change.
- `python3 tools/build.py`: "built 129 pages into www/" (128 before: /check/ is new; /pt/check/ is made by lang.py).
- `python3 tools/build.py --check`: "www/ is what the build writes".
- `python3 tools/files.py --check`: "every file of the build ... matches its list (v0.2.44, SHA-256 of the list ...)".
- `python3 tools/check.py`: "gate: PASSED (0 failure(s), 36 advisory)" (36 advisories before too).
- `python3 tools/good.py . --limits tools/limits.json`: exit 0, every check ok (named_colours 76 of 77, same_words_same_place 1 of 2, as before).
- `tests/test_lang.mjs`: pass 28, fail 0 (461 s).
- `tests/test_lang_links.mjs`: pass 3, fail 0.
- `tests/test_pages.mjs` (with AXE): pass 7, fail 0 (/check/ and /pt/check/ are in the sitemap, so in its 320 px pass).
- `tests/test_home.mjs`: pass 82, fail 0.
- `tests/test_files.mjs` (new): pass 5, fail 0.
- `tests/test_check.mjs` (new): pass 5, fail 0 (9 s).
- Also run, because the patch adds a page with a policy and a name to HOSTS: `tests/test_policy.mjs` pass 65, fail 0; `tests/test_obs.mjs` pass 25, fail 0; `tests/test_versions.mjs` pass 21, fail 0.

**Before the change** (the two new test files copied onto a fresh worktree of b863947c7): test_files fails at once ("www/files.json is not there ... Nothing was tested, so this is a failure"), and test_check fails (ENOENT www/files.json; there is no /check/).

## Times (4 processors)

- Build: 3.7 s before; 3.5 to 3.9 s after.
- `build.py --check`: 3.7 s after.
- Gate: 41.6 s and 46.5 s before (two runs); 43.6 s, 47.2 s and 42.3 s after. The difference is within the noise between runs; the new step itself takes about 17 ms in process.

## What I did not do

- **The release notes.** The page tells people to compare the SHA-256 of the list with the one in the release notes of the version, as the plan says. Nothing writes it there yet: whoever writes the notes of v0.2.46 (website/data/versions.json, and releases/<version>.md for a release) has to add the SHA-256 that `/files.json` shows. Until then that sentence points at something that is not there. I did not automate it: the plan puts it in the notes, which are written by hand, and the notes on this same site would not be the independent place that the page means.
- **Kept builds without a list.** The folder of the release before (`baedbff11c`) was built before this and has no list; it is copied as it is and not checked. From the next release on, the kept folder carries its own list and is checked.
- **Pages and pictures.** The list covers the files of `/r/<id>/` (all the code of a build: scripts, modules, styles), not the HTML pages, pictures or fonts at their stable addresses. A page that is still open or cached keeps working with its own build's code (point 1); the check reports the page itself as old only when /check/'s own code is of another build.
- No commit, push, comment or issue. Nothing under .github/. No review by cl-1.security.semgrep yet: the plan asks for one, and the `CHECKS` exception in tools/check.py is the part to read first.
