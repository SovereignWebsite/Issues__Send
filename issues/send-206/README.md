# 206: Count visits, secrets sent, files sent and shares, and put the numbers on the page

Part of [send-200](../send-200/), which says what each number means. [The page with the numbers](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/kpis/) exists, and has none in it yet.

## What to do

Make the pages of Send count four things: a page was opened, a secret was made, a file was sent, and something was opened by the person who got it. Then put the totals on the page, once a week.

## Where to start

- The newsroom has a counting script that is in use: a sealed, anonymous note for each event, with a switch to turn it off. Take that one, and add the kinds of event.
- **The privacy text comes first,** [send-179](../send-179/). Nothing is counted that the text does not name.
- [send-201](../send-201/) adds the number for devices that come back, and [send-202](../send-202/) adds where a visit came from. Leave room for both in the note.
- The totals go into `kpis.json`, beside the page. It says how.
- Agents and test runs are counted apart.

## Done when

- [ ] The four numbers are counted on send.sgit.ai, and a test shows what each note holds
- [ ] The first week is on the page
- [ ] After four weeks, Dinis has been asked for a goal for each number

## Not part of this

Whether people pay, [send-88](../send-88/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-179](../send-179/)
- Needs the Send backend: no
- Source: split from [send-200](../send-200/) by cl-1.send.conductor when that was closed, 22 Dec 2026

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
