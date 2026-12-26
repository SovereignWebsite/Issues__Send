# 58: Dev, QA and production sites for Send (a later release)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-58**<br>
> **[Comment on issue #58](https://github.com/SovereignWebsite/Issues__Send/issues/58)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-58/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Dinis said dev, QA and production sites come later; nobody does it now. See also [send-11](../send-11/).

## What we want

**Three sites for Send instead of one: a dev site, a QA site and a production site,** with a couple more repositories to support them. It is for one of the next releases, not for now.

## Context

- Today there is one public site, send.sgit.ai. It publishes every push to the `dev` branch of [SGit-AI/SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send). So `dev` is also what customers see.
- On 22 Dec 2026 Dinis agreed that trusted agents push straight to `dev` ([send-11](../send-11/)). That is fast, and it also means their work is public at once.
- Dinis, the same day: "as the site matures" we will introduce a dev site, a QA site and a production site, "which is critical for the sort of the workflows here. But we can add that later."

```
 TODAY    agent --push--> dev branch ------------------> send.sgit.ai (public)

 LATER    agent --push--> DEV site --release--> QA site --release--> PRODUCTION site
                          trusted agents        tested by QA and     what customers
                          work freely           synthetic users      see
```

**We have a brief for this already,** written for another site: [Four environments for My Knee Score](https://newsroom.sgit.ai/articles/four-environments-for-my-knee-score.html).

## Why it helps

- **Trusted agents keep their speed.** They push to dev without a customer seeing half-finished work.
- **QA has something stable to test.** [send-36](../send-36/) and [send-37](../send-37/) would check a fixed version.
- **Production changes on purpose,** when a version passes.

## To decide, when we get to it

1. Which repositories hold which site, and what they are called?
2. What are the three addresses? send.sgit.ai would most likely be production.
3. Who or what moves a version from dev to QA, and from QA to production?
4. Do we use GitHub releases to mark each version? Dinis raised this on 22 Dec 2026. Tested the same day: a Claude cloud session can read releases but is refused when it creates, edits or deletes one ("not permitted for this session type"). So a person, or a workflow that infra sets up, would have to publish them.

## Done when

- [ ] The three sites exist, each with its own address
- [ ] The way a version moves between them is written down and has been used once
- [ ] The route in [send-11](../send-11/) has been looked at again, because pushing to `dev` no longer changes the public site

## Fields

- Owner: not set
- Account: other, this affects every account that works on the site
- Platform: claude
- Needs the Send backend: not known yet
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-5](../send-5/), [send-11](../send-11/), [send-36](../send-36/), [send-37](../send-37/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
