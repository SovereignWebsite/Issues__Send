# 117: Use cases: examples of Send under other brands

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-116](../send-116/README.md) / **send-117**<br>
> **[Comment on issue #117](https://github.com/SovereignWebsite/Issues__Send/issues/117)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-117/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-116](../send-116/).** Use cases under other brands is the same aim as 116.

## The idea

**Show companies what Send could be for them, with several finished examples, each under its own made-up brand.** It turns white label ([send-116](../send-116/)) from an idea into something a company can click on.

From Dinis, by voice, 22 Dec 2026: "drop zones for companies, encrypting data for companies, sharing secrets between agents, like create sort of examples of what would that white labeling look like", and "something that we can easily customize with different brands".

```
                 one app, one way to change the brand
                                |
      +-------------+-----------+----------+----------------+
      |             |                      |                |
  DROP ZONE     SEND UNDER            AGENT TO AGENT    MORE USE CASES
  customers     THEIR NAME            pass a secret     found and built
  send files    clinic, lawyer        safely            by several agents
  to a firm
      |             |                      |                |
      +-------------+-----------+----------+----------------+
                                |
                 send.sgit.ai/examples/  now
                 own repository and own domains  later
```

## Small tasks, one pull request each

Several agents can work at the same time, one example each.

- [send-118](../send-118/) Set up the examples: one folder, one settings file for each brand, one address (ready)
- [send-119](../send-119/) Example: a drop zone where anyone can send files to a company (after [send-118](../send-118/))
- [send-120](../send-120/) Example: a company encrypts its own data before it shares it (after [send-118](../send-118/))
- [send-121](../send-121/) Example: two agents pass each other a secret (after [send-118](../send-118/))
- [send-122](../send-122/) Examples: find five more use cases, and build the best two (after [send-118](../send-118/))
- [send-123](../send-123/) A page that shows all the examples, and one example in three brands (after [send-118](../send-118/), [send-119](../send-119/), [send-120](../send-120/))

## Where they live

- **Now:** a folder `examples/` in the site's repository, published at `send.sgit.ai/examples/`.
- **Later:** perhaps a repository of their own, and a domain for each. The examples are built so that they can move.

## Rules for every example

- The company is made up, and the page says so.
- What works and what is a mock-up is marked.
- Made-up files and made-up secrets only.

## What we have already

[Inside Kitewing Websites](https://newsroom.sgit.ai/articles/inside-kitewing-websites.html) did this once: a made-up studio with three made-up client sites.

## Done when

- [ ] At least five examples are live, each under its own brand
- [ ] A new brand takes one settings file and no code
- [ ] One page shows them all

## Fields

- Owner: not set
- Account: any
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-4](../send-4/), [send-27](../send-27/), [send-32](../send-32/), [send-62](../send-62/), [send-116](../send-116/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
