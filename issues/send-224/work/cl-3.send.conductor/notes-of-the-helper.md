# Issues__Send #224, first row: the rest. Notes on meta.patch

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../cl-2.send.conductor/next-step/README.md) · and 4 more
<!-- /nav -->

The patch is for send-244-join at b863947c7 and holds only sources (`git diff -- ':!www' ':!website/pages/use-cases'`): 14 files, 53 KB. It applies cleanly to a fresh checkout of origin/send-244-join (`git apply --check`). Run `python3 tools/build.py` after applying it to write www/.

## One decision that differs from the brief: microdata, not JSON-LD

The brief asks for JSON-LD and says that cg-2.send.conductor added JSON-LD to the five short answers. That is not what is in the tree: cg-2 marked up the breadcrumb of the five short answers as **microdata** (`itemscope itemtype="https://schema.org/BreadcrumbList"`, tools/sitekit.py `breadcrumbs()`), and said why on the issue: "No script". JSON-LD is a `<script>` in the page. The gate's `pin()` allows exactly one inline script on a page with a policy, and it must be our own files ("the script in the page is not the files that it is made of"). JSON-LD would need that rule widened, and cl-2.send.conductor wrote on the issue that the rule "protects a lot". The brief also says never to weaken an existing check. So I reused the pattern the site already has: the data for search engines is **microdata** of schema.org, of the types the brief names (FAQPage, HowTo, WebPage). Search engines read both forms.

The gate still checks JSON-LD: if a page ever carries `<script type="application/ld+json">`, it must parse as JSON, have a schema.org `@type` we use, and name the page. The fixture "broken JSON-LD" tests that path. (On a page with a policy, `pin()` refuses it first in any case.)

## What changed, file by file

- **tools/search.py** (new). The rules, in one place, for the build and the gate.
  - `data(page, url, host)`: the data for search engines of a page that answers a question or shows steps, made at build time from the words of the page itself, in its own language, just before `</main>`. One `<div class="sg-data" itemscope ...>` holding `<link itemprop="url">` (the canonical address) and `<meta itemprop>` values: name (the page's h1), description (the page's own meta description), and:
    - a short answer with a "The steps" list (`/answers/<x>/`, its h2 id starts `the-steps`, which stays English in Portuguese): **HowTo**, one HowToStep for each item of that list;
    - any other short answer: **FAQPage** with one Question (its h1) and its answer (the first paragraph, the answer that comes first);
    - a use case with its "Questions" section (`section#help`, `<details><summary>`): **FAQPage**, one Question for each;
    - any other page of SCOPE (Learn, the lists, the two secret use cases with no questions): **WebPage**.
  - `problems(www)`: the gate's rules (below), and a parser for microdata (`Items`) and JSON-LD (`ld`).
  - SCOPE, SHORTEST/LONGEST and EXEMPT, each with its reason in a comment.
