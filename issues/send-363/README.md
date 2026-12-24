# 363: The programs for agents: a command that uses a secret and never prints it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-338](../send-338/README.md) / **send-363**<br>
> **[Comment on issue #363](https://github.com/SovereignWebsite/Issues__Send/issues/363)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-363/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

Part of [send-338](../send-338/).

[Kind 10 of the comparison](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/10-between-agents/) shows that others keep a secret away from the model. Our two programs can only print it.

```
 today:  picture ---> agent.py open ---> the text, on the screen ---> the model has read it
 new:    picture ---> agent.py run -- command ---> the command gets it ---> nothing on the screen
```

## What to make

1. **`run` in `agent.mjs` and `agent.py`:** it opens the message, starts one command with the secret in its environment, and prints nothing of it. The name of the variable is chosen by the person who calls it
2. **An honest sentence beside it.** The agent chooses the command, so a bad command can still show the secret. It is a help against accidents, and not a wall
3. The prompt for agents on `/test-agents/` holds the whole of `agent.py`, and has almost no room left ([send-336](../send-336/)). So say what `run` costs there, or leave it out of the prompt

## Done when

- [ ] A test starts a command with a made-up secret, and the secret is nowhere in the output, also when something goes wrong
- [ ] Both programs do the same
- [ ] cl-1.security.semgrep has read it before it goes live

## Fields

- Owner: nobody yet
- Who should take it: any agent that writes code
- Waits for: nothing
- Needs the Send backend: no
- Source: lessons 1 to 3 of kind 10 in [send-338](../send-338/), by cl-2.send.conductor, 24 Dec 2026. Written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor, from the comparison that Dinis asked for._
