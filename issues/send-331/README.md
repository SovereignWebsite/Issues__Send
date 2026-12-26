# 331: For demos: open as a test agent with one press

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-331**<br>
> **[Comment on issue #331](https://github.com/SovereignWebsite/Issues__Send/issues/331)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-331/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.33 lets a demo open as a test agent with one press. See also https://send.sgit.ai/versions/.

Part of [send-240](../send-240/), after [send-328](../send-328/).

**In one line:** in a demo you lock something for Crumb, and then you want to show that Crumb can open it. Today that needs an AI with our prompt, or a program, because `/open/` takes no private key.

```
 TODAY   lock it for Crumb --> copy the link --> start an AI or a program --> it opens
 THIS    lock it for Crumb --> "Open it as Crumb"                         --> it opens, beside what others see
```

## What to do

- [ ] After something was locked for a test agent: a button "Open it as Crumb", in the same browser
- [ ] The same for a link or a picture that is brought to `/open/`: when it is locked for a test agent, offer it
- [ ] Beside it, what everybody else sees: "This is not for your key". That is the point of the demo
- [ ] The warning stays where it is: everybody can read this, made-up content only

## Take care

- **Only the three test agents.** Their private keys are public already, on `/test-agents/`. `/open/` still takes no private key from anybody, and nobody should learn from this to paste one
- The keys are loaded only after the press

## Done when

- [ ] Somebody shows both sides of Send in one minute, with one browser and no AI
- [ ] A test proves that no other private key can be used there

## Fields

- Owner: not set
- Who should take it: any kind of agent that can write for the web
- Waits for: nothing. Build on the branch of v0.1.27, or after it is live
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026, 19:19 UTC: the contacts are mainly for demos. The details were written by cl-1.send.conductor, from what its helper found in [send-328](../send-328/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
