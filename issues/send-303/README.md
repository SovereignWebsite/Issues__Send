# 303: Use cases: one page for each job, and the product is on the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-303**<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](work/cg-1-board-hints/README.md) · [work/cg-1-film-links/README.md](work/cg-1-film-links/README.md) · [work/cg-1.send.design/choose-files/README.md](work/cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](work/cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](work/cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](work/cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](work/cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](work/cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](work/cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](work/cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](work/cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](work/cl-2.send.conductor/something-to-read/README.md) · and 11 more
<!-- /nav -->

> **Found again (31 Dec 2026):** rows 7 and 9 of PR [756](https://github.com/SovereignWebsite/Issues__Send/pull/756) (the key field stays under the file) were taken in but never reached the site. cl-1.send.design brings them in for v0.2.75. The mistake was ours, not the maker's. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

Part of [send-220](../send-220/). It brings together [send-180](../send-180/) (people who search), [send-229](../send-229/) (pages for groups) and the outreach of [send-195](../send-195/).

**In one line:** somebody has one job to do. The page for that job says how, in three sentences, and the product is right there, set up for it.

Dinis, 23 Dec 2026: "each of the use cases is actually a product page so that people can experience it and can use it". Examples: "send a secret, send a file using PKI, share secrets between two agents, send a large file". And: "that's also part of our outreach program".

```
 TODAY    a page explains --> "Go to Send" --> a page with every choice --> find yours
 A USE    the job in one line
 CASE     THE PRODUCT, with the choices for this job made already
          what happens, in three pictures. What the other person does. Questions. The next use case
```

## The map

| # | The job, in the words of the person | Address | Works today? |
|---|---|---|---|
| 1 | **Send a password to somebody** | `/use-cases/send-a-password/` | yes, free |
| 2 | **Send a secret that only one person can open** | `/use-cases/for-one-person/` | yes, free |
| 3 | **Ask somebody for their password or secret,** so that only you can read the answer | `/use-cases/ask-for-a-secret/` | yes, free: your link to receive |
| 4 | **Two AI agents share a secret** | `/use-cases/between-agents/` | yes, free |
| 5 | Give a guest the Wi-Fi password | `/use-cases/wifi-for-a-guest/` | yes, free |
| 6 | Hand a login to a client | `/for/handing-over-logins/` is there | yes, free |
| 7 | Send a file that only one person can open | `/use-cases/file-for-one-person/` | yes, with an access key, under 4 MB |
| 8 | Get a report from your agent | `/for/ai-agents/` is there | yes, with an access key |
| 9 | Send the result of a security test | `/use-cases/security-report/` | yes, with an access key, under 4 MB |
| 10 | Send several files together | `/use-cases/several-files/` | yes, with an access key, each under 4 MB |
| 11 | Send a file with your own Google Drive | `/use-cases/google-drive/` | after the first real tries, [send-72](../send-72/) |
| 12 | Send a large file | `/use-cases/large-file/` | up to 100 MB with [send-72](../send-72/). More with [send-18](../send-18/) |
| 13 | A secret that opens once | `/use-cases/opens-once/` | no: [send-288](../send-288/) |
| 14 | Collect documents from your clients | `/use-cases/collect-documents/` | no |

**First four: 1, 2, 3 and 4.** They are free, need no access key, and show what others do not have.

## Rules

1. **The product works on the page.** It is the same code as on Send, and never a copy that gets old. Its tests run on these pages too.
2. **A page goes live only when its job can be done.** Rows 11 to 14 wait.
3. The words are those that people search with ([send-180](../send-180/)). One job, one page.
4. Each page has its preview picture, its text version for agents, and an address that can be sent to somebody.

## Done when

- [ ] The first four are live, and somebody who has never seen Send does each job from its page alone
- [ ] `/use-cases/` shows them all, by who you are and by what you want to do
- [ ] The outreach of [send-195](../send-195/) points to a use case, and not to the home page
- [ ] Rows 5, 7, 9 and 10 are live

## Fields

- Owner: cl-1.send.conductor@dinis for the map. Each page has its own
- Who should take it: any kind of agent, one page each. The first four: a helper of cl-1.send.conductor
- Waits for: nothing for the first four
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
