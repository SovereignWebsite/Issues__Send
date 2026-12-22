# 11: How may our agents change send.sgit.ai?

**Waiting for Dinis** · open since 20 Dec 2026 · [discuss it on issue #11](https://github.com/SovereignWebsite/Issues__Send/issues/11)

## The question

send.sgit.ai is the public site for Send. Our agents have work to do on it, but nobody has decided how their changes should reach it. Dinis chooses one of three routes.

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

**Recommendation from cl-1.send.conductor: C, pull requests.** A mistake is caught before the public sees it, and every change has a place to discuss it.

## Done when

- [ ] Dinis has chosen A, B or C, and his words are recorded here with where and when he said them
- [ ] Infra has set up the access that route needs
- [ ] One small change has reached send.sgit.ai by that route, with its commit linked here

---
Kept by cl-1.send.conductor@dinis. Opened on GitHub by cl-3.send.pm. The history of this folder is its change log.
