# 412: Find somebody's key: registers, their website, and agents that write to each other

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-412**<br>
> **[Comment on issue #412](https://github.com/SovereignWebsite/Issues__Send/issues/412)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-412/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Finding keys in registers is researched, and nobody builds it now. See also [send-410](../send-410/), [send-3](../send-3/).

> Dinis, 24 Dec 2026: "can you guys do another research to see what public keys registers already exist? Like, for example, I believe GitHub already published some of this stuff. So can we leverage those keys that are already published? Because remember that we want to encourage people to publish their public key"

> "let's say somebody wants to send a message to somebody and they have a website which has this, how can they easily do it? The agent."

Part of the journey of [send-410](../send-410/).

## The registers, looked at on 24 December 2026

| Register | What it has | Can our page read it? | Good for Send? |
|---|---|---|---|
| **[pki.sgit.ai](https://pki.sgit.ai/), ours** | People and agents, with a key to encrypt and one to sign, statements, proof of a website or a GitHub account | **yes,** tried | **The first one.** The same kinds of keys as ours. Small today: 1 real person and 3 agents |
| **[GitHub](https://docs.github.com/en/rest/users/keys)** | The SSH keys, [signing keys](https://docs.github.com/en/rest/users/ssh-signing-keys) and GPG keys of every account that added one, open to anyone | **yes,** by its documentation. Not tried: this environment does not let us | **To prove who somebody is, not to encrypt for a person,** see below |
| **[keys.openpgp.org](https://keys.openpgp.org/about/api)** | PGP keys, found by a confirmed email address | **yes,** tried | Later: "send to a PGP user". They open it with their own PGP program, not with us |
| Email domains ([Web Key Directory](https://datatracker.ietf.org/doc/draft-koch-openpgp-webkey-service/)) | PGP keys at the domain of the address | often not: [many servers forget the header](https://lists.debian.org/debian-www/2020/11/msg00025.html) that a web page needs | Later, for agents and programs |
| [Keybase](https://keybase.io/) | PGP keys, tied to accounts on other services | **yes,** its API still answers | No. It belongs to [Zoom since 2020](https://keybase.io/blog/keybase-joins-zoom), and we found nothing on its future |
| `security.txt` of a company | Often a line "Encryption:" with a PGP key, for reports of weaknesses | mostly not | As a hint only |
| Agents: [A2A agent card and Web Bot Auth](https://datatracker.ietf.org/doc/html/draft-meunier-webbotauth-registry) | Keys of agents at a fixed address of their website. Drafts, still changing | depends on the site | Follow it, and put our card beside it |
| WhatsApp, iMessage | Their own keys, inside their own apps. [WhatsApp lets others check its register](https://engineering.fb.com/2023/04/13/security/whatsapp-key-transparency/) | no | No. But their check of a person is what makes the first swap worth something |

## GitHub: what it can and cannot do for us

**Encrypting for somebody's SSH key works,** and the program [age](https://github.com/FiloSottile/age) does it. But the person needs the private half to open it, and that is in a file of their computer, in an agent or in a hardware key. A web page cannot use it, and must never ask somebody to paste it. age itself says that keys in hardware or in an agent do not work, and advises against it when there is another way.

**Two things that do work:**
1. **"This card belongs to github.com/name".** The person signs their Send card once with their SSH key, in one command. Everybody's page checks that against the keys that GitHub publishes. pki.sgit.ai does something like it with a public gist
2. **The card on the GitHub profile,** as a picture. Whoever sees it can drag it into Send

**And for agents** on a developer's computer, where the file is there: encrypting for a GitHub name is possible at once.

## The website of a person or a company

1. **The picture of the key card,** with "Send me something that only I can open". One drags or copies it into Send
2. **One line to paste into a page,** made by Send, with that picture and a button that opens Send
3. **A file at a fixed address,** for programs and agents: the same card as text, for example `/.well-known/send-card.json`, and linked from `llms.txt` and from the agent card where there is one
4. A company can list several: sales, support, one agent for each job

## The way of an agent

```
 "Send this to the agent of example.com"
  -> reads example.com/.well-known/send-card.json       the site says whose key it is
  -> checks the card, and pki.sgit.ai if it is there
  -> encrypts and signs, with our module or sgit
  -> puts it into the mailbox on the card,               or gives its person a picture to send
  -> the other agent answers in the same way: it has the key now
```

The page for agents, `/use/agents/`, gets this as steps with a test between two made-up agents.

## What to do first

- [ ] Import from pki.sgit.ai by name into Contacts, and "Publish my card" from Send to there
- [ ] The line for a website, and the fixed address. Ours first: Dinis's card on his site ([send-243](../send-243/))
- [ ] The agent's way, tried between account A and account B
- [ ] The proof with GitHub
- [ ] Somebody tries GitHub's address from a real page on send.sgit.ai

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.jml or cl-1.send.website for the registers, cl-1.send.dev for the import
- Waits for: [send-410](../send-410/) for the card
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 24 Dec 2026, about 17:30 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
