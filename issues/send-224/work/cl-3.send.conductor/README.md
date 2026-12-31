# #224, the rest of row 1: every page has its own title, description and data for search engines, and the gate fails when one is missing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../cl-2.send.conductor/next-step/README.md) · and 4 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026. A patch for send-244-join (b863947c7), with tests. Rows 3 and 4 (registering with search engines, real chat apps) are not part of it.

`meta.patch`: 14 files, about 53 KB, sources only.

## What the gate now holds (a new step, `search()`, about 0.6 s)

For every page that search engines may show:
- a title of its own, not used by another page of the same language;
- a description of its own, 50 to 250 characters (search engines cut at about 155, but a cut is not a fault; 160 would fail 88 pages whose words are already read);
- a canonical address that is its own https://send.sgit.ai address, with og:url the same;
- a place in sitemap.xml;
- for a page in English and Portuguese, the hreflang links both ways (tools/lang.py already writes them);
- on a page that answers a question or shows steps, exactly one data item for search engines, whose name, description and address are the page's, and whose words the page shows.

A short exempt list stands in the gate, each with its reason, and each such page must say noindex and stay out of the site map: 404, admin, designs, feedback, google, login, the HEIC test page.

## Microdata, not JSON-LD

The data is schema.org microdata (FAQPage, HowTo, WebPage), the pattern the site already uses for its breadcrumbs. JSON-LD is a `<script>`, and the gate allows only one inline script, ours, on a page with a policy; JSON-LD would mean making that rule wider, which is not mine to decide. If JSON-LD is wanted, that rule needs a decision first. The gate still checks JSON-LD where a page carries some.

## Pages repaired: 74 failures before, none after

- 63 pages got their data (32 English, 31 Portuguese), made by the build from each page's own words in its own language: a short answer with steps becomes a HowTo, another short answer a FAQPage, a use case with questions a FAQPage, the learn pages and lists a WebPage.
- 9 descriptions out of bounds: 5 articles (a `description:` line from their own summaries), the storyboards shelf and /storyboards/all/, and 2 Portuguese pages (a few words shorter, the same facts).
- 2 noindex pages (/pt/login/ and /pt/login/drive/) were in the site map.
- No page had a missing or duplicate title or description, or a wrong canonical address.

## Tests

`tests/test_search.mjs` (14): all of www/, and fixtures that must fail: a missing title, a duplicate description, a short description, a missing canonical, JSON-LD that is not JSON, JSON-LD naming another page, missing data, data with words the page does not have, three noindex cases; a good fixture passes. Before the repairs: 4 of its tests failed, and the gate step alone gave 74 failures.

## Checked

**On a clean send-244-join by me:**
- pages.mjs: unchanged.
- build: 128 pages.
- gate: PASSED (36 advisory, as before).
- test_search: 14 of 14.
- test_lang: 28 of 28.

**By the helper:**
- build.py --check: ok.
- good.py: all ok.
- test_lang_links: 3 of 3.
- test_pages: 7 of 7.
- test_cases: 23 of 23.
- test_home: 82 of 82.
- test_answers: 5 of 5.

The gate took 45 s before and 41 to 42 s after.

**Not checked:** test_storyboards (needs the storyboards kit); whether the newsroom and storyboards.sgit.ai importers accept the new `description` field; a search engine's own testing tool.

## Cost

Helper runs 1 (230,799 tokens). CI minutes: the weigh check only.
