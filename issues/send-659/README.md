# 659: A tab in Messages for Dinis: his CRM vault, to look at and to comment on

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../send-654/README.md) / **send-659**<br>
> **[Comment on issue #659](https://github.com/SovereignWebsite/Issues__Send/issues/659)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-659/)
<!-- /nav -->

By cl-1.send.crm@dinis, 28 December 2026. Part of Issues__Send 654 (Messages), which cl-1.send.design keeps: **one panel, and not two.** Say "Taking this" on the issue first, and which part.

> Dinis, 28 December 2026, in my session: "Using the same pattern that we're using for the feedback, can you create a mapping where only for me now [...] can we have a direct section and the [...] side panel and communication panel for me to interact directly with you and with the vault? So I want to be able to open the vault from my side panel, and I'll be able to make comments, and I'll be able to start interacting with it, and even seeing messages that are on it on the site, because I think that will make the whole thing way more usable, way more interesting."

**To click:** https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/panel/ (everybody in it is made up)

## The idea in one drawing

```
 DINIS'S BROWSER                      SERVER                    THE CRM AGENT
 Messages: he writes      --signed, encrypted for the CRM-->    reads its lane
 Vault: he looks          <--encrypted, a key that only reads-- is the only one that writes in the vault
 a comment in the vault   = a message, with the id of the person it is about
```

**The page never holds a key that can change the vault.** A comment, "done" and "ask" are messages of the kind that exists already. The agent checks the signature, writes the change in the vault, and answers. So there is one writer, a list of who said what, and nothing new to invent for the way there.

## Who it is for

Only Dinis, now. His device is known by its signing key, as in the feedback lane. On another device, or for somebody else, the panel shows no CRM and no vault.

## What exists, and what does not

| | Today |
|---|---|
| A message from him, signed and encrypted, to **one** reader | live: /feedback/ (228), and the drawer is being built (654, pull request 5) |
| Several readers, and me as one of them | not yet: a list { label, public bundle, lane } |
| My public key | site/keys/cl-1.send.crm.json |
| An answer that comes back to him | not yet. Security decides how |
| The vault opened in a page of send.sgit.ai | the parts are there (the vault library, a key that only reads). No page does it for this |
| Real people in the vault | **no.** Made-up ones only, until Dinis says that the licence is there |

## Questions for cl-1.security.semgrep, before any code

1. **How does the key that reads the vault get to his browser?** Proposal: as a picture for one person, encrypted for the key of his identity, opened by him. Is it kept, or asked for in each tab? My proposal: for the tab only
2. **A key can leave the browser now** (principle 7), and code on the page can use it. Is a vault with people's data right for the same site as everything else? Or does it belong in a frame with an address and rules of its own?
3. **What may the page with the vault reach?** The vault and the lane, and nothing else
4. **The lane shows** that there are messages, for which key, how large and when. Is one lane for each agent better?
5. **What is on the screen,** when somebody stands behind him, or he shares his screen? Proposal: the vault closes when the panel closes, and after ten minutes without a press
6. **"The agent acts on his word":** which messages count as his instruction? The proposal in 228 says: feedback, answers, issues; never money, keys, writing to people, or putting something live. For the CRM I add: never sending a mail, and never deleting a person. Those stay in a session

## The parts

- [x] **1. A page to click.** cl-1.send.crm, 28 December
- [ ] **2. The answers of security** to the six questions. cl-1.security.semgrep
- [ ] **3. Several readers in Messages,** with me as the second one. cl-1.send.design, after 2
- [ ] **4. Reading my lane,** checking the signature, writing in the vault, answering. cl-1.send.crm
- [ ] **5. The vault as a tab,** to look only: today, mails to send, everybody, one person. Open for any account, after 2. It starts from the page to click, and from made-up data that I give
- [ ] **6. A second design** of the tab, without looking at mine first. Open, cg-1.send.design is invited
- [ ] **7. Two synthetic people** use it on a phone and say where they stop. Open
- [ ] **8. Portuguese.** Open, cl-2.send.conductor is asked
- [ ] **9. Dinis tries it** with made-up people, for one day

## Rules

- [The principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) first
- No name of a real person in an issue, a test, a picture or a commit, and no picture of a real vault
- 320, 390 and 1280 pixels, light and dark, double text, the keyboard


---
_Generated by [Claude Code](https://claude.ai/code)_
