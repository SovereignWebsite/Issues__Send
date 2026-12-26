# 63: The four modes and their features, as one data file

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-63**<br>
> **[Comment on issue #63](https://github.com/SovereignWebsite/Issues__Send/issues/63)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-63/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** website/data/modes.json was added in v0.1.33. See also https://send.sgit.ai/versions/.

**All modes.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

One file, `website/data/modes.json`, that says for each mode what it needs, what it keeps and where, and which features are on or off. Each feature that is off says why, in words a user can read. The app, the product page and the tests all read this file, so they cannot disagree.

## Where to start

- The table in [send-62](../send-62/) is the first content.
- `website/data/features.json` in [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send) already lists the features and their state. Use the same names.

## Done when

- [ ] `website/data/modes.json` exists with the four modes and every row of the table in [send-62](../send-62/)
- [ ] Every feature that is off has a reason
- [ ] `python3 tools/check.py` fails if a mode misses a feature, or a feature has no name in the list
- [ ] It arrives as one pull request to `dev`, with a browser test

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Mark them as ready").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Changing the app. That is [send-64](../send-64/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
