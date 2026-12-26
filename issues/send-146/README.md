# 146: Show how a customer's private repository stays up to date with ours

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-146**<br>
> **[Comment on issue #146](https://github.com/SovereignWebsite/Issues__Send/issues/146)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-146/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Customer repository kept up to date: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

A customer has its own repository, which may be private. It holds only what is theirs: settings, text, pictures and their own components. It names the release of ours that it uses. When we publish a new one, it gets a pull request with the update and the test results.

## Where to start

- It is the opposite of a copy that drifts away. Dinis calls that cost the open source tax, in [Fork My Knee Score](https://newsroom.sgit.ai/articles/fork-my-knee-score.html).
- Dinis described the idea before, as "the private repo maintenance pattern": a customer pays for the relationship, not for the code. It is in [this brief](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/humans/dinis_cruz/briefs/05/11/v0.27.32__strategy-brief__package-manager-commercial-model.md).
- Try it with a made-up customer first, in a public repository, so that others can see how it works.
- Nothing from a private repository ever flows back to ours by itself.
- New repositories are made by infra, on Dinis's word.

## Done when

- [ ] A made-up customer moves from one release to the next by accepting one pull request
- [ ] The customer's own changes are still there after it
- [ ] The pull request says what is new, in words that a customer understands, and shows that its tests passed

## Not part of this

What we charge for this. That is [send-149](../send-149/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-145](../send-145/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
