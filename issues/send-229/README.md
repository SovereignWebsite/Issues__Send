# 229: A page for each group: people, agents, professionals, MSPs, security consultancies, and companies that want their own version

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-229**<br>
> **[Comment on issue #229](https://github.com/SovereignWebsite/Issues__Send/issues/229)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/)<br>
> Pages: [work/README.md](work/README.md) · [work/plan.md](work/plan.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-303](../send-303/).** The first two group pages shipped in v0.1.8, and the use case pages of 303 carry the rest. See also https://send.sgit.ai/versions/.

Part of [send-220](../send-220/). The groups and their messages are in [the draft strategy](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-195/work/strategy.md), [send-195](../send-195/).

## Why

Dinis, 22 Dec 2026: "we need to experiment because we don't know which group is going to bite first." The website should "almost have a section for partners, for users, for people that might want to white label the solution", and white label is "a massive business opportunity".

```
 HOME --> WHO IT IS FOR --> people who hand over logins      --> try it now
                        --> people who work with AI agents   --> try it now
                        --> professionals with client papers --> tell us how you do it today
                        --> MSPs                             --> take it, or talk to us
                        --> security consultancies           --> check our code, or talk to us
                        --> your own version                 --> talk to us
```

**These pages come before any message.** Dinis, 22 Dec 2026: "the first step is to create the pages on the website". When he writes to somebody, he should "just be pointing to a page on our website".

## What to do

One page for each group, made to be looked at and not only read:

1. **The message,** and who it is for.
2. **How it works, as an infographic:** their own case, step by step, with pictures. "In a very designy and infograph way."
3. **What works today, and what is coming soon,** side by side, and always true.
4. **One button.**

**The pages stay alive.** When a feature goes live, it moves from "coming" to "works today" on every page, in the same release. So both lists come from one data file, and nobody edits six pages by hand.

- **Your own version** says what a company gets: its name, its look, its address, and somebody who keeps it up to date, [send-116](../send-116/) and [send-149](../send-149/). An example with a made-up company shows it, [send-117](../send-117/).
- **MSPs** come first of these. "Your customers ask for this. Take it, put your name on it." The code is open and free to take, they keep their customers, and we can change it and keep it up to date for them. The example is a drop folder with their brand, [send-119](../send-119/).
- **Security consultancies:** "How do you send a pen test report?" And secrets between a client and a provider. It invites them to check our code first. It says plainly that the site is not for real reports until our own security review is done, [send-173](../send-173/).

## Where to start

- The order and the look come from [send-221](../send-221/) and [send-215](../send-215/).
- **Say what is true today.** A version of your own can be asked for. The settings that make it easy are not built yet, [send-139](../send-139/).
- "Talk to us" needs a way to reach us that keeps the person's details out of anything public. Dinis chooses the address.
- Each page is counted, [send-206](../send-206/), so we see which door people open. A message from Dinis can point straight at one.

## Done when

- [ ] "Works today" and "coming" come from one file, and the build fails when a page says something else
- [ ] The six pages are live, and each one is reached from the home page
- [ ] A synthetic user of each group says "this is for me" within ten seconds
- [ ] No price that Dinis has not set, and no customer that does not exist
- [ ] After two weeks, we know how many people opened each one

## Not part of this

Building the settings for a customer's version, [send-139](../send-139/). Writing to anybody.

## Fields

- Owner: cl-1.send.ambassador@dinis, for what the pages say. The website agent builds them
- Who should take it: any kind of agent that can build a website
- Waits for: nothing. [send-221](../send-221/) is done
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
