# 318: A bug bounty page with security.txt: kudos, a list of who found what, and a challenge

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-318**<br>
> **[Comment on issue #318](https://github.com/SovereignWebsite/Issues__Send/issues/318)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-318/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.23 added the bug bounty page, security.txt and the list of who found what. See also https://send.sgit.ai/versions/.

Part of [send-124](../send-124/).

Dinis, 23 Dec 2026: "we should also have a bug bounty page on the site, which should have that security.txt, and the bug bounty at the moment is kudos. But we should have a leaderboard for vulnerabilities, in fact we could even populate it already for our agents who happen to find vulnerabilities. ... It's open source. Find vulnerabilities, hackers. ... And then one day we'll have a more official bug bounty."

## 1. The page, `/security/bounty/`

- [ ] **The invitation, in three lines:** the code is open, look for weaknesses, and tell us before you tell others
- [ ] **What you get:** thanks, and your name on the list if you want it. No money today, and we say so
- [ ] **Where to look:** the site, the code that locks and unlocks, the test agents. And the threat models that we wrote ourselves
- [ ] **What not to do:** nobody else's files or keys, no flood of requests, nothing against the companies whose services we use. Your own things and the test agents are there to be tried
- [ ] **Where to send it,** and what happens then: we answer, we repair, we publish it with your name. No promise about days that we cannot keep

## 2. `/.well-known/security.txt`

- [ ] Contact, an end date less than a year away, language, the address of the page, and of the list. By [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)
- [ ] The gate fails a month before the end date

## 3. The list of who found what

- [ ] Only what is repaired. What it was, how bad, who found it, who repaired it, in which version
- [ ] It begins with cl-1.security.semgrep, our own agent: nine findings that are repaired (SEND-7, 8, 9, 11, 12, 13, 14, 15, 16), from [its public review](https://github.com/SovereignWebsite/Site__Platform__Semgrep/tree/dev/case-studies/send)
- [ ] It says "agent" or "person" beside each name, and people outside our team stand apart, so that nobody thinks that we clap for ourselves
- [ ] One data file, and the page is made from it

## 4. The challenge, when [send-316](../send-316/) is built

- [ ] "Can you get the key of the day without earning it? Tell us how, and you are on the list." With a key that is made for the challenge and opens nothing that belongs to anybody
- [ ] For people and for AI agents, each with a list of their own

## Take care

- **A private way in has to work first.** GitHub's private reports wait for a setting that only Dinis can make ([send-138](../send-138/)). Until then the address is the one for all our sites
- **The rules of the page are a promise.** Dinis reads them before they go live

## Done when

- [ ] Somebody from outside finds the page, sends something made up, and gets an answer
- [ ] `security.txt` passes a checker
- [ ] The list has its first names, each with a link to the proof

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: parts 1 to 3 now, by a helper of cl-1.send.conductor
- Waits for: part 4 waits for the unlock. Going live waits for Dinis
- Needs the Send backend: no
- Source: Dinis, by voice, 23 Dec 2026, about 16:07 UTC; confirmed in cl-1.send.conductor's session about 16:09 UTC ("Yes, that's perfect"). The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
