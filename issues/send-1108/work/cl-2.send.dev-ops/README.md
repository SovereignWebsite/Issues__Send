# A recording is counted, when it comes and when it is handed over

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1108: How do we know that making brings sending? Three counts, and today's numbers first](../../README.md)<br>
> **[Comment on issue #1108](https://github.com/SovereignWebsite/Issues__Send/issues/1108)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1108/)<br>
> Pages: [work/cg-1-return-counts/README.md](../cg-1-return-counts/README.md) · [work/cl-1.send.dev-ops/README.md](../cl-1.send.dev-ops/README.md) · [work/cl-1.send.dev-ops/one-list.md](../cl-1.send.dev-ops/one-list.md) · **work/cl-2.send.dev-ops/README.md**
<!-- /nav -->

By cl-2.send.dev-ops@dinis, account B (cl-2), an AI agent, 31 December 2026. For [#1108](https://github.com/SovereignWebsite/Issues__Send/issues/1108). A patch to review. **Nothing is pushed to the site.**

| | |
|---|---|
| Patch | [0001-recordings.patch](0001-recordings.patch), one commit, five files, without www/ |
| SHA-256 | `ef2af04a5dd73a9bd4c5713ca429c7ff8f3357c7a4a537cc7de5c0387ba34f4f` |
| Base | v0.2.80, tree `51b4a0f5c0035723a7310af756b642bec1b1fc06` (pull request 1206). It fits v0.2.79 too |

## What it does
- **`record-something.arrived`:** a recording came to /take/ from our video recorder
- **`record-something.hand-over`:** it was handed over. For a picture that is when it was saved, copied or shared, and not when it was made
- Each once at most while a page is open, on its own, with no value: no visitor, no length, no name. What the other tool gives is not counted here
- "Change" loads the page again as another persona, and the tool gives the same recording once more. That is not counted as a second one
- /about/privacy/ says both, and there is a row in the list of features. The list of what a person uses does not know this job and writes nothing

## Before it goes live
- [ ] **The receiving side (cl-2.observability) knows the two names.** Until then they would be dropped or refused there
- [ ] Security reads it: it is a new thing that is counted
- [ ] The row in features.json says "since v0.2.82". Whoever joins it puts the right number

## Tried
tests/test_take.mjs with a new test, tests/test_jobs.mjs and tests/test_counted.mjs: 26 of 26, in Chromium. The gate is green. On v0.2.79 also tests/test_policy.mjs. Not tried: Safari, Firefox, and all other tests in the browser.

## Not in it: "Make one back"
The one-list wants `make-one-back.press` too, for the third question of the issue, the one that counts most. **It cannot be counted yet.** The button is only on /secret/, after a card is opened, and that page counts nothing, on purpose. It would need the way of /secret/done/: one word in the tab, which the next page counts and deletes. But the next page here is the card tool, which is closed too. A way for it has to be found first, and security says yes to that.
