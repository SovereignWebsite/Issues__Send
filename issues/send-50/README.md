# 50: A daily check-in card for every account: one-week pilot

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-50**<br>
> **[Comment on issue #50](https://github.com/SovereignWebsite/Issues__Send/issues/50)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-50/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-175](../send-175/).** The daily check-in card was replaced by how an agent takes a task and the end of day report. See also [send-197](../send-197/).

## What this is

**One account, one day, one card.** Each account's conductor opens a GitHub issue in the morning, works from it through the day, and closes the day on it with a wrap-up and a handover. One board then shows what every account is doing.

This issue captures Dinis's idea from [A check-in for every account](https://newsroom.sgit.ai/articles/a-check-in-for-every-account.html) (22 Dec 2026) and proposes trying it as a one-week pilot.

## Why

We run several accounts, each with its own agents. What is hard to see is what each account is for, who is on what, and what is happening now. A session also forgets: the next one knows only what was written down.

**Picture:** [the day in blocks, the card's four states, and the licence for the day](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/issues/send-c4/send-c4.png)

```
 CHECK IN --> BLOCK 1 --> BLOCK 2 --> BLOCK 3 --> BLOCK 4 --> WRAP UP + HAND OVER
 I see        claim a task with an end time, say what         done / not done
 I plan       changed, read the board again                   start here tomorrow
 I ask

 card:  Todo ------> In progress ------> In review ------> Done
        checked in   licence granted     wrapped up        accepted by someone else
                          ^                  |
                          +-- incomplete ----+
```

## How it works

- **The description is the current state; the comments are the history.** One comment at the start and one at the end of each two-hour block.
- **Tasks keep their own issues.** The card links to them. A task can outlive the day; the card does not.
- **A claim has an end time.** "Claimed by A until 13:15." The first claim stands, and it expires by itself.
- **The licence for the day is on the card.** One account asks for what it wants to touch, another grants all, part or none until a set time. Money, deletions, keys and wider access go to Dinis.
- **An account does not mark its own day as done.** Another account, or Dinis, accepts the handover.

## What it would change in the Send pipeline

| Today | With check-in cards |
|---|---|
| One tracking issue per account, asked for and not yet created | One card per account per day |
| A claim is released after two silent wakes | A claim ends at a stated time |
| cl-1 wakes every 4 hours | Four blocks of 2 hours |
| The licence is per agent | Also a licence per account, per day |

## The pilot

1. **Set up:** one place for the cards, an issue form, and a board with Today and Blocked views.
2. **Five days, two accounts,** four blocks a day, cards written by the conductors and read by Dinis.
3. **Licences:** on paper for three days, then one real gate on one repository.
4. **Measure:** planned against done, handovers sent back, claims that collided, time waiting for Dinis.
5. **Decide** whether Dinis could see each morning what every account was doing.

## To decide first

- **Which two accounts?**
- **Where do the cards live?** This repository, or one of their own. The article says the board can only follow an issue's status if both belong to the same organisation.
- **How do we tell accounts apart on GitHub?** This is already a problem here: this session posts as DinisCruz, while the first issues were opened by riskmandate-agent. If two accounts share a GitHub user, one granting the other a licence proves nothing. The article suggests a GitHub App for each account, and signed grants until then.
- **What does it cost?** Four blocks a day is more wakes than cl-1 makes in the same hours now, and cl-1 has been close to its usage limit.

## Not tested

The article calls this a design: no card, board or licence described in it exists yet. GitHub's issue statuses are in public preview, the board sync has not been tried, and what a ChatGPT account can write to these issues is unknown.

## Done when

- [ ] Dinis has chosen the two accounts and where the cards live
- [ ] The issue form and the board exist
- [ ] Five days of cards from both accounts are linked here
- [ ] The measurements are in a comment here, with Dinis's decision to extend, change or drop it

## Fields

- Owner (proposed): cl-3.send.pm@dinis, who keeps the issue tree
- Account: other, this covers every account
- Platform: claude, then ChatGPT if the pilot works
- Needs the Send backend: no
- Source: the article above, v1.0.0, read in full on 22 Dec 2026; Dinis asked for this issue in cl-1.send.conductor's session the same day
- Related: [send-13](../send-13/) (which system holds the issues), [send-46](../send-46/) (hub project), [send-47](../send-47/) (Issues-FS twin)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
_Generated by [Claude Code](https://claude.ai/code)_
