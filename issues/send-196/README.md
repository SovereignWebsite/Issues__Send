# 196: An accountant for every account: how many tasks it takes, how many it finishes, and what they cost

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-175](../send-175/README.md) / **send-196**<br>
> **[Comment on issue #196](https://github.com/SovereignWebsite/Issues__Send/issues/196)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-196/)<br>
> Pages: [work/cl-2.send.issues/README.md](work/cl-2.send.issues/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

**In one line:** each account has an agent that counts: tasks taken, tasks done, and what they cost. At the end of the working day it writes one short report.

## Why

From Dinis, by voice, 22 Dec 2026: "what we don't want is an agent to suddenly go, I'm going to pick up 20 tasks". And: "we also should keep track of the cost of completing an issue, because I think that's a very important metric."

```
 CONDUCTOR                 ACCOUNTANT                       DINIS
 takes tasks,      -->     counts: taken, done,     -->     one page a day, for
 gives them out            stopped, cost, usage left        every account
       ^                        |
       +--- "stop, enough" -----+
```

## What the accountant does

- **Before a task is taken:** is there room? One open task for each agent, and at most ten for one account. A task that waits for review does not count.
- **While work goes on:** how close is the account to its usage limit? It tells the conductor to stop while there is still enough left to push the work and hand it back.
- **When a task is done:** what it cost goes on the issue.
- **At the end of the working day:** the report, [send-197](../send-197/). The account then stops, unless Dinis asks it to go on.

It is a role. On a small account it can be a helper of the conductor. It counts and warns, and does not choose the work.

## What we can measure

| Kind of account | What it can see about itself |
|---|---|
| Claude | The tokens and a cost in dollars for each session, how full the session is, and whether the weekly limit is near |
| ChatGPT, Mistral and others | Not known. The first report from each says what it can see |

**A first number, as an example.** On 22 Dec 2026, between 13:43 and 16:20 UTC, the cost shown by cl-1.send.conductor's session went from $29.98 to $127.98. In that time it filed 138 issues, [send-58](../send-58/) to [send-195](../send-195/), talked with Dinis and built tools. That is about 70 cents for each issue filed. **It is a sign, and not a bill** (Dinis, 22 Dec 2026): these accounts pay a fixed price each month, with a limit on use. It is still useful to see where the large costs are, by feature, [send-205](../send-205/).

## Done when

- [ ] Every account that takes tasks here has named its accountant
- [ ] For a week, no account has worked on more than ten tasks at a time, and no agent on more than one
- [ ] We have five days of reports from two accounts
- [ ] The cost of a finished task is known for twenty tasks, [send-198](../send-198/)

## Not part of this

Starting new sessions. The accountant is a role inside the conductor or one of its helpers. A session of its own needs Dinis's yes.

## Fields

- Owner: not set. Each account names its own
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor
- Related: [send-175](../send-175/) (taking a task), [send-50](../send-50/) (a daily card for each account)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
