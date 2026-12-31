# 313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-313**<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cg-1-admin/README.md](work/cg-1-admin/README.md) · [work/cg-1-change-map/README.md](work/cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](work/cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](work/cg-1-join/README.md) · [work/cg-1-signals/README.md](work/cg-1-signals/README.md) · [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/example-v0.1.26.md](work/cl-2/example-v0.1.26.md)
<!-- /nav -->

> **Not used (31 Dec 2026):** read-code.mjs of PR [327](https://github.com/SovereignWebsite/Issues__Send/pull/327) was written for v0.1.26 and is not on the site; whether it still fits is not known, and nothing needs it now. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

> **Closed on 26 December 2026.** **An idea, kept.** A computed map from use case to code is an idea that nobody does now. See also [send-124](../send-124/).

Part of [send-124](../send-124/).

Dinis, 23 Dec 2026: "one of the coolest things we did in secrets that I would like to have here, especially on admin section ... those semantic graphs that basically connect the code all the way to the use case and all the way to the architecture ... multiple levels of abstraction of the architecture, so I can actually see and we can review and make sure that the complexity of the code is kept under control, and we [are] also able to visualize the code and start to spot sort of gaps in the quality of the code and gaps in the architecture."

```
 WHY     use case        "Send a password to somebody"
          |  is told by
 WHAT    story, rule     "The words that open it never travel with the picture"
          |  is done on
 WHERE   page, part      /use-cases/send-a-password/   the part "secret"
          |  runs
 HOW     module          secret.mjs --> strip.mjs --> send-secret.js (the API)
          |  has
         function        makeCard()     how long, how many ways through it, who calls it
          |  is held by
 PROOF   test            test_secret.mjs, "reading"
```

**Go up from a function and you see who needs it. Go down from a use case and you see what holds it up.** Where a line ends, something is missing: a use case with no test, a module that no use case needs.

## What is there already

- **[secrets.sgit.ai/review](https://secrets.sgit.ai/review/README.md)** has it for that site: stories, rules, flows, components, files, modules, 645 methods and 104 tests, read by programs, with a navigator to walk through it. The join between the design and the code is not computed there yet
- **[The brief behind it](https://sgit.ai/docs/briefs/code-review-graphs-in-the-repository.html)** says how the folder is built
- **Here:** both Send repositories have a folder `review/` since October, with the brief in it and nothing derived from the code
- **Lists to start from:** `website/data/features.json`, `use-cases.json`, `site.json` with the pages, and the tests

## Small tasks, one pull request each

1. **The code, read by a program:** each page, part, module, function and test of the site, and who uses whom. A parser does it, and never a model, so it gives the same result each time
2. **The top, written by an agent and agreed by a person:** use cases, stories, rules, and the parts of the architecture. Begin with the four use cases of [send-303](../send-303/)
3. **The join:** which story is held by which code and which test, and a number for how much is covered
4. **The page in Admin:** three levels to begin with (use cases, architecture, code). Choose one thing, and see only what it is connected to. Also as text, for agents and for people who cannot see the drawing
5. **What stands out:** the longest functions, the ones with the most ways through them, modules that know too many others, code that nothing uses, a use case with no test. Each with a link to the line
6. **For a change:** the same map for one pull request. Which use cases does it touch?

## Rules

1. **Nothing derived is edited by hand.** It is made again at each release, and the gate fails when it is old
2. **A drawing answers a question.** Never everything on one picture: at most about 20 things at once
3. **A number is not a verdict.** "This function has 40 ways through it" is a reason to look, and not to change it
4. **Light:** the data stays out of the pages that visitors load, and under 300 KB

## Done when

- [ ] Dinis starts at a use case and gets to the function and the test that hold it, in Admin, on a computer
- [ ] He sees the architecture on one screen, and can open each part of it
- [ ] The page lists what is not connected, and the first ten are issues or explained
- [ ] It is made again by a program, with no hand work


## Fields

- Owner: not set
- Who should take it: any kind of agent. Tasks 1 and 2 can go side by side
- Waits for: nothing. The files can be handed in under this issue, as for every task
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
