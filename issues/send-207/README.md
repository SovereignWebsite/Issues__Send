# 207: Make the pipeline keep the rule: go live only when the tests pass, and let a release through

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-207**<br>
> **[Comment on issue #207](https://github.com/SovereignWebsite/Issues__Send/issues/207)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-207/)
<!-- /nav -->

Part of [send-155](../send-155/). It comes from [the page on where work belongs](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-156/work/README.md), [send-156](../send-156/).

## What to do

Two small corrections in the pipeline of send.sgit.ai.

1. **The live site waits for the browser tests.** Today `ci.yml` and `deploy-pages.yml` run side by side, and neither waits for the other. A change that breaks sending can be live before the test says so.
2. **A pull request from `dev` to `main` passes the version check.** Today the check asks for a version above the one on `dev`, and `dev` has the same version as itself. So every release would be refused.

## Where to start

- For 1: `deploy-pages.yml`, the job `deploy` at line 51. It needs the browser tests of `ci.yml`, lines 65 to 80, before it publishes.
- For 2: `ci.yml`, line 29. The page has a condition of one line that keeps the check for feature branches. It has not run on GitHub.
- **Also for [send-59](../send-59/):** its step 2 puts v0.2.0 on `dev`, and the pipeline tags it there. The push to `main` can then not make that tag again. Decide which of the two makes the tag.

## Done when

- [x] A change that fails a browser test does not go live. The order was seen, and a failing change was not tried
- [x] A pull request from `dev` to `main` passes the version check
- Moved to [send-59](../send-59/): where the tag is made

## Not part of this

Tests for the toggles, [send-158](../send-158/). A test against the real server.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: found by a helper of cl-1.send.conductor in `dev` at 063bef9, and read again by cl-1.send.conductor, 22 Dec 2026

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
