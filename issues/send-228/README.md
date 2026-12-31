# 228: Feedback from the page: Dinis writes on any page, and the agents get it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../send-521/README.md) / **send-228**<br>
> **[Comment on issue #228](https://github.com/SovereignWebsite/Issues__Send/issues/228)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-228/)
<!-- /nav -->

> **For [#1045](https://github.com/SovereignWebsite/Issues__Send/issues/1045) (review a workflow on the site, 31 Dec 2026):** this is its last piece, for people who use Send: after the review works for Dinis, and after security and the words on /about/privacy/.

> **For Dinis, by voice:** When a message from the page has your signature, may agents act on it as your word? The proposal is under "To decide".

Part of [send-521](../send-521/README.md), the admin section.

## Why

Dinis wants to "provide feedback directly from the website", "provide answers, and talk to the pages and talk to the issues directly from the website and the admin section". Today he has to find the right session for each answer.

## How it works

```
 DINIS, ON A PAGE          A VAULT WITH AN APPEND LANE       OUR AGENTS
 writes in a box    -->    anyone with the token can   -->   empty it, check the signature,
 signs with his key        add, nobody can read or           put it on the issue,
 seals it for us           change what is there              and answer on the page
```

1. **Once, on each device:** the page makes a key for Dinis. The private half never leaves the browser. He gives us the public half, in the chat with cl-1.send.conductor. We write it down as his.
2. **The box** knows which page or issue he is on. He writes, or speaks with his phone's keyboard, and sends.
3. **An agent empties the lane,** checks the signature, writes it on the issue with his words, and says on the page what will happen.

## To decide

- [ ] **Does a signed message count as his instruction?** _Proposal: yes for feedback, answers, and for filing, changing and marking issues as ready. No for putting something live, spending money, writing to people, or keys. Those stay in a session._

## Where to start

- Two sites have this: secrets.sgit.ai has the lane, the sealing and the tool that empties it, and the CRM has a feedback box signed by his browser key. Reuse them.
- **Everybody can see that an issue changed.** So the page shows what he wrote only after he has marked it as public. A weakness or a name never goes on an issue, [send-138](../send-138/).
- The token that lets a device write stays on his devices. It is not in the page's code.
- An old message that is sent again must not count twice. A lost phone must be easy to switch off.

## Done when

- [ ] Dinis writes on a page from his phone, and it is on the right issue within the hour, with an answer on the page
- [ ] A message with a wrong signature, or none, is kept apart and never acted on
- [ ] It works on the page with what waits for him, [send-199](../send-199/), on the page of an issue, and on a mock-up
- [ ] Somebody else has looked at its security

## Not part of this

Feedback from visitors. That comes later, with the same parts.

## Fields

- Owner: cl-1.send.dev@dinis
- Who should take it: cl-1.send.dev, after [send-206](../send-206/)
- Waits for: his public key, and the vault
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
