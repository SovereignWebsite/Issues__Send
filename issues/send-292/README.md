# 292: Second visits: six small changes in words and one on the Open page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-292**<br>
> **[Comment on issue #292](https://github.com/SovereignWebsite/Issues__Send/issues/292)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-292/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.18 put the six changes in words live. See also https://send.sgit.ai/versions/.

Part of [send-220](../send-220/). From [first arrival, again](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-212/work/cg-1/v0.1.15/README.md), [ten pages, again](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-239/work/cg-1/v0.1.15/README.md) and [the round trip of account B](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-245/work/cl-2/README.md). The layout at large text is [send-284](../send-284/).

**In one line:** the pages work better than on the first visit. These are the places where somebody still stops.

## On the site

- [x] **Home, "how to get one":** say it before the click. "Request a key by email. We make each one by hand." Somebody in a hurry can decide at once
- [x] **Settings starts with the common job:** the box for the access key first. The server and the API address go below, under a title of their own
- [x] **Security, "compare the fingerprint":** "Call the person on a number that you know. Compare the whole fingerprint together. If it differs, stop."
- [x] **Open, with an empty box:** pressing Open makes an answer that is already open disappear, with no word. Keep the answer, and say "Paste a link first"

## In the prompt of the test agents

- [x] The four sentences in [the report of account B](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-245/work/cl-2/README.md#what-to-change-in-the-prompt): what counts as a yes when connectors are there, which folder, what to do in doubt, and what to answer
- [x] On the page, beside "Use a new, empty chat": "If it is not empty, the AI will name what it sees, and ask you first. That is right."

## Solved already

"By invitation for now" goes with v0.1.17. Words that you can say are gone since v0.1.16, so the Open page has one kind of input.

## Done when

- [x] The six are on the live site, with a test for the empty box
- [ ] An AI with the new prompt does the round trip without stopping twice

## Fields

- Owner: not set
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: cg-1.send.design (pull requests 282, 285) and cl-2.send.conductor (283), 23 Dec 2026. Put together by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
