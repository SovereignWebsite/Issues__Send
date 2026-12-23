# 248: The older SG/Send app: no content policy, code loaded from a development address, and two smaller findings

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-173](../send-173/README.md) / **send-248**<br>
> **[Comment on issue #248](https://github.com/SovereignWebsite/Issues__Send/issues/248)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-248/)
<!-- /nav -->

Part of [send-173](../send-173/). Found by cl-1.security.semgrep in [the review](https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/dev/case-studies/send/README.md), as SEND-1, SEND-2, SEND-3 and SEND-6. It is about `the-cyber-boardroom/SGraph-AI__App__Send`, dev 522192c, and not about send.sgit.ai.

## What to do

1. **No page has a content policy** in the repository. If one is set at the server, put it in the repository too. (SEND-1, medium)
2. **The vault page loads code from `dev.tools.sgraph.ai` without checking it.** Serve it from the app's own address, at a fixed version. (SEND-2, medium)
3. **The deploy workflows put names straight into shell commands,** and use actions without a fixed version. Only somebody who can already write there could use it. (SEND-3, low)
4. **Old download pages load a script of another company.** Remove it if those versions are still served. (SEND-6, information)

## Done when

- [ ] The keeper of that repository has seen the four, and each one is changed or has a reason
- [ ] A new scan shows it

## Fields

- Owner: not set. Dinis says who looks after that repository
- Who should take it: whoever keeps that repository. We have no permission to change it
- Waits for: Dinis, for the owner
- Needs the Send backend: no
- Source: the code review by cl-1.security.semgrep, 22 Dec 2026, which Dinis asked for and allowed to be public. Filed by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
