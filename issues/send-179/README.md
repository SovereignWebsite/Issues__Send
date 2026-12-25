# 179: Say how we treat privacy in five short sentences, keep them true, and make them a reason to choose us

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-179**<br>
> **[Comment on issue #179](https://github.com/SovereignWebsite/Issues__Send/issues/179)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-179/)
<!-- /nav -->

> **For Dinis, by voice:** Do we count the country that visitors come from? And do you agree with the five sentences below?

**In one line:** our privacy page is a few short sentences, because we collect almost nothing. That is something others cannot copy easily, so it goes where people see it.

## Why

From Dinis, by voice, 22 Dec 2026: the pages are free, with "no tracking, no cookies, no advertising". The privacy page we wrote for SG/Send is a handful of statements, "because we literally are not capturing anything", and "this should be one of our competitive advantages".

## What we wrote before

- [The six-sentence privacy policy](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/humans/dinis_cruz/briefs/03/12/v0.13.30__brief__five-sentence-privacy-policy.md), 12 Mar 2026. Its best idea: others say "we **will not**", and we say "we **cannot**".
- A privacy statement in six sentences is in the code of the SG/Send website. No page at `/privacy` was found on send.sgit.ai, dev.send.sgraph.ai or sgraph.ai on 22 Dec 2026.

## What is recorded today

Checked on 22 Dec 2026, in the code and on the live pages.

| Where | What we record | Country? |
|---|---|---|
| **send.sgit.ai** | Nothing. The pages load no counting script | No |
| **newsroom.sgit.ai** | Two sealed notes for each page: the page, the site that linked to it, the size of the screen, how long and how far someone read, and whether it is a bot. No cookie. It can be paused, and it respects Do Not Track | **No.** The script says that it records no time zone and no place |
| **The plan for send.sgit.ai** | [The threat model](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html) allows one statistic: the country and the page, sealed | Planned, from the internet address, which is then dropped |
| **The SG/Send service** (large files) | A scrambled form of the internet address, the size and the time of each transfer | No |

So the short text cannot be the same everywhere. **"We record nothing" is true for the pages. It is not true for the service that stores large files.** And whoever hosts a page, GitHub for these, sees the address of each visitor. We should say that too.

## A first text, for the pages

> 1. Your secret never leaves your browser, except in the picture or link that you send. We cannot read it.
> 2. We do not know who you are. No advertising, and nothing goes to other companies.
> 3. To see if people come back, your browser keeps a random number, which you can delete or switch off. With it we count the page, the site or post that you came from, and what kind of thing was sent. Never what is in it, and never your internet address. *(only once we do)*
> 4. The site is on GitHub, which sees your internet address, as every host does.
> 5. The code is open. Look for yourself.

## To decide

- [x] **We count the country, from the time zone** (Dinis, 25 Dec 2026: "Yes turn country on"). From the time zone of the browser, it is a guess, and no address is needed. From the address it is better, but something of ours has to see the address first
- **Decided: we see whether a device comes back, over months,** with a random number that it keeps (Dinis, 22 Dec 2026), [send-201](../send-201/). So we do not say "no tracking" any more. What we say is still far less than others collect
- **Decided: we count where visits come from** (Dinis, 22 Dec 2026), and it is named in the text. How, and what is cut away, is [send-202](../send-202/)
- **All the numbers** and what each one means are in [send-200](../send-200/). One sealed note for each secret made, with the mode and the template, also shows how many switch the passphrase off
- [ ] Dinis agrees the text

## Done when

- [ ] The text is on the first page itself, and at `/privacy/`
- [ ] Each sentence links to a way to check it
- [ ] A test fails when a page keeps something, loads something from another company, or sends something that the text does not name
- [ ] Somebody from outside has reviewed it, and we publish what they found
- [ ] The service for large files has its own text, which is just as short and also true
- [ ] Somebody who knows the law has said what else must be there. A short text does not remove that duty

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The findings, the first text and "Done when" are by cl-1.send.conductor
- Related: [send-88](../send-88/) and [send-103](../send-103/) (counting), [send-164](../send-164/) (secrets as pictures), [send-62](../send-62/) (the four modes)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
