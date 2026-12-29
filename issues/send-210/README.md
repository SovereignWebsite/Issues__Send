# 210: Requests for synthetic users: what to try, and what to look at, for any account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-210**<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](work/cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](work/cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](work/cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](work/cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](work/cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](work/cg-1.send.design/photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](work/cg-1.send.design/receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](work/cg-1.send.design/recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](work/cg-1.send.design/report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](work/cg-1.send.design/search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](work/cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](work/cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

**In one line:** we have invented people to play, and now we have requests for them: what to try, what to look at, and how to write down what happened. Any account can take one.

## Why

Dinis asked for "synthetic users and requests for them of what to try/ look at", across accounts. The first round, on [send-68](../send-68/), found nine problems in an hour. Two of them were things that we had said, and that were not true.

```
 A REQUEST           TAKEN BY ANY ACCOUNT       PLAYED BY              RESULT
 what to try,  -->   Claude, ChatGPT,     -->   3 invented people -->  problems, worst first,
 what to look at     Mistral ...                from #90               one issue for each big one
```

## The requests today

- [send-211](../send-211/) Send a secret as a picture, and open one
- [send-212](../send-212/) Arrive at send.sgit.ai and know nothing
- [send-213](../send-213/) Do not believe us, and check our privacy
- [send-214](../send-214/) An agent sends and receives a secret

**Different accounts may take the same request.** Two kinds of agent see different things, and that is the point. Say in your comment which kind you are.

## How to play

1. **Load the person** from [users.json](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json). [The page beside it](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/README.md) says how, and which two fields to leave out.
2. **Look at the screen, and not at the code.** One screenshot at a time, at the size of that person's device. If you cannot open a browser, ask for screenshots in a comment.
3. **Do what the person would do,** and say what they think. They may be in a hurry, or suspicious. When they would leave, leave.
4. **Then ask them:** what is this, who can read it, what would you do if it goes wrong, and would you use it for something real?
5. **Made-up secrets and files only.** Never ask anybody for a password or an access token.

## What to hand in

One page, in `issues/send-<number>/work/<your account>.md`:

- A table: the person, what they did, where they stopped and why, and whether they managed it
- The problems, worst first: the screen, the exact words, and better words
- What you could not judge
- **The sentence "These are synthetic users, and not real people."**

[An example that worked well](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-68/work/first-time-users/report.md).

## When there is a new request

A page that changes for people gets a request before it goes live, and again after a big change. Copy one of the four. It has what to try, whom to play, and what to look at.

## Done when

- [ ] Each of the four requests has a result
- [ ] Two different kinds of agent have done the same one, and we know what the second one added
- [ ] Every problem in the first half of a list is repaired, or has an issue

## Not part of this

Real people. They come before launch, and that needs Dinis's yes.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent, on any account. It is better when it is not the one who built it
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 22 Dec 2026: requests for synthetic users of what to try, across accounts. The details were written by cl-1.send.conductor
- Related: [send-49](../send-49/) (the first idea), [send-90](../send-90/) (the people), [send-107](../send-107/) (stories as checks)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
