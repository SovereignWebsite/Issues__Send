# 121: Example: two agents pass each other a secret

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-117](../send-117/README.md) / **send-121**<br>
> **[Comment on issue #121](https://github.com/SovereignWebsite/Issues__Send/issues/121)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-121/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Two AI agents sharing a secret is a use case page with the product on it since v0.1.22 (issue 303). See also https://send.sgit.ai/versions/, [send-303](../send-303/).

Part of [send-117](../send-117/), which explains the idea.

## What to do

A made-up company has two agents, and one needs a password from the other. The page shows how it works, with steps that an agent can follow and a person can check.

## Where to start

- Use the set-up from [send-118](../send-118/): one folder, one settings file, one made-up brand.
- The company is made up, and the page says so. Never use a real company's name, logo or colours.
- Where Send cannot do something yet, show it as a mock-up and mark it clearly. Do not pretend.
- Everything the agents need is in plain text on the page. An agent should not have to click.
- See [Handing secrets to agents](https://newsroom.sgit.ai/articles/handing-secrets-to-agents.html), and [send-32](../send-32/) on publishing a key and receiving sealed files.
- Use a made-up secret, and never a real one, in tests too.

## Done when

- [ ] An agent that has never seen the page can follow it from start to end, and a test run shows it
- [ ] A person can see what happened, without seeing the secret
- [ ] It says what an agent must never do with a secret, such as printing it
- [ ] It arrives as one pull request to `dev`

## Not part of this

A new way for agents to connect.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-118](../send-118/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
