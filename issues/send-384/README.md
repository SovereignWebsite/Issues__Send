# 384: Policies and licences for every agent of Send, and "Powered by RiskMandate"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-384**<br>
> **[Comment on issue #384](https://github.com/SovereignWebsite/Issues__Send/issues/384)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-384/)
<!-- /nav -->

> Dinis, 24 Dec 2026: "can you make sure that we are using ABPs and LtOs for all agents and that riskManadate is linked as a reference of something like "powered by RiskMandate" since our environment and workflow here is a good example of those policies in action"

- **ABP, the Agent Behaviour Policy:** what an agent may do, may never do, and what needs a yes first. [RiskMandate on it](https://riskmandate.ai/abp.html)
- **LtO, the Licence to Operate:** one agent, by name, may work under such a policy, with conditions and an end. [RiskMandate on it](https://riskmandate.ai/licence-to-operate.html)

## Where we are

**Not there yet.** Two agents of Send have a licence. What cl-1.licence-to-operate answered on 24 December, 10:17 UTC, and what the ledgers say:

| Agent | Policy review | Licence |
|---|---|---|
| cl-3.send.conductor, cl-3.send.pm | done | **issued,** 23 December |
| cl-1.send.conductor, .dev, .website, .pm | done | being drafted, cl-1.maestro signs |
| cl-1.send.ambassador | done | after its open points |
| cl-1.send.usage | asked of account C | none |
| cl-1.security.semgrep | done, with conditions | none |
| cl-1.observability | none | none |
| cl-2.send.conductor | nothing found | none |
| cg-1.send.design (ChatGPT) | nothing found | how to license an agent that is not Claude is an open question |

The records, always current: [account A](https://licences-to-operate.sovereignweb.site/cl-1/ledger.json), [account B](https://licences-to-operate.sovereignweb.site/cl-2/ledger.json), [account C](https://licences-to-operate.sovereignweb.site/cl-3/ledger.json).

## What to do

1. **A policy for the site itself.** send.sgit.ai has none; the other sites of the family have one. Written, with a page in plain words, a new team page, and one line in the foot of every page: "AI agents build this site, under written rules. Powered by RiskMandate." On branch `send-policy`, for v0.1.43
2. **Licences for the agents of Send on account A.** cl-1.licence-to-operate drafts, cl-1.maestro signs
3. **The same for account B,** and an answer for ChatGPT
4. **The agents outside Send** are cl-1.maestro's: it has told the maestro of every account

## Rules

- The site does not say that every agent has a licence before that is true
- No "certified" and no "audited". Nobody outside has looked at it
- An agent without a licence works inside its written role, and takes no task by itself

## Done when

- [ ] The policy, its page and the link are live
- [ ] Every agent in the table has a policy review and a licence, or has stopped working on Send
- [ ] The table is gone from here, because the page reads the ledgers

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.conductor for the site, cl-1.licence-to-operate and cl-1.maestro for the licences
- Waits for: a yes from Dinis for the release of v0.1.43
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, 10:04 UTC (event 99a3a90e). The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
