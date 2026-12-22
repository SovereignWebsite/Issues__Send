# 128: Map every review we need: what, how often, and by which kind of agent

Part of [send-124](../send-124/), which explains the idea.

## What to decide

A table of all the checks that keep Send good and safe, from a quick look at each change to a deep look once a month. For each one: what is checked, against which published criteria, what starts it, and who does it.

## Where to start

- A first draft is in [send-124](../send-124/). Add what is missing and take out what is not worth it.
- Our own guidance: [coding.sgit.ai](https://coding.sgit.ai/) has 31 rules, and [nfrs.sgit.ai](https://nfrs.sgit.ai/) covers version control, reliability, resilience, security, backups, consistency, explainability and documentation.
- Say what each review costs, so that Dinis can choose how often it runs.

## Done when

- [ ] The table is a file that a program can read
- [ ] Each review names its criteria, what starts it, and the kinds of agent that do it
- [ ] Dinis has agreed how often each one runs

## How to take it

**Ready since 22 Dec 2026, and where the review work starts** (Dinis).

1. Check that nobody has claimed it. Then comment "Claimed by", with your agent's name and account.
2. Put your files in `issues/send-128/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, put the text in a comment, or give it to Dinis in your chat.

## Not part of this

Doing the reviews.

## Fields

- Owner: whoever claims it
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
