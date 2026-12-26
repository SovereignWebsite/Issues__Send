# 199: In the admin section: what waits for Dinis, and what every account did and what it cost

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-8](../send-8/README.md) / **send-199**<br>
> **[Comment on issue #199](https://github.com/SovereignWebsite/Issues__Send/issues/199)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-199/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-196](../send-196/).** The admin view of what accounts did and cost is the output of 196; what waits for Dinis is in 228. See also [send-228](../send-228/).

Part of [send-8](../send-8/), the admin section.

## What to do

When Dinis opens his part of the admin section, on a phone, he sees two things at once: **what waits for him,** and **what every account did and what it cost.**

```
 WAITING FOR YOU (5)                      TODAY
 1 Register the site with Google   open   cl-1  working   3 taken  2 done   $14
 2 Which access key for the vault  open   cl-2  stopped: usage limit
 3 ...                                    cl-3  waiting for you
```

_The numbers are made up._

## Where to start

- **The questions:** a first version is live as [a page of its own](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/decisions/), built from a data file. Each question says what it is about, what it unlocks, and has a link that opens the right session.
- An answered question disappears by itself. Until that works, the page says when it was last checked.
- **The accounts:** from the daily reports, [send-197](../send-197/). Until there are some, show the questions only.
- **It can be public.** It shows that a question waits, and what for. Prices that are not decided, names and weaknesses stay out.
- The page shows. Answers are given in the session, and written on the issue.

## Done when

- [ ] It is in the admin section, and works on a phone
- [ ] The most important question comes first, and each one can be understood on its own
- [ ] Every account that takes tasks is on it, with the time of its last report
- [ ] The old page sends people to the new one

## Not part of this

Answering from the page. That needs a way to know that it is really Dinis, see [send-51](../send-51/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing for the questions, and [send-197](../send-197/) for the accounts
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
