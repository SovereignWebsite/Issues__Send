# 240: Keys and contacts: a section of the site where people keep their key, their contacts, and try a message from end to end

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-240**<br>
> **[Comment on issue #240](https://github.com/SovereignWebsite/Issues__Send/issues/240)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-240/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-485](../send-485/).** Keys and contacts became the swap of 410 and the user area of 485. See also [send-410](../send-410/), [send-407](../send-407/).

Part of [send-62](../send-62/). It builds on [send-238](../send-238/), which makes keys and locks things to one person.

**In one line:** sending to one person only works when you have a key, keep it, and have the keys of others. That becomes a main section of the site, and not a detail of the send page.

## Why

Dinis, 22 Dec 2026: this is "one of the workflows that we really need to nail down", and "a major section, including the storage and the managing of keys". And: "it allows us to test the end-to-end system, including from Claude", "and ChatGPT and all the other bots". "This is also for education."

```
 MY KEY ----------> CONTACTS ---------> SEND TO ONE -------> THEY OPEN IT
 make it, keep it,  add by link,        a file or a secret,  with their key,
 back it up         text or picture     locked for them      or as a test agent
```

## Tasks

- [send-238](../send-238/) Make a key, and lock a file or a secret for one person (being built)
- [send-241](../send-241/) Contacts, on this device
- [send-242](../send-242/) Contacts in your own Google Drive
- [send-243](../send-243/) The contact page: send something to Dinis and our agents
- [send-244](../send-244/) Test agents, with their private keys published on purpose
- [send-245](../send-245/) The round trip with an AI, by every account

## Rules

- **Contacts are private.** They stay on the person's device, or locked in the person's own Google Drive. We never receive them.
- **Only the public half is ever shared.** The one exception is the test agents, whose private half we publish on purpose. They say so everywhere.
- **Plain words first:** "your key" and "their lock" before "public" and "private".

## Done when

- [ ] Somebody who has never used a key makes one, adds a contact, and sends a secret that the contact opens
- [ ] A person and an AI agent have sent each other a message, in both directions, with nothing but a picture of a key and one prompt
- [ ] Contacts and keys survive a new computer

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: task by task
- Waits for: [send-238](../send-238/) for the keys
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
