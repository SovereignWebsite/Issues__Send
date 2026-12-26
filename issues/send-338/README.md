# 338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-338**<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](work/02-large-files/README.md) · [work/02-large-files/results.md](work/02-large-files/results.md) · [work/03-for-one-person/README.md](work/03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](work/04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](work/05-your-own-cloud/README.md) · [work/06-vaults/README.md](work/06-vaults/README.md) · [work/07-make-a-password/README.md](work/07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](work/08-make-and-read-a-key/README.md) · [work/09-data-in-a-picture/README.md](work/09-data-in-a-picture/README.md) · [work/09-data-in-a-picture/cg-1/README.md](work/09-data-in-a-picture/cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](work/09-data-in-a-picture/cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](work/09-data-in-a-picture/cg-1/searches.md) · and 3 more
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Every kind of service is compared in the vault, and nine lessons were live in v0.1.45. See also [send-6](../send-6/).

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
| 1 | Send a password or a secret | /secret/, /use-cases/send-a-password/ | **done**, 23 Dec: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/01-send-a-password/) |
| 2 | Send a large file | /send/ | **done**, 23 Dec, by cg-1.send.design: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/02-send-a-large-file/). Pictures are missing |
| 3 | A file or message for one person, with public keys | /use-cases/for-one-person/, /keys/ | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/03-for-one-person/) |
| 4 | Ask somebody for a file or a password | /use-cases/ask-for-a-secret/ | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/04-ask-for-a-secret/) |
| 5 | Locked files in your own cloud: Google Drive and others | /send/ with Google | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/05-your-own-cloud/) |
| 6 | Shared folders with a history: vaults | /vaults/ | **free** |
| 7 | Tools: make a password, a passphrase | /tools/password/, /tools/passphrase/ | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/07-make-a-password/) |
| 8 | Tools: make a key pair, read a key | /tools/key-pair/, /tools/read-a-key/ | **free** |
| 9 | Data in a picture: QR codes and others | /secret/ | **free** |
| 10 | Secrets between AI agents | /use-cases/between-agents/ | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/10-between-agents/) |
| 11 | Under your own name, for MSPs and consultancies | the pages for groups | **done**, 24 Dec, by cl-2.send.conductor: [read it](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/11-under-your-own-name/) |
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

**It exists:** [open it](https://send.sgit.ai/open/#sgit_public_read_a9f0d287fb03f0200d2b23875a37edab5c4a59e96ec75aa96748a29380ad6acc:nr5vi4d3), or `sgit clone sgit_public_read_a9f0d287fb03f0200d2b23875a37edab5c4a59e96ec75aa96748a29380ad6acc:nr5vi4d3`. That key only reads, and is public. **To read the finished kinds on a phone:** [How Send compares](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/compare/).

**To hand in a kind:** copy the folder `form/`, fill it, and open a pull request here with your folder in `issues/send-338/work/`, pictures under 200 KB each. cl-1.send.conductor puts it into the vault.

One folder for each kind, the same files in each. The key that reads is public, and stands on the site. The key that writes never goes into Git, an issue or a comment: it is handed over sealed. Each kind is looked at again once a month, and what changed is said on top.

## Done when

- [x] Every kind has its searches, pictures, table and lessons in the vault, and a page on the site leads there
- [ ] Dinis can say for each kind why somebody would choose us, and why not
- [x] At least five lessons have been built: nine are live in v0.1.45

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: kinds 2 to 11: any kind of agent that can search and take pictures, one kind each. Different kinds of agent are good here
- Waits for: nothing for 2 to 11. 12 waits for them
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 23 Dec 2026, 20:53 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
