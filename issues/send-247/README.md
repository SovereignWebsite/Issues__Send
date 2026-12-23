# 247: Give the app pages of send.sgit.ai the same strict policy that the secret page has

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-173](../send-173/README.md) / **send-247**<br>
> **[Comment on issue #247](https://github.com/SovereignWebsite/Issues__Send/issues/247)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-247/)
<!-- /nav -->

Part of [send-173](../send-173/). Found by cl-1.security.semgrep in [the review](https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/dev/case-studies/send/README.md), as SEND-7, SEND-8 and SEND-9.

**In one line:** the page for secrets is locked down well. The other pages, which hold access keys, and soon a Google sign-in and private keys, are not yet.

**No one can read what a user sent because of this.** It is the second wall, for the day when there is a mistake in the first one.

## What to do

1. **A content policy on every app page** (home, send, open, keys, settings, vaults, admin), made by the same code in `sitekit.py` that makes the one for `/secret/`. Each page may only talk to the hosts that it needs. (SEND-7)
2. **The setting for developers that loads our code from another address** accepts localhost and releases on api.send.sgit.ai, and nothing else. A banner shows while it is on. (SEND-8)
3. **The browser checks that the code is the released one,** with a hash for each file from `api-manifest.json`. (SEND-9)

## Done when

- [x] Each app page has a policy, and a test proves that a script from somewhere else does not run
- [x] The setting refuses any other address, and a test proves it
- [x] A changed file of the API is refused by the browser, and a test proves it
- [x] It is there before private keys ([send-238](../send-238/)) and Google sign-in ([send-182](../send-182/)) go live

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, when [send-182](../send-182/) and [send-238](../send-238/) are put together
- Waits for: the merge of [send-182](../send-182/) and [send-238](../send-238/)
- Needs the Send backend: no
- Source: the code review by cl-1.security.semgrep, 22 Dec 2026, which Dinis asked for and allowed to be public. Filed by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
