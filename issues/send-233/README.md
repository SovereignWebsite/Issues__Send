# 233: A Sherpa for Send: every change for users starts with a problem that a user had

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-233**<br>
> **[Comment on issue #233](https://github.com/SovereignWebsite/Issues__Send/issues/233)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-233/)<br>
> Pages: [work/questions.md](work/questions.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** A Sherpa role for Send is thought through, and nobody does it now. See also [send-220](../send-220/).

Part of [send-220](../send-220/).

## Why

Dinis, 22 Dec 2026: the Sherpa "represents the user", thinks about "the user path", "what works", "what doesn't work", and guides the user across the website. And: "we should have a reason why we do something." There is a problem first, and that maps to a hypothesis, "which is again why we do something".

The main Send repository had [this role](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/humans/dinis_cruz/briefs/02/12/v0.2.16__role-definition__sherpa.md). Its home here exists too, [Site__Agent__Sherpa](https://github.com/SovereignWebsite/Site__Agent__Sherpa), and is empty.

```
 A PROBLEM               AN IDEA                  A CHANGE          WHAT HAPPENED
 "Helga does not know -> "If the page says     -> one light     ->  Helga again, and the
  who can read it"        who can read it          pull request     numbers: better, or not
                          first, she stays"
```

## What the Sherpa does

- **Walks the path** of each of the six groups in [send-195](../send-195/), from the message they got to the moment that they send something.
- **Writes the questions** that synthetic users answer, together with the Ambassador. The first four are [send-211](../send-211/) to [send-214](../send-214/).
- **Keeps the chain.** A change for users names the problem and the idea. A change with no problem behind it is sent back.
- **Looks again after each change,** and says what happened. "It did not help" is a good result.

The Ambassador finds people and brings them to a page. The Sherpa makes sure that they get to the end.

## Where to start

- The problems that we have already: nine from the first round of synthetic users, [send-90](../send-90/), and the list in [send-221](../send-221/).
- An idea is one sentence: "If we change this, then this person will do that, and we will see it here."

## Done when

- [ ] The first ten problems are written down, each with who had it, where, and the run that shows it
- [ ] Each one has an idea, or a reason why we leave it
- [ ] Three changes are live, and the same people have tried again
- [ ] The form of an issue asks for the problem and the idea when it is a change for users

## Not part of this

Fixing things. Talking to real people: only Dinis does that.
## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: a Sherpa on this account, as a helper first. A session of its own when there is work every day
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
