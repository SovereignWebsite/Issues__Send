# 116: Sell customised versions of Send, and make it easy to white label

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-116**<br>
> **[Comment on issue #116](https://github.com/SovereignWebsite/Issues__Send/issues/116)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-116/)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

## The idea

**Sell customised versions of Send to companies.** Our own site shows what it can do. A company can then have its own version, or reuse parts of how we work.

From Dinis, by voice, 22 Dec 2026: "one of the commercialization angles of this is to sell customized versions of this", and "we're going to make it very easy to white label".

**This is one of the core parts of the business, not a side idea** (Dinis, the same day). There are two:

| | What we sell | To whom |
|---|---|---|
| **For everyone** | Send itself, paid after the value, see [send-82](../send-82/) | People, and their agents |
| **For companies** | A version of their own, and keeping it current: their brand, with our latest features | Companies that use our open source, and want us to maintain it for them |

Dinis expects a lot of the value in the second one. A company's repository may be private: "that's okay, right? It's not a problem. Because it's customer."

White label means that a company runs Send under its own name, look and address.

## Why everything is public

**It is on purpose.** The site, the designs, the admin section and these issues are open.

- The code is open source anyway.
- Public files are simple and fast to serve.
- **This repository is our example.** A company can see how we design, test and release before it buys anything.

What is never public has not changed: customers' data, keys, and weaknesses that are not fixed yet. See [send-16](../send-16/).

```
 OUR SITE, IN THE OPEN                 A COMPANY'S OWN VERSION
 the app, the designs        ------>   its name, look and address
 the way we work: issues,    ------>   the parts it wants to reuse
 user stories, releases
                                       what it pays for: making it theirs,
                                       and keeping it up to date
```

## What this means for the work we do now

- **The code is built from parts that can be shared and swapped.** That is [send-139](../send-139/), and everything here depends on it.
- **Name, logo, colours and address in one settings file,** and not spread over the pages. The themes in [send-113](../send-113/) and the switch in [send-114](../send-114/) are the start.
- **Each of the four modes in [send-62](../send-62/) can be turned off.** A company may want only one.
- **Where files are stored can be changed.** A company may bring its own storage.
- **The way of working can be copied.** GitHub-Issues-FS, [send-57](../send-57/), is already built like that.

## What we have already

We published the same model for another site: [Fork My Knee Score](https://newsroom.sgit.ai/articles/fork-my-knee-score.html). Anyone may copy it and make it theirs, and pay someone to keep it current.

Two more on the business: [Selling less code](https://newsroom.sgit.ai/articles/selling-less-code.html) and [Pay the project](https://newsroom.sgit.ai/articles/pay-the-project.html).

## Small tasks

- [send-149](../send-149/) Describe what a customer gets when we keep their version up to date
- [send-117](../send-117/) Use cases: examples of Send under other brands
- [send-139](../send-139/) Build Send from versioned web components

## To decide

1. What does it cost? Only Dinis sets a price.
2. Who is the first company we would build one for?

## Done when

- [ ] A second version of Send, with another name and look, runs from the same code by changing settings only
- [ ] A page explains what a company can get, and what it can already copy for free
- [ ] The two questions above are answered

## Fields

- Owner: not set
- Account: other
- Platform: any
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The section on what this means for our work was written by cl-1.send.conductor
- Related: [send-4](../send-4/), [send-16](../send-16/), [send-57](../send-57/), [send-62](../send-62/), [send-82](../send-82/), [send-89](../send-89/), [send-139](../send-139/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
