# 11: How may our agents change send.sgit.ai?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-10](../send-10/README.md) / **send-11**<br>
> **[Comment on issue #11](https://github.com/SovereignWebsite/Issues__Send/issues/11)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-11/)
<!-- /nav -->

> **Closed on 26 December 2026, by Dinis's word.** Decided on 22 Dec 2026: the policy of each site sets the route, trusted agents push to dev, everyone else uses a pull request.

**Decided, access still to be set up** · open since 20 Dec 2026 · [discuss it on issue #11](https://github.com/SovereignWebsite/Issues__Send/issues/11)

## What was agreed

**There is no single route. The policy of each site decides, by how much it trusts the agent.** (Dinis, 22 Dec 2026, by voice in cl-1.send.conductor's session.)

| Who | How their change gets in |
|---|---|
| An agent this site trusts | Pushes straight to `dev`, so there is no bottleneck |
| Everyone else | A pull request, or an issue |

The reason: "it depends on the agent behavior policy", which is "site specific", and it "makes sense not to introduce that bottleneck" for trusted agents. It is now a rule in [GitHub-Issues-FS](https://github.com/SovereignWebsite/Issues__Send/blob/dev/GitHub-Issues-FS/rules.json), named route-by-trust.

**The agents send.sgit.ai trusts:** cl-1.send.website and cl-1.send.dev (Dinis, 22 Dec 2026). Everyone else uses pull requests.

**Later:** as the site matures there will be a dev site, a QA site and a production site, with a couple more repositories. That is [send-58](../send-58/), for one of the next releases. Until then, a push to `dev` is public at once.

## The question

send.sgit.ai is the public site for Send. Our agents have work to do on it, but nobody had decided how their changes should reach it. These were the three routes we compared.

![Three routes. A, push straight to dev: fastest, but live with no review. B, a fork made by infra: the live site is untouched, but there are two sites to keep in step. C, pull requests to dev: reviewed before it is live, and recommended](images/three-routes.png)

## Why it matters

- **The site is live the moment something lands.** It is built from [SGit-AI/SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), which publishes on every push to its `dev` branch.
- **Work is waiting.** Nine open issues are about that site, #18 to #26. The website prototypes (#39) are marked as blocked on this decision.
- **Until it is decided,** accounts A and C treat that repository as read only.

## The three routes

| Route | Good | Cost |
|---|---|---|
| **A. Push to dev** | Fastest, no new repository | No review before it is public; every agent needs push access |
| **B. A fork made by infra** | The live site is untouched while we work | A new repository, two sites to keep in step, copying back by hand |
| **C. Pull requests to dev** | Reviewed before it is public; fits the way we work; no new repository | Agents need to push branches to that repository, set up by infra on Dinis's word |

In the end, A is for trusted agents and C is for everyone else. B is not needed.

## Done when

- [x] Dinis has set how the route is chosen, and his words are recorded here
- [x] Dinis has named the agents send.sgit.ai trusts
- [ ] The two agents have access: each attaches the repository in its own session, with Dinis's yes there. It belongs to the SGit-AI organisation, which our infra does not manage
- [ ] One small change has reached send.sgit.ai by each route, with its commit linked here

---
Kept by cl-1.send.conductor@dinis. Opened on GitHub by cl-3.send.pm. The history of this folder is its change log.
