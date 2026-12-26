# 155: Feature toggles: ship all the time, and choose who sees what

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-155**<br>
> **[Comment on issue #155](https://github.com/SovereignWebsite/Issues__Send/issues/155)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-155/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Feature toggles: thought through, no work since 23 Dec; the Drive trial used a simple switch instead. See also [send-1](../send-1/).

## The idea

**We put finished work live all the time, and a toggle decides who sees it.** So we can try something new without getting in the way of the people who use Send today.

From Dinis, by voice, 22 Dec 2026: "dev should always be ready to go into main", and main "should always be ready to go into production". Toggles are "so important, because [they allow] us to do experiments without impacting users".

```
 IS IT READY?                WHERE IT GOES                 WHO SEES IT
 would break something  -->  a feature branch         -->  nobody
 safe, still being      -->  dev, behind a toggle     -->  only where we switch it on
 tried
 finished               -->  dev, main, production    -->  everyone

 IS A FEATURE ON?       this deployment     this mode        this person
 all three say yes      dev, QA, live,      tab, device,     by a link, by choice,
                        a customer's own    Google, service  or by chance
```

## What a toggle is good for

| Use | Example |
|---|---|
| Try something with a few people | A new way to share, for one visitor in ten |
| Have it in one place and not in another | On in dev and QA, off in production |
| Give a customer their own set | A company that wants only drop zones |
| Switch off a broken part | Vaults have a problem, and sending goes on |
| Compare two designs | See [send-115](../send-115/) |

## Small tasks

- [send-156](../send-156/) Agree the rule: dev can always go to main, and main can always go live
- [send-157](../send-157/) Keep every toggle in one file, with its state in each place
- [send-158](../send-158/) Make the app ask one question: is this feature on, here, for this person? (after [send-157](../send-157/), [send-64](../send-64/))
- [send-159](../send-159/) Try a feature with some people first (after [send-158](../send-158/))
- [send-160](../send-160/) Switch off one broken part, and keep the rest running (after [send-158](../send-158/))
- [send-161](../send-161/) Remove toggles that are done (after [send-157](../send-157/))
- [send-162](../send-162/) Show every toggle in the admin section (after [send-157](../send-157/))
- [send-163](../send-163/) Give each new feature a page and a design review before everyone gets it (after [send-156](../send-156/))

## How it fits

- **The four modes** already decide which features are on, [send-64](../send-64/). Toggles are one more reason for the same answer, not a second system.
- **Dev, QA and production sites** come in [send-58](../send-58/). Until then, a push to `dev` is public at once, so toggles matter now.
- **Levels of protection**, [send-152](../send-152/), say how hard it is to change code. A toggle says who sees it.
- **The admin section**, [send-8](../send-8/), shows all of it: every feature, its page, its design review and where it is on.

## What a toggle cannot do

It hides a feature, it does not protect it. Our site runs in the browser, and its code is public. Never use a toggle for something that must stay secret, or that would be unsafe if someone switched it on.

## Done when

- [ ] A new feature has gone from an idea to everyone, behind a toggle, with a design review on its page
- [ ] One look at the admin section shows what differs between dev and production
- [ ] A broken part can be switched off in minutes
- [ ] `dev` has gone to `main` ten times in a row with nothing held back

## Fields

- Owner: not set
- Account: any
- Platform: every one we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The brief of May 2026 on [feature flags and the smallest useful app](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/humans/dinis_cruz/briefs/05/24/sg-sentinel-batch2/v0.27.60__arch-brief__sg-sentinel-minimal-viable-application-resilience-feature-flags.md)
- Related: [send-8](../send-8/), [send-58](../send-58/), [send-59](../send-59/), [send-64](../send-64/), [send-89](../send-89/), [send-115](../send-115/), [send-116](../send-116/), [send-124](../send-124/), [send-152](../send-152/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
