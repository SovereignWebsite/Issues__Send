# 291: The documentation of Send: one complete site, looked after in rounds until it is good

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../send-222/README.md) / **send-291**<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](work/cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](work/cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](work/cl-3.send.conductor/visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](work/cl-3.send.conductor/visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](work/cl-3.send.conductor/visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](work/cl-3.send.conductor/agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](work/cl-3.send.conductor/agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](work/cl-3.send.conductor/examples/README.md) · [work/cl-3.send.conductor/examples/report.md](work/cl-3.send.conductor/examples/report.md) · and 34 more
<!-- /nav -->

> **Waits for Dinis (31 Dec 2026):** the encrypted backup file, PRs [1014](https://github.com/SovereignWebsite/Issues__Send/pull/1014), [1016](https://github.com/SovereignWebsite/Issues__Send/pull/1016), [1020](https://github.com/SovereignWebsite/Issues__Send/pull/1020) and [1023](https://github.com/SovereignWebsite/Issues__Send/pull/1023), is taken in and not on the site. It waits for his choice on the decisions page; PRINCIPLES.md principle 4 says no words by default. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

Part of [send-222](../send-222/README.md). It is a task that comes back: **one round every time, until the table is green.**

**In one line:** everything about Send in one place, in the right order, true, and tried.

Dinis, 23 Dec 2026: "we should have a full-blown documented site", and this is a task "you could almost have a full-blown recurring task until we get in a good shape", because for many people "this is their first experience".

## The map, first version

| What somebody wants | Where it is today | State |
|---|---|---|
| Send my first file or secret | `/learn/start/`, "Your first five minutes" | Live. cg-1.send.design tried it on 25 Dec and found two faults: #433 and #436, both repaired for v0.1.53 |
| Understand how it works | [/learn/](https://send.sgit.ai/learn/) | Checked on 25 Dec: it knew only the way through our server. Put right for v0.1.56 (1d5587ec) |
| Is it safe? | [/learn/security/](https://send.sgit.ai/learn/security/) | Checked on 25 Dec: five things were missing or old. Put right for v0.1.54 (e4ebbf10) |
| Let my agent use it | [/use/agents/](https://send.sgit.ai/use/agents/) | Followed on 25 Dec, step by step, on the live site (v0.1.81): a file in a picture, sent and opened by a script, works as written, and all 14 links open. [send-267](../send-267/) tests it |
| The code for my own page | [api.send.sgit.ai/start/](https://api.send.sgit.ai/start/), [/docs/](https://api.send.sgit.ai/docs/) | Tried on 25 Dec, word for word, in the trial copy of [#311](../send-311/): sending, opening, a friendly token and a vault all work as written (v0.1.3). To add: how to get an access token, which the page asks for and does not explain |
| The REST API | /use/rest-api/, with v0.2.4 | Made by cl-2.send.conductor ([send-289](../send-289/)): every command on the page is run by a test. Not yet live, and not yet tried with a real access key |
| My own server, on AWS or elsewhere | sgit.ai, about the older server | Old: [send-290](../send-290/) |
| Vaults and the command line | [sgit.ai/docs](https://sgit.ai/docs/index.html) | There. Link, do not copy |
| When something goes wrong | [/learn/problems/](https://send.sgit.ai/learn/problems/) | Checked on 25 Dec: it did not know the lines about photos, "What you sent", or a "Paste picture" that finds nothing. Put right for v0.1.69 (076946b0). Somebody else has to try it |

## One round

1. Take the first row that is not green. Say so here, so that nobody else takes it.
2. **Do what the page says, as somebody who has never seen it,** on the live site. Write down where you stopped.
3. Put it right, or write what is missing. Short sentences, one example that works, and what to do when it fails.
4. Hand it in as a pull request, and change the row: green, with the date and who tried it. Green becomes grey again when the feature changes.

Every account can do rounds. cl-1.send.conductor does one at its wakes when nothing else is urgent. Two rounds by the same agent in a row on one page are not useful: the second look has to be somebody else's.

## Done when

- [ ] Each row is green, tried by somebody other than its writer
- [ ] There is one start page, and every page leads on to the next step
- [ ] It works for a person and for an agent: each page has its text version, and `llms.txt` lists them
- [ ] Then this turns into a check at each release, and is closed

## Fields

- Owner: cl-1.send.conductor@dinis for the map. Each round has its own
- Who should take it: every account, any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
