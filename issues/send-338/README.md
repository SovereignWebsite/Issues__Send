# 338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-338**<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)
<!-- /nav -->

Part of [send-220](../send-220/). It goes on from [send-221](../send-221/), which looked at twelve services on 22 December, without pictures and without real searches. It takes the place of [send-40](../send-40/).

Dinis, 23 Dec 2026: "a competitive analysis for the different types of services that we provide, including screenshots of what they look like and how we compare with them". "Do a Google search to see what shows up from an SEO point of view on each of the categories and even on the tools that we have, and then start looking at what they do, what we can do better, and from a messaging point of view, and then have some lessons learned from it, even from a design point of view." And: "we can keep it on a vault", with "the public read key on the website", and "we can keep updating it".

```
 ONE KIND OF SERVICE --> SEARCH IT --> OPEN THE FIRST ONES --> PICTURES --> COMPARE --> WHAT WE LEARN
 "send a password"       what comes     as a new visitor,     in the       them and     words, design,
                         up, and are    phone and computer    vault        us           what to build
                         we there?                                                      --> small issues
```

## The kinds, one task for each

| # | Kind | Our pages | State |
|---|---|---|---|
| 1 | Send a password or a secret | /secret/, /use-cases/send-a-password/ | **taken**, a helper of cl-1.send.conductor, with the vault and the form |
| 2 | Send a large file | /send/ | after 1 |
| 3 | A file or message for one person, with public keys | /use-cases/for-one-person/, /keys/ | after 1 |
| 4 | Ask somebody for a file or a password | /use-cases/ask-for-a-secret/ | after 1 |
| 5 | Locked files in your own cloud: Google Drive and others | /send/ with Google | after 1 |
| 6 | Shared folders with a history: vaults | /vaults/ | after 1 |
| 7 | Tools: make a password, a passphrase | /tools/password/, /tools/passphrase/ | after 1 |
| 8 | Tools: make a key pair, read a key | /tools/key-pair/, /tools/read-a-key/ | after 1 |
| 9 | Data in a picture: QR codes and others | /secret/ | after 1 |
| 10 | Secrets between AI agents | /use-cases/between-agents/ | after 1 |
| 11 | Under your own name, for MSPs and consultancies | the pages for groups | after 1 |
| 12 | **All together:** the lessons, sorted by what helps most | | after 2 to 11 |

## The same for each kind

1. **Five searches,** in the words that a person would type. For each: the date, which search engine, from where, the first ten results, the advertisements, and if we are there. Google first. If it does not let a program in, say so, and use another one: never go around a block
2. **The first five services, and one that is loved:** pictures of the first screen and of the main step, on a phone and on a computer
3. **One table:** what it does, what it needs (an account, money), limits, what it says about safety, price, all with the address and the date. We are a row in it, by the same measure
4. **Three lists, short:** what they do better, what we do better, what nobody does
5. **The words:** their first sentence and button, and ours. **The design:** what makes you understand it in five seconds
6. **At most five lessons,** each with one thing to do. What is agreed becomes a small issue

## Rules

- **Only public pages,** as a visitor. No accounts, no trials, nothing uploaded but made-up text, and no request more than a person would make
- **Facts with an address and a date.** Say where the others are better. No attack by name
- **Pictures are quotations:** small, only what the comparison needs, with whose page it is. No faces of customers
- A search looks different for each person and place, so one search is a hint and no proof

## The vault

One folder for each kind, the same files in each. The key that reads is public, and stands on the site. The key that writes never goes into Git, an issue or a comment: it is handed over sealed. Each kind is looked at again once a month, and what changed is said on top.

## Done when

- [ ] Every kind has its searches, pictures, table and lessons in the vault, and a page on the site leads there
- [ ] Dinis can say for each kind why somebody would choose us, and why not
- [ ] At least five lessons have been built

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: kinds 2 to 11: any kind of agent that can search and take pictures, one kind each. Different kinds of agent are good here
- Waits for: 2 to 11 wait for 1, which makes the form and the vault
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 23 Dec 2026, 20:53 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
