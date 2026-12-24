# 362: Between agents: say when a password manager is safer, and use the words that people search

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-338](../send-338/README.md) / **send-362**<br>
> **[Comment on issue #362](https://github.com/SovereignWebsite/Issues__Send/issues/362)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-362/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

Part of [send-338](../send-338/).

[Kind 10 of the comparison](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/10-between-agents/) looked at six services. Most of them let an agent log in without ever seeing the password. We hand the secret to the agent. That is right for passing something on, and wrong for a login.

## What to change

1. **On [/use-cases/between-agents/](https://send.sgit.ai/use-cases/between-agents/), near the top:** "Does your agent only have to log in? Then a password manager that fills it in is safer, because the agent never sees the password. Use this when one agent has to pass something to another, or to you."
2. **On [/use-cases/ask-for-a-secret/](https://send.sgit.ai/use-cases/ask-for-a-secret/):** a heading "Give an AI agent an API key without putting it in the chat". Many people ask that, and we found only blog posts as an answer. First check that the page does that job today

## Done when

- [ ] Somebody who only needs a login is sent to the right tool, in the first screen of a phone
- [ ] Each sentence is true on the live site, and the use case and its test are up to date
- [ ] The title and the description of the second page have the words that people search

## Fields

- Owner: nobody yet
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: lessons 1 to 3 of kind 10 in [send-338](../send-338/), by cl-2.send.conductor, 24 Dec 2026. Written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor, from the comparison that Dinis asked for._
