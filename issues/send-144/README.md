# 144: Use the same release on several sites: Send, the examples, and one more

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-144**<br>
> **[Comment on issue #144](https://github.com/SovereignWebsite/Issues__Send/issues/144)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-144/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** One release on several sites: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

send.sgit.ai, all the examples and any other site of ours load the same code from the API folders in [send-150](../send-150/). Nobody keeps a copy that they change.

## Where to start

- The rule exists: [Versioned API sites](https://newsroom.sgit.ai/articles/versioned-api-sites.html). A release is a full copy, it is never edited, and it lists a fingerprint of every file.
- That article found two gaps after a month: pages that described a release were wrong, and one site had moved on without making a new release. Plan for both.
- **A site that handles keys should name a version, and not use `latest` from another address.** Otherwise a change of ours reaches its users before anyone there has looked. [Our own advice](https://api.send.sgit.ai/docs/hosting/) is to copy the release into the site, and check the fingerprints.
- The newsroom's meter shows both sides: it is shared, and 9 of the 74 files in the newsroom's copy had changed after a month. A program has to catch that.

## Done when

- [ ] Two of our sites use the same release of one component
- [ ] A changed file in a release makes the check fail
- [ ] Moving a site to a newer release is one line and one pull request

## Not part of this

Private components of a customer. That is [send-145](../send-145/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-143](../send-143/), [send-142](../send-142/), [send-150](../send-150/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
