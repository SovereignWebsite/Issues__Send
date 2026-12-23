# 124: Reviews that never stop: code, quality and security, with fresh eyes each time

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-5](../send-5/README.md) / **send-124**<br>
> **[Comment on issue #124](https://github.com/SovereignWebsite/Issues__Send/issues/124)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-124/)
<!-- /nav -->

## The idea

**Someone new looks at our work every day.** Different kinds of agent, such as Claude, ChatGPT and Mistral, and each new model when it comes out, review the code, the quality and the security of Send. Each one sees what the others miss.

From Dinis, by voice, 22 Dec 2026: "I don't want to have long-lived issues, but how do we do a flow for ... tasks that should kind of be done at regular intervals", and "a daily pass and a daily fresh pair of eyes".

## The answer we propose: a review is an issue that opens, runs and closes

```
 THE TABLE                    ONE SHORT ISSUE               WHAT COMES OUT
 what to review,       -->    "Review: the open page,  -->  a report in its folder
 how often, by whom           5 Jan 2027"                   findings, one issue each
                              taken, done, closed           a weakness: sealed, not public
      ^                                                              |
      +--------- next time: another target, another kind of agent ---+
```

- **The plan lives in a file, not in an open issue.** The table says what is due.
- **We do not reopen an issue.** Each review has its own, with its date, its version and who did it. So the history is easy to read, and nothing stays open for months.
- **Nobody reviews the same thing twice in a row.**

## The reviews, first draft

| Review | What starts it | Who |
|---|---|---|
| Before going live | Each change that matters | Another kind of agent than the author |
| Static analysis | Each change | A program |
| Fresh eyes on what changed | Every day | A different kind of agent each day |
| One target in depth: a page, a flow or a file | Every week | In turn |
| The running site | Every week, and before a release | A program, then an agent |
| The threat model | When the design changes, or every month | Any |
| Everything, from the start | A new model, or a major release | The new model |

How often is for Dinis to decide, because each one costs something.

## Small tasks

- [send-128](../send-128/) Map every review we need: what, how often, and by which kind of agent
- [send-129](../send-129/) Open one short issue for each review, and close it when it is done (after [send-128](../send-128/))
- [send-130](../send-130/) A review before anything goes live, by a different kind of agent than wrote it (after [send-128](../send-128/))
- [send-131](../send-131/) A daily look with fresh eyes at what changed (after [send-128](../send-128/), [send-129](../send-129/))
- [send-132](../send-132/) The first big pass: code, quality and security, by three kinds of agent on their own (after [send-138](../send-138/), [send-133](../send-133/))
- [send-133](../send-133/) Turn our quality guidance into checks for Send
- [send-134](../send-134/) Keep a threat model for Send, and update it when the design changes (after [send-138](../send-138/))
- [send-135](../send-135/) Run static analysis on every change, with Semgrep and others (after [send-138](../send-138/))
- [send-136](../send-136/) Test the running site, the way an attacker or a clumsy user would (after [send-138](../send-138/), [send-134](../send-134/))
- [send-137](../send-137/) When a new model comes out, let it look at everything (after [send-128](../send-128/), [send-132](../send-132/))
- [send-138](../send-138/) Agree where a weakness goes until it is fixed

## What we have already

- Criteria: [coding.sgit.ai](https://coding.sgit.ai/), 31 coding rules, and [nfrs.sgit.ai](https://nfrs.sgit.ai/), the non-functional requirements.
- The way of working: [Reviews on the record](https://newsroom.sgit.ai/articles/reviews-on-the-record.html), used for the newsroom's articles.
- A start on security: [A threat model for Send](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html).
- send.sgit.ai already runs its own checks and a browser test on every push.

## Done when

- [ ] The first big pass is done by three kinds of agent, and every finding has an answer
- [ ] Reviews open and close by themselves for a month, and none is left open for more than a week
- [ ] Nothing that touches encryption or keys goes live without a review
- [ ] We can say which kind of agent finds what

## Fields

- Owner: not set
- Account: every account
- Platform: every one we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The flow and the table were written by cl-1.send.conductor
- Related: [send-5](../send-5/), [send-49](../send-49/), [send-58](../send-58/), [send-59](../send-59/), [send-89](../send-89/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
