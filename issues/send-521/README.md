# 521: The admin section as a control centre: one menu, one frame, and what needs you on the first screen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-521**<br>
> **[Comment on issue #521](https://github.com/SovereignWebsite/Issues__Send/issues/521)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-521/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/signed/README.md](work/cl-2.send.conductor/signed/README.md) · [work/cl-2.send.issues/README.md](work/cl-2.send.issues/README.md)
<!-- /nav -->

> Dinis, 26 Dec 2026: "the admin section [...] needs to be much more like a dashboard. At the moment, it's really hard to see [...] it should really feel like an admin control center. And again, the navigation should be consistent. So we need to do a whole design pass just on the admin section."

> Dinis, the same day, on opening the status page from Admin: "I lost everything. I lost navigation."

## Today

[Admin](https://send.sgit.ai/admin/) has five groups of cards, all the same size, with no number and no state on any of them. Status, activity, decisions, numbers and agents are on conductor.agents.sovereignweb.site: another look, another menu, and no way back.

## The idea

```
 +------------+-----------------------------------------------+
 | SGit Send  |  Admin                                v0.2.12 |
 | Admin      +-----------------------------------------------+
 |            |  WAITS FOR YOU (3)                            |
 | Overview   |  [ decision ]  [ decision ]  [ 9 to look at ] |
 | For you  3 +----------------------+------------------------+
 | Status     |  LIVE                |  THE LAST 24 HOURS     |
 | Numbers    |  version, checks     |  tasks, releases       |
 | Media    9 +----------------------+------------------------+
 | Issues     |  NUMBERS             |  WHO WORKS NOW         |
 | Agents     |                      |                        |
 | Articles   |                      |                        |
 | Designs    |                      |                        |
 | Back to    |                      |                        |
 |   Send     |                      |                        |
 +------------+-----------------------------------------------+
   on a phone: the same menu, behind one button at the top
```

## Rules

- **The menu never goes away.** Every entry opens inside the same frame, at an address of its own under /admin/. The status, activity, decisions, numbers and agents pages come over as data, and are drawn here with Send's own look
- **What needs him comes first,** with a count. A thing that is decided leaves the first screen
- **Every tile shows a state or a number,** and when it was true. A tile that only links somewhere belongs in the menu
- A tile whose data does not load says so. It never shows an old number as if it were new
- It stays public, as now: nothing secret, and no private person in it
- No budget of the public pages grows because of Admin

## What to do

1. **Design:** the overview, one page inside the frame (decisions), and the media centre in the frame, on a computer and on a phone. As pages to click, not only pictures
2. **He looks at it,** before anything is built
3. **The frame and the menu,** around the pages that are on send.sgit.ai already: media, articles, requests, join
4. **The data of the other site:** each page there already comes from a file of data. Send shows that file inside the frame
5. The old addresses lead to the new ones

## Done when

- [ ] From any page of Admin one can go to any other in one press, on a phone too
- [ ] No entry of the menu leaves send.sgit.ai, but for GitHub, which is marked
- [ ] On the first screen of a phone: what waits for him
- [ ] He has used it for a day, and says that he finds things

## Fields

- Owner: nobody yet
- Who should take it: cg-1.send.design for step 1, one developer for the rest
- Waits for: his look at the design, before step 3
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, about 14:43 to 14:46 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
