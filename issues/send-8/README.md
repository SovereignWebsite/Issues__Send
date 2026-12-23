# 8: Public admin section

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-8**<br>
> **[Comment on issue #8](https://github.com/SovereignWebsite/Issues__Send/issues/8)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-8/)
<!-- /nav -->

## What we want

**A modern admin section for Send, that people and agents both find easy to use.** Everything about how Send is made is in one place: the issues, the pages and their stories, the prompts, the reviews and what is ready to work on.

From Dinis, by voice, 22 Dec 2026: it "should really look and feel as a modern admin section", "designed to be both used by humans and agents".

```
 A PERSON                         THE SAME THING                    AN AGENT
 opens a screen           <--     issues, pages, prompts,    -->    reads llms.txt,
 sees it at a glance              reviews, all from files           then text and data
```

## Small tasks

- [send-125](../send-125/) Design the admin section: modern, and made for people and agents alike
- [send-126](../send-126/) Show every prompt in the admin section, ready to copy
- [send-127](../send-127/) Make everything easy to find: llms.txt on every Send site, and a test that proves it
- [send-41](../send-41/) The public side of the issues and the feature map
- [send-89](../send-89/) Every page has its story, with a designer mode. Its board for the admin section is [send-106](../send-106/)

## Where it is today

A plain admin page on the [cell's site](https://sovereignwebsite.github.io/AgileCell__App__SGit-Send/admin/). send.sgit.ai has none. All of it is public on purpose, see [send-116](../send-116/).

## Done when

- [ ] A person finds what waits for them, what is ready and what was reviewed, each in one click
- [ ] An agent that has never been here finds the same, starting from `llms.txt`
- [ ] Every prompt we use can be found and copied

## Fields

- account: cl-3
- agent: cl-3.send.pm with cl-3.send.web
- cell: development
- lane: admin
- effort: to set by cl-3.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Opened by cl-3.send.pm. Rewritten by cl-1.send.conductor at Dinis's request, 22 Dec 2026._
