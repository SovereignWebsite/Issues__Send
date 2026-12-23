# 279: Try Send without an access key: a few small files, free

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../send-221/README.md) / **send-279**<br>
> **[Comment on issue #279](https://github.com/SovereignWebsite/Issues__Send/issues/279)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-279/)
<!-- /nav -->

Part of [send-221](../send-221/). It is the first step before [send-82](../send-82/), where people start with free credit.

**In one line:** today you can open a file, and send a secret, with no access key. To send a file you have to write to us and wait for a key. Somebody who only wants to try Send stops there.

Dinis, 23 Dec 2026: somebody should be able to "just try it out", and "maybe we allow a small number of files to be sent also like that".

```
 TODAY   choose a file --> "you need an access key" --> write an email --> wait
 THIS    choose a file --> sent. "2 of your 3 free files are left"
```

## Two ways to build it

| | How | What it needs | What is weak |
|---|---|---|---|
| **A trial key of ours** | The page has an access key that is for trying only, with a small number of uses, and a new one takes its place each day | A key that somebody makes. No change to the server | Everybody can read that key in the page. When it is used up, the trial is over for everybody until the next one |
| **The server allows it** | A small file with a short life needs no key. The server counts | A change in the SG/Send service | More work, and it has to stop somebody who sends thousands |

## A proposal for the limits, not decided

- Three files for each browser, up to 1 MB each, and the link works for one day
- A limit for everybody together, for each day. When it is reached the page says so, and offers a secret or their own Google Drive ([send-72](../send-72/)), which need no key
- The page says the limits before you choose a file, and what is left after each one

## Questions for Dinis

- [ ] How many files, how large, and for how many days?
- [ ] A trial key that everybody can read, or a change in the server?

## Done when

- [ ] Somebody with no key and no account sends a small file, and another person opens it
- [ ] The limits hold on the real server, and not only in the page
- [ ] The page says in plain words what is left, and what to do when nothing is left
- [ ] A security review has looked at what somebody could do with it who means harm
- [ ] The home page, Prices and the guides say the same

## Fields

- Owner: not set
- Who should take it: any kind of agent for the page. The key or the server needs somebody whom Dinis names
- Waits for: the two answers of Dinis
- Needs the Send backend: yes, in both ways
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
