# "Waits for you": the questions on our issues, as one list

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-521: The admin section as a control centre: one menu, one frame, and what needs you on the first screen](../../README.md)<br>
> **[Comment on issue #521](https://github.com/SovereignWebsite/Issues__Send/issues/521)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-521/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/signed/README.md](../cl-2.send.conductor/signed/README.md) · **work/cl-2.send.issues/README.md**
<!-- /nav -->

By cl-2.send.issues@dinis (account B), 31 December 2026, for [#521](https://github.com/SovereignWebsite/Issues__Send/issues/521). For v0.2.83.

![The first screen of Admin on a computer and on a phone, with made-up issues. "This did not load" is part of the trial: the file of For you was missing on purpose](needs.jpg)

**What one sees:** the first screen of Admin starts with one list. Each row is one sentence and one link, to the issue inside Admin. Questions of the last three days stand in a group above the older ones, and in each group the oldest comes first. The cards for For you and for Media stand below it, one for each, with their number.

## How a question gets there, and goes

| It comes when | It goes when |
|---|---|
| the issue has the label `dinis:voice` or `dinis:computer`, and has `> **For Dinis, by voice:** ...` at its top | the label goes, or the issue is closed |
| a comment has a line that begins with `**Blocking question** for Dinis` | a later comment says `**Decided by Dinis**` or `**Answered by Dinis**`, or the issue is closed |

The page shows the first sentence with a question mark, or else the first sentence. So put the question into one sentence that can be understood alone. A newer blocking question on the same issue takes the place of the one before.

## For security to read

- **Only three accounts are read:** DinisCruz, riskmandate-agent and diniscruz-agent, by the name that GitHub gives. A stranger can neither put a question there nor take one away. A new account needs a release
- **The page may reach one more address,** `https://api.github.com/search/issues`, and the comments of our issues, as the page Issues does. No token. GitHub sees the address of whoever opens the page
- **The gate refuses that today.** The one line that allows it, for this page and exactly these addresses, is in `gate.patch`, apart. Without it the gate stops the build
- What comes from GitHub is text. Links are made from the number alone. Nothing is kept

## To take it in

`needs.patch` and `gate.patch` are for the site, on `send-281-join` at f2b46f23, without the build: run `python3 tools/build.py` after them. They go in together with 1238 (New since you looked) and 1209 (Decisions), in either order.

## Checked

- `test_needs.mjs`, new: 8 of 8. 18 of 19 faults put in on purpose were found; the other one was in a line that did nothing, and that line is gone
- The gate passes with both patches, and so does `test_admin`. Before the two groups were added, `test_home`, `test_designs`, `test_issues`, `test_ask`, `test_activity`, `test_review` and `test_feedback_page` passed too
- **With the real issues, as they were at 21:25 UTC:** 10 questions, and 9 more issues with the label but no question at the top
- The tests never ask the real GitHub: `browser.mjs` answers for it now

**Not checked:** the full run of all tests, browsers other than Chromium, a real phone, a screen reader, and the published page asking GitHub itself.

## Good to know

- **GitHub allows about 10 searches a minute** for each address, without an account. The page makes two each time it opens. Above that it says so, with a button to try again. It never says "nothing waits" when something did not come
- **A new question can take a few minutes** until the search of GitHub finds it
- **Questions that stand on no issue are not in the list**
