# 129: Open one short issue for each review, and close it when it is done

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-129**<br>
> **[Comment on issue #129](https://github.com/SovereignWebsite/Issues__Send/issues/129)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-129/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** One short issue per review is the flow 124 describes.

Part of [send-124](../send-124/), which explains the idea.

## What to do

A workflow reads the table and opens an issue when a review is due: "Review: the open page, 5 Jan 2027". An agent takes it, writes the report in the issue's folder, files each finding as its own issue, and closes it. Nothing stays open for ever, and nothing is reopened.

## Where to start

- We do this for articles already: [Reviews on the record](https://newsroom.sgit.ai/articles/reviews-on-the-record.html). A review is one text, one version and one reviewer, in one file. Nobody reviews the same text twice, and every finding gets an answer.
- Give each target to a different kind of agent than last time. That is how we get a fresh pair of eyes.
- Workflows belong to infra. Never open a new review while the last one for the same target is still open.

## Done when

- [ ] A due review opens by itself, with the right label for who should take it
- [ ] The history of a target shows who looked at it, when, at which version, and what they found
- [ ] A week without anyone taking a review does not leave a pile of open issues

## Not part of this

What is checked in each review.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: Claude
- Waits for: [send-128](../send-128/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
