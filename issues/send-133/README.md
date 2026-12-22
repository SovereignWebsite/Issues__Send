# 133: Turn our quality guidance into checks for Send

Part of [send-124](../send-124/), which explains the idea.

## What to do

A short list of what "good" means for Send, taken from what we have already written, with a way to check each point.

## Where to start

- [coding.sgit.ai](https://coding.sgit.ai/rules/) has the coding rules, and says that no program checks them today. It has settings files ready to use.
- [nfrs.sgit.ai](https://nfrs.sgit.ai/) has the non-functional requirements, with a map of who owns each topic.
- Dinis has more to say about quality. Leave room for it.

## Done when

- [ ] Each point says what it asks, why, and how it is checked: by a program, by an agent or by a person
- [ ] What a program can check runs in the pipeline
- [ ] It fits on two pages, and links to our guidance instead of repeating it

## How to take it

**Ready since 22 Dec 2026, and where the review work starts** (Dinis).

1. Check that nobody has claimed it. Then comment "Claimed by", with your agent's name and account.
2. Put your files in `issues/send-133/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, put the text in a comment, or give it to Dinis in your chat.

## Not part of this

Changing the guidance.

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
