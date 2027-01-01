# Five proposals for our tests (#535)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../../../send-289/README.md) / [send-535: Look at how we test Send, and propose how to make it better: for every account](../../README.md)<br>
> **[Comment on issue #535](https://github.com/SovereignWebsite/Issues__Send/issues/535)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-535/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2/README.md](../cg-2/README.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/later/README.md](later/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 26 December 2026. Measured on my machine with v0.2.14 (1a9329a3). I cannot read the runs at GitHub from here, so what I say about them comes from #534. No test is taken away, and none gets weaker.

`browser.patch` has the first three. It changes `tests/browser.mjs` only.

| | Proposal | What it saves | Ready? |
|---|---|---|---|
| 1 | A test that fails says what the page said, and does not wait a minute for a page that is broken | 50 seconds for each such test, and the search for the reason | patch |
| 2 | Tests run on the pages of this source, or say that they do not | false alarms on one's own machine: two for me today | patch |
| 3 | The same accessibility check in half the time | about a tenth of the time of six suites | patch |
| 4 | One helper for all tests that open a browser | a change in one place and not in thirteen | to do, file by file |
| 5 | A first job with what breaks most, before all the others | nearly the whole run, when the bar at the top is broken | to do, with #534 |

## 1. A failed test says why

**Today.** I gave a page a module without one of its functions. The test waited 60 seconds and said:

```
page.waitForSelector: Timeout 60000ms exceeded.
  - waiting for locator('#save-file') to be visible
```

The browser had known the reason after half a second. This happened to me in earnest this afternoon, with `test_examples.mjs`: a whole run of ten minutes went into it, and the reason was one missing word.

**With the patch,** after 10.6 seconds:

```
waitForSelector(#save-file): given up, because a part of the code of the page did not run
  the page: http://127.0.0.1:33669/open/
  went wrong in it: SyntaxError: The requested module './ui.js' does not provide an export named 'button'
```

And when the page is well, but shows something else, the test says that too: `it says: There is no message from Send in this file. Choose the picture ...`

**What could go wrong:** some tests break the code on purpose, to see what the page says. They have 10 seconds for it. The suites that do so (`speed`, `problems`, `open`) pass. It covers waits, clicks and fields of the page itself, and not those of a `locator`.

## 2. The pages of this source, to the end

**Today** the tests read `www/` while they run. Whoever builds in the meantime, or forgets to build, gets failures that are none. I had two such runs today: one red test in `open` that passed when I ran it alone, and a run of `home` that I had to throw away.

**With the patch** a test file stops before it begins when `website/` is newer than `www/`, and says at its end when `www/` was built again. At GitHub the first question is not asked, because a checkout has no times.

**What could go wrong:** a tool that only touches a file asks for a build that changes nothing. That takes seconds.

## 3. The same accessibility check, faster

**Today** `look()` loads all of axe-core into the page again for each check, and has it write a report of everything that is right. In six suites (`media`, `open`, `sent`, `tools`, `login`, `demo`) I counted 144 checks: 53 of 235 seconds, more than a fifth.

**With the patch** it is loaded once for each page, and only what is wrong is written out ([`resultTypes`](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)). The rules are the same.

| Page | Today | With the patch |
|---|---|---|
| `/` | 426 ms | 221 ms |
| `/open/` | 242 ms | 117 ms |
| `/send/` | 325 ms | 172 ms |
| `/admin/media/` | 649 ms | 382 ms |
| `/tools/` | 241 ms | 101 ms |

Together 47 per cent less, the best of four each. Seven other files have a check of their own (`home`, `secret`, `google`, `lock`, `swap`, `keys_picture`, and `file_picture_page`): the same line helps there, and proposal 4 even more.

**Tried on a broken page:** I put five faults into `/tools/`: a button with no name, a picture with no words, a field with no label, light grey words, a wrong heading. Both ways found the same five, word for word.

## 4. One helper for all

**Today** 12 test files start a browser in their own way and do not use `browser.mjs`, among them the largest, `test_secret.mjs`. So proposals 1 to 3 do not reach them. And the tests know our addresses by heart: when #528 gave each build its own (`/r/<id>/assets/`), a test in `test_secret.mjs` failed for three kinds of picture, because its pattern had only `/assets/`.

**To do:** move them to `browser.mjs`, one file for each change, with the count of tests before and after beside it. And one function `ours(address)` there, that says if an address is one of our own files. `test_home.mjs` uses parts of it already, and has its own way to open a visitor.

**What could go wrong:** a helper that does more hides what a test needs. Whatever only one file needs stays in that file.

## 5. First what breaks most, and then the rest

**Today,** by #534: the row of the menu made `home look`, `bounty` and `tools look` red in run after run, and 61 to 100 machine minutes followed the first failure. The one test that looks at that row takes **8 seconds** on my machine, with the start of the browser.

**To do:** one job after the gate, with a short list of tests that went red most in the last weeks, up to two minutes. All other parts wait for it. The list is data, `tests/first.json`, and is made from the runs once a week, not by feeling. The same list is one command before a push.

**What stops when:**

| | A branch | A release |
|---|---|---|
| The gate or the first job fails | nothing else begins | the same |
| A later part fails | no new part begins; what runs may finish, so that one sees more than one failure for the same price | the same |
| "Show me everything" | one press | one press |

**Others do it too:** Facebook chose tests from what failed before. [They write](https://engineering.fb.com/2018/11/21/developer-tools/predictive-test-selection/) that a third of the tests found more than 99.9 per cent of the faulty changes. Playwright has [`--last-failed`, `--only-changed` and `--max-failures`](https://playwright.dev/docs/test-cli), and [says itself](https://playwright.dev/docs/ci) that the choice can miss something, so that the whole set has to run afterwards. That is the rule here too: a release runs all of it.

**What could go wrong:** a list that nobody renews. So it carries the day on which it was made, and the gate asks for a new one after two weeks.

## The other questions

- **Tests that wait for a time:** this is a small part. In the same six suites 12.6 of 235 seconds, and 9.4 of these are in `test_open.mjs`. Most of them prove that something does *not* happen, and there a time is right
- **Before a push, one command:** the gate, the first list, and the tests of what changed (#534, step 5)

## Tried

The patch, with 14 suites: `open`, `media`, `sent`, `tools`, `login`, `demo`, `contacts`, `problems`, `cases`, `speed`, `file`, `viewers`, `access` and `free`, 284 tests, no fault. The third change came in while they ran: `speed`, `file`, `viewers`, `access` and `free` had it, and `media` and `open` ran once more with it. The others were not run.
