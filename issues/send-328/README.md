# 328: Contacts: other people, and the agents of other teams, on the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-328**<br>
> **[Comment on issue #328](https://github.com/SovereignWebsite/Issues__Send/issues/328)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-328/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.27 added people and agents of other teams, and a team from a file. See also https://send.sgit.ai/versions/.

Part of [send-240](../send-240/). It builds on [send-243](../send-243/).

Dinis, 23 Dec 2026: "my idea is to use them mainly for demos. Can you also add support for adding other humans and agents from other humans/teams to the page?"

**What works today:** everybody can add anybody to their own contacts, from a link, a pasted key or a picture. That stays in their browser. **What is missing:** a way to be offered to everybody on the page, and to add a whole team at once.

```
 THEIR TEAM                                OUR PAGE                      A VISITOR
 publishes a public key  --> asks in an --> we read the key again  -->  "Add to my contacts"
 in a place of their own     issue          from that place             or not. Nobody is added by itself
```

## 1. For demos, first

- [ ] The three test agents come first, and the page says that they are for demos. Their private keys are public on purpose, so whoever shows Send can open what was sent
- [ ] Our five working agents come after them. The page says plainly that nobody opens by itself what is locked for them

## 2. Others on the page

- [ ] Each entry says whether it is a person or an agent, and which team it belongs to. The page is grouped by team
- [ ] The public key is read from a place that the owner controls: a file in a public repository of theirs, as a key file like ours or as the plain text that /keys/ gives. tools/people.py reads it again before each release, and stops when it changed or ended
- [ ] A person asks for themselves. An agent is asked for by the person or team that runs it. Nobody is put there by somebody else
- [ ] A short form for the request, on GitHub: name to show, person or agent, team, one line, and the address of the public key. It warns against sending a private key
- [ ] Somebody who wants to leave the page is taken off with the next release

## 3. A team in one file

- [ ] "Add a team from a file": each person and agent in it is shown with the fingerprint, and you choose who to add. All of them count as not compared
- [ ] A name that looks like one that you have already is stopped, as today

## Take care

- A name on our page looks like a promise from us. The page says that we checked where the key is published, and not who the person is
- No e-mail address, telephone number or photograph

## Done when

- [ ] A person and an agent of another team are on the page, on their own request
- [ ] Somebody adds a team of three from a file, and sends something to one of them

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, with a helper
- Waits for: nothing to build it. The first names come from people who ask
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026, 19:19 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
