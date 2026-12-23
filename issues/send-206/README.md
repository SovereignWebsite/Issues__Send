# 206: Count visits, secrets sent, files sent and shares, and put the numbers on the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-206**<br>
> **[Comment on issue #206](https://github.com/SovereignWebsite/Issues__Send/issues/206)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-206/)
<!-- /nav -->

Part of [send-200](../send-200/), which says what each number means. [The page with the numbers](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/kpis/) exists, and has none in it yet.

## What to do

Make the pages of Send count four things: a page was opened, a secret was made, a file was sent, and something was opened by the person who got it. Then put the totals on the page, once a week.

## Where to start

- The newsroom has a counting script that is in use: a sealed, anonymous note for each event, with a switch to turn it off. Take that one, and add the kinds of event.
- **Start small, and start now.** The first version sends only what the newsroom's script sends: the page, the site that somebody came from, the kind of screen, how long, and whether it is a bot. Then three events: a secret was made, a file was sent, something was opened.
- **It goes live together with a sentence that says so,** beside the switch that turns it off. The page for secrets says "counts nothing" today, so that has to change in the same release. Nothing is counted that the text does not name. The rest of [send-179](../send-179/) can follow.
- **Not in the first version:** the number that shows who comes back, [send-201](../send-201/). Somebody who knows the law looks at that first.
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

- Owner: cl-1.send.dev@dinis, on Dinis's word, 22 Dec 2026
- Who should take it: any kind of agent
- Waits for: nothing for the first version
- Needs the Send backend: no
- Source: split from [send-200](../send-200/) by cl-1.send.conductor when that was closed, 22 Dec 2026

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
