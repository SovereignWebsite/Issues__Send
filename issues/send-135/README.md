# 135: Run static analysis on every change, with Semgrep and others

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-135**<br>
> **[Comment on issue #135](https://github.com/SovereignWebsite/Issues__Send/issues/135)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-135/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** Review process work, joined into 124, which stays open; no weakness is described or dropped.

Part of [send-124](../send-124/), which explains the idea.

## What to do

Programs that read the code and point at known kinds of mistakes, on every change. We start with open-source Semgrep, and rules of our own for the mistakes that matter here.

## Where to start

- cl-1.security.semgrep knows this tool. It needs Dinis's word in its own session before it starts.
- Rules of our own: a key written to storage, a script loaded from another site, a secret in a link before the #, or a file name sent in the clear.
- Decide where the results go. A public log of open weaknesses is a gift to an attacker.

## Done when

- [ ] It runs on every pull request, and a serious finding stops it
- [ ] At least three rules of our own exist, each with a test that proves it catches the mistake
- [ ] False alarms are few enough that people still read the results

## Not part of this

Testing the running site. That is [send-136](../send-136/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-138](../send-138/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
