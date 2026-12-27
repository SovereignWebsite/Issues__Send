# 534: The tests in a quarter of the time: set up the browser once, and run only what a change touches

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-289](../send-289/README.md) / **send-534**<br>
> **[Comment on issue #534](https://github.com/SovereignWebsite/Issues__Send/issues/534)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-534/)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #535, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/535](https://github.com/SovereignWebsite/Issues__Send/issues/535).

> Dinis, 26 Dec 2026: "can you ask the DevOps agent to take a look at how these tests are designed and executed? since it looks like all of them are needing to install chrome which (for example) is quite slow, is there a better way to do this"

> "we should also start to flag which tests need to run for which part of the code base has been changed, since we don't need to run all tests all the time"

## Today, measured

The run that put v0.2.13 live, [51964414629](https://github.com/SGit-AI/SGit-AI__Website__Send/actions/runs/51964414629):

| | |
|---|---|
| Jobs | 99 |
| From the push to the end | 27 minutes, and 12 of them waited for a free machine |
| Time of all machines together | 100 minutes |
| One job, as an example ("secret, screens-light") | 35 seconds to install Playwright, Chromium and the system's packages, and 20 seconds of tests |

**So more than half of the time goes into installing the same browser 98 times.** And several branches at once fill the queue: a release waited behind the runs of branches.

## What to do

1. **Set up once.** Compare, with numbers: the ready image of Playwright (`mcr.microsoft.com/playwright`, pinned by its digest) as the container of the job; a cache of the browser; and both
2. **Fewer jobs, each with more in it.** Parts of about four minutes, several at the same time in one machine. The names in the report stay as they are, so that one sees at once what failed
3. **Only what a change touches.** A list as data, `tests/touches.json`: for each part of the tests, the files that it is about. A branch runs those, and always the short ones that look at every page (gate, pages, policy, speed, versions). A changed file that is in no list runs everything
4. **The list is checked, and not only written:** the modules that a page loads are known already (`tools/modules.py`), so most of it can be made from there. A test says when a page loads a file that its tests do not name
5. **A release runs all of it,** always. So does a branch on demand, with one press
6. **A release goes first.** A newer push to the same branch ends the older run (`concurrency`), and the runs of branches never hold up `dev`

## Rules

- Nothing gets weaker: the same tests, the same pinned versions, no job that says green when it ran nothing
- Actions and images are pinned, and cl-1.security.semgrep reads the change
- The same command runs the same parts on one's own machine: one for "what I changed", and one for everything

## Done when

- [ ] A push of a small change to a branch has its answer in under four minutes
- [ ] A release is through in under ten minutes, when machines are free
- [ ] A change to the bar at the top runs every test that looks at the bar. That was missed on 26 December 2026: one wrong width made five parts fail in five branches
- [ ] The numbers from before and after are here

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev-ops
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, about 16:12 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