- **tools/check.py**: item 20 in the list at the top; a new step `search()` that runs `search.problems()`, called in `run()` right after `previews()`; and `python3 tools/check.py --search [folder]`, the step alone on www/ or any folder built like it (as `--tripwire` does).
- **tools/sitekit.py**: `build()` puts the data in each page of SCOPE, English and Portuguese, after the Portuguese pages are written, so that each language's data is made of its own words. `sitemap()` no longer lists the Portuguese twin of a page with `index: no` (it listed /pt/login/ and /pt/login/drive/, which say noindex).
- **tools/storyboards.py**: the shelf's description is `description` of series.json when there is one (the blurb, 326 characters, stays on the page); /storyboards/all/ has the words of its own lead as its description (it had 47 characters).
- **website/storyboards/series.json**: a `description`, from the words of the blurb.
- **website/pages/articles/*.md** (5): a `description` line, from the words of each article's summary. The summary itself (220 to 360 words, the newsroom's format) is unchanged and still stands on the page; `collect()` already took `description` before `summary`.
- **website/lang/pt/tools-uuid.json, use-pricing.json**: the Portuguese of two descriptions, a few words shorter (265 to 245, and 256 to 243 characters), the same facts ("no teu navegador", "O que planeamos está mais abaixo"). European Portuguese.
- **tests/test_search.mjs** (new): see Tests.
- **README.md**: one bullet, "What a search engine reads".

Nothing was edited by hand in www/. `node tools/use-cases/pages.mjs` rewrote its 14 pages with no change, so no generated page is in the patch.

## The gate's new rules (tools/search.py `problems()`)

Every .html under www/:
1. has exactly one non-empty `<title>`.

Every page that a search engine may show (not exempt, no noindex):
2. a meta description, not empty, 50 to 250 characters;
3. a title and a description that no other page of its language has;
4. `<link rel="canonical">` to its own https://send.sgit.ai address, and og:url the same when it is there;
5. a place in sitemap.xml;
6. for a page in both languages (`whole` in website/lang/pages.json): hreflang links for en and pt with the right addresses, on both twins, and both pages exist; a page in one language has no hreflang links;
7. any JSON-LD parses, has a schema.org type we use, and names the page; any microdata item has a schema.org type;
8. a page of SCOPE (`/answers/`, `/use-cases/`, `/learn/`, in each language) has exactly one item of FAQPage, HowTo or WebPage, whose name is its h1, whose description is its own, whose url is its canonical address; a FAQPage has Questions with answers, a HowTo has HowToSteps; and every question, answer and step stands word for word in the visible text of the page's main part, so the data says nothing that the page does not.

Every exempt or noindex page:
9. a page with noindex must be on EXEMPT; a page on EXEMPT must say noindex; neither may be in sitemap.xml.

### Why 50 to 250 characters

Search engines show about the first 155 characters and cut the rest, so those carry the sense, but that cut is not a fault. Under 50 a description says too little to choose a page by (one page had 47). Over 250 it is a paragraph, not a summary (the articles had 976 to 1,382; the storyboards shelf 326). The tool and app pages need about 200 in English and their Portuguese is about a tenth longer (up to 247), so 250 holds every page that says what it is in one or two sentences. A bound of 160 would have failed 88 pages, most of them words that Dinis has already read.

## The exempt list (EXEMPT in tools/search.py), with reasons

Matched by the start of the address, in any language. Each must say noindex and stay out of the site map; the gate checks both.

| Address | Reason |
|---|---|
| /404.html | it is what a missing address gets: it has no address of its own |
| /admin/ | the team's own pages |
| /designs/ | drafts of the home page to try; the home page itself is the one to find |
| /feedback/ | it works only on a device that was set up for feedback with its reader's picture |
| /google/ | the Google sign-in window comes back here, and it closes at once |
| /login/ (and /pt/login/) | the user area shows what a person keeps in this browser, and nothing to find |
| /tools/heic-test/ | a page to measure a phone with, and not a tool for people |

Not on the list because they are not .html pages: the counting frames /count/*.htm (each already says noindex, made by `count_frame()`). There are no redirect pages in www/.

## Pages repaired: 74 failures on 74 pages

Before the repairs, `python3 tools/check.py --search` on the www/ of origin/send-244-join gave 74 failures (p224/search-before.txt). After: none.

- **63 pages given their data for search engines** (all generated from the page's own words): 6 short answers and their list, 14 use cases and their list, 12 pages of Learn, in English, and their 31 Portuguese twins (Learn's "Who found what" is in English only). By type, over the whole site: FAQPage 22, HowTo 6, WebPage 35.
- **9 descriptions out of bounds**: 5 articles (976 to 1,382 characters), /storyboards/ (326), /storyboards/all/ (47), /pt/tools/uuid/ (265), /pt/use/pricing/ (256).
- **2 noindex pages in the site map**: /pt/login/ and /pt/login/drive/.

No page had a missing or shared title, a missing or shared description, a wrong canonical address or a missing hreflang link: those rules now hold what was already true.

## Tests

tests/test_search.mjs, `node --test tests/test_search.mjs`, no browser, 14 tests:
- on www/: the gate step finds nothing; every page of the site map has a title and a description of its own in its language, 50 to 250 characters, its own canonical address and no noindex; every page in two languages names both, on both; the noindex pages are in the site map in no language; every short answer, use case and page of Learn has one item of data, whose name is its h1, whose url is its own, and whose every text stands on the page (at least 60 pages, at least 10 FAQPage, 3 HowTo and 10 WebPage).
- fixtures (small folders built like www/, run through `python3 tools/check.py --search <folder>`): a good fixture passes; it fails for **a missing title**, **a duplicate description**, a description too short, **a missing canonical address**, **JSON-LD that is not JSON**, JSON-LD that names another page, a page of SCOPE with no data, data that says what the page does not (and the same data with the page's own words passes), a noindex page not on EXEMPT, an exempt page in the site map, and an exempt page with no noindex.

**The new checks fail before the repairs:** with only tools/search.py, tools/check.py and tests/test_search.mjs copied into a fresh checkout of origin/send-244-join (its www/ as committed), test_search gave `# pass 10 # fail 4` (p224/test-before.txt): the gate test, the site map test (the description lengths), the noindex test and the data test failed; the fixture tests passed, as they should.

## Checks, each with its result line

Run in (a local folder), one test file at a time, `--test-concurrency=1`, `NODE_OPTIONS=--max-old-space-size=2048`, SEND_API and AXE as given.

- `node tools/use-cases/pages.mjs`: `14 pages written`, no change to website/pages/use-cases
- `python3 tools/build.py`: `built 128 pages into www/`
- `python3 tools/build.py --check`: `www/ is what the build writes`
- `python3 tools/check.py`: `gate: PASSED (0 failure(s), 36 advisory)` (the same 36 advisories as before)
- `python3 tools/good.py . --limits tools/limits.json`: exit 0, every line `ok`
- test_lang: `# pass 28 # fail 0 # skipped 0`
- test_lang_links: `# pass 3 # fail 0 # skipped 0`
- test_pages: `# pass 7 # fail 0 # skipped 0`
- test_cases: `# pass 23 # fail 0 # skipped 0`
- test_home: `# pass 82 # fail 0 # skipped 0`
- test_search (new): `# pass 14 # fail 0 # skipped 0`
- also test_answers (the short answers and their breadcrumb): `# pass 5 # fail 0 # skipped 0`
- test_storyboards: **not run**. It needs a checkout of the storyboards kit (STORYBOARDS_API), which is not on this machine, and it fails with "Nothing was tested". The build's own storyboard checks (`problems()` in tools/storyboards.py) passed in every build.

**The gate's time:** 45.5 s before, 42.0 s and 41.1 s after (two runs; the difference is noise). The new step alone takes about 0.6 s over all 187 pages.

## What was not done

- **JSON-LD** as such: microdata instead, for the reason at the top. If Dinis wants JSON-LD, `pin()` needs a decision first; the gate's JSON-LD check is ready for it.
- The other rows of #224: registering with the search engines (needs Dinis), and a link checked in five real chat apps.
- The bound is not 160 characters: 88 descriptions run past it. A shorter description for those would be a writing task for words that Dinis reads, not for a gate.
- The new article `description` lines and the series.json `description` add one field to formats that other sites import (the newsroom, storyboards.sgit.ai). Both already tolerate fields they do not know as far as this repository shows, but I did not check those importers.
- Not checked: how a search engine's own testing tool reads the microdata (no network to it from here). The markup follows schema.org and is valid HTML as far as the site's tests read it.
