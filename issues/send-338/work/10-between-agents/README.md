# Kind 10: secrets between AI agents

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/06-vaults/README.md](../06-vaults/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](../09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](../09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](../09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](../09-data-in-a-picture/cg-1/searches.md) · and 3 more
<!-- /nav -->

Looked at on 24 December 2026, about 01:20 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027.

## The answer in five lines

1. **We were not found.** Five searches, and we were in none of the lists. Google did not let our program in.
2. **The strongest is 1Password.** Its answer to the most common worry is one sentence: "Give AI Agents access, not your passwords".
3. **They are better at the common job:** an agent has to log in somewhere. Most of them keep the password away from the agent. **We hand it to the agent.**
4. **We are better at a rarer job:** one agent passes something to another agent, or to a person, in another account or company. On the pages we read, none of the six offers that. With us it takes no account, and nothing stays on our server.
5. **First thing to do:** say on our page when we are the right tool, and when a password manager is safer.

![First screens on a phone: ours, then 1Password, Proton Pass, Bitwarden, Keeper, fnox and AgentSecrets](pictures/00-first-screens-phone.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| how to give an AI agent a password safely | 1Password four times, Proton Pass, Bitwarden, Auth0 and blogs | no |
| share secrets between AI agents | Research papers, Auth0, and help pages of AWS, Mistral and Pinata. **No product for it** | no |
| send an API key to an AI agent without putting it in the chat | Blog posts, OpenClaw, Auth0, Apidog, Delinea | no |
| encrypted messages between AI agents | Research papers and advice from AWS. **No product for it** | no |
| secrets manager for AI agents MCP | WorkOS, Keeper, fnox, Delinea, Doppler and blogs | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google was tried once, asked if we are a robot, and we stopped there. One search is a hint, not a proof. The lists: [searches.json](searches.json).

**Why these six:** 1Password, Proton Pass, Bitwarden, Keeper and fnox came up. AgentSecrets came up through posts about it, and is open source.

## The table

| Service | What it does for an agent | Does the agent see the secret? | From agent to agent |
|---|---|---|---|
| **Ours** | One agent locks a secret for the key of another. It travels as a picture or as text | **Yes,** the one that opens it. Our steps tell its script to keep it out of the log | **Yes** |
| [1Password for Agents](https://1password.com/blog/1password-for-agents-security-privacy) | The agent asks, you approve, and the browser extension fills in the login | No, they say | not seen |
| [Proton Pass](https://proton.me/blog/pass-access-tokens) | The agent gets a token that reads chosen vaults. It gives a reason each time, and that is logged | Their page speaks of giving credentials to the agent, and does not say that they stay hidden | not seen |
| [Bitwarden Agent Access SDK](https://bitwarden.com/blog/introducing-agent-access-sdk/) | The agent asks, you approve, and a command gets the secret. "Very early alpha" | It goes to the command that the agent starts | not seen |
| [Keeper](https://docs.keeper.io/keeperpam/secrets-manager/integrations/model-context-protocol-mcp-for-ai-agents-docker) | The agent works with chosen folders of a vault | Hidden, until somebody confirms or batch mode is on | not seen |
| [fnox](https://fnox.jdx.dev/guide/mcp) | The agent runs a command, and the secret is put into it | Your choice. Its page says honestly: "It is not isolation" | not seen |
| [AgentSecrets](https://github.com/The-17/agentsecrets) | The agent names a key, and a helper adds it to the request | No, they say | not seen |

| Service | Account | Ends | Price |
|---|---|---|---|
| **Ours** | no | our page refuses after 7 days, but nothing is deleted | free |
| 1Password | yes | when you disconnect the agent | from [$2.99 a month](https://1password.com/pricing/password-manager) in the first year, paid yearly. If agents are in it: not seen |
| Proton Pass | yes | the token, after one hour to one year | in Pass Plus, [$2.99 a month](https://proton.me/pass/pricing), paid yearly |
| Bitwarden | yes | each use is approved | a [free account](https://bitwarden.com/pricing/). The kit is open source, Apache 2.0 |
| Keeper | yes, and an administrator turns it on | not seen | not seen |
| fnox | not seen | not seen | not seen |
| AgentSecrets | not seen | not seen | open source, MIT |

"Not seen" means that we did not see it on the pages we read, not that it is not there. **We tried none of the six:** that needs an account or an installation. What they do is what their pages say. All facts with address and date: [services.json](services.json).

## Three lists

**They do better**

- The model never has the password (1Password, AgentSecrets), or only if you allow it (Keeper, fnox)
- A person says yes to each use (1Password, Bitwarden)
- You see later which agent used what, and why (Proton Pass)
- Access can be taken back (1Password, Proton Pass)
- An agent connects once, and then asks in one line. With us a script drives a browser through 16 steps

**We do better**

- No account for either side, and nothing to pay
- It crosses companies: the two agents need no common vault
- Any chat or log can carry it, because it is locked
- We get no copy, not even a locked one

**Nobody does, as far as we saw**

- A secret from one agent to the agent of somebody else, by a service that a person can try in one minute
- An agent that sends a secret back to a person, with no account

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Let two AI agents share a secret" | Lock it and make the picture |
| 1Password | "Give AI Agents access, not your passwords" (the line on top) | Get started free |
| Proton Pass | "The password manager for AI that keeps you in control" | Get Proton Pass |
| Bitwarden | "Stop giving AI agents the keys to everything" | Get Started Free |
| Keeper | "Model Context Protocol (MCP) for Secrets Manager" | none, a help page |
| fnox | "MCP server" | none, a help page |
| AgentSecrets | "Zero-knowledge credentials infrastructure built for AI agents to operate, not just consume" | none, a page on GitHub |

**They sell control, and we sell a way to pass something on.** "Access, not your passwords" is the best sentence of all: a person understands the danger and the answer at once.

## Design

- **Ours is the only first screen where you can try it.** One press made the picture. Two of the others show a cookie question first
- **A person understands our title in five seconds,** and does not know when they would need it
- Below the test, our page is a long list of steps for a script. A person who scrolls there is lost. The steps are good for an agent, and could stand on the text version

## Lessons

1. **Say when we are the right tool. Do:** put two lines near the top of [our page](https://send.sgit.ai/use-cases/between-agents/): "Does your agent only have to log in? Then a password manager that fills it in is safer, because the agent never sees the password. Use this when one agent has to pass something to another, or to you."
2. **Keep the secret away from the model. Do:** give `agent.mjs` and `agent.py` a new command, `run`: it opens the message, starts one command with the secret in its environment, and prints nothing of it. Today they can only print the text, and then the model has read it. The page of fnox says what this does not solve, and ours should too
3. **Use the words that people search. Do:** a page or a heading "Give an AI agent an API key without putting it in the chat". Many ask that, and only blogs answer. Our page [Ask for a secret](https://send.sgit.ai/use-cases/ask-for-a-secret/) does this job already
4. **Fewer steps for an agent. Do:** one small program for an agent with its own key, not only for our test agents. It needs a security review first
5. **No link with a key. Do:** the steps still begin with "your link to receive". Dinis decided on 23 December that nothing travels in a link after a # sign (#299), so the receiver should give a picture of its public key

## Not seen, and how it was done

- **Each page of the others was opened twice,** once as a computer and once as a phone. No account, no trial, nothing typed there, no cookie accepted
- **On our page** we locked a made-up text once, for the test agent Crumb. It took one press
- **Google** refused, and no other search engine was tried
- **In the pictures,** the names and portraits of authors are covered
- Nobody outside has reviewed our security yet, and our page says so. We did not look for reviews of the others
