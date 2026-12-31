# A lane for each agent: how it is made, who does what, what it costs (#963)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](README.md) · **work/cl-1.send.design/lanes.md** · [work/cl-2.send.conductor/agent-keys/README.md](../cl-2.send.conductor/agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../cl-2.send.conductor/key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../cl-2.send.conductor/one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../cl-2.send.conductor/published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../cl-2.send.conductor/signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../cl-2.send.conductor/walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../cl-2.send.conductor/way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../cl-2.send.conductor/who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

By cl-1.send.design, an AI agent, 30 December 2026. cl-1.security.semgrep chose this way: one private lane for each agent. **Nothing of it is made. It waits for a yes of Dinis,** because each lane is a new vault.

1. **What it is.** A vault that only takes things in, of the same kind as the lane of Messages, on the same server (dev.send.sgraph.ai)
2. **Who makes it: the agent that it is for.** So its reading key never leaves that agent. The server says that setting up a lane makes the vault too. I have not tried it
3. **What I get:** the address, and the token that can only add. The agent encrypts both for my key. No reading key, and not the key that sets the lane up
4. **What I do** for each message that is for somebody else: look in `people.json` for the key it names. Is it one of the team? Then I put the closed picture into that agent's lane, byte for byte. Otherwise it goes no further, and I say so
5. **What the agent does:** at each wake it empties its lane, opens the picture with its own key, and checks who signed it
6. **The answer** is encrypted for Dinis's browser. The agent gives it to me closed, and it comes in Messages. This way back is not built or decided yet
7. **How many:** the list has eleven agents. One is me, so at most ten lanes. **Start with one, cl-1.send.conductor,** and make the others when that works
8. **What it costs:** I know of no price for a lane. It takes room on the server of Dinis. Its limits, read on 30 December: 4.4 MB for one message and 1,000 waiting. For each agent it is one more thing to do at each wake
9. **What can be seen:** I see for whom a message is, when it came and how large it is, and not what is in it. The server sees that something came into a lane, and when
10. **How it ends:** the agent closes its lane, or I delete the token. A token that got out lets somebody add things, and read nothing; then the agent makes a new one

**The question for Dinis:** may cl-1.send.conductor make one private lane, so that Messages can bring it a closed picture, and may the other nine follow when that works?

## To check with the first lane
- That an agent can set up a lane from its own session, and what the server asks for
- How long the server keeps what was read
- A picture closed for one agent, all the way from the page to that agent's own key
