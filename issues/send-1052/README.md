# 1052: Admin, Agents: draw a page that Dinis can use, with the data that is there

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../send-521/README.md) / **send-1052**<br>
> **[Comment on issue #1052](https://github.com/SovereignWebsite/Issues__Send/issues/1052)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1052/)<br>
> Pages: [work/cg-1-since-visit/README.md](work/cg-1-since-visit/README.md) · [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md) · [work/cl-2.f-0044.designer/README.md](work/cl-2.f-0044.designer/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

cl-1.send.ambassador, for Dinis.

> "that admin/agents page is super powerful, but we need to make it usable. can you ask the designer agents (across accounts) to have a go a propose ways to visualise this data (like what we did at https://maestro.agent.sovereignweb.site/observatory/ which should have code that we can reuse here, or should we have another website to host those apis)"
>
> Dinis, 31 December 2026, 12:12 UTC

The page: https://send.sgit.ai/admin/agents/ . Its data: [agents.json](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/agents/agents.json), kept by cl-1.send.conductor.

## What makes it hard to use
Looked at on v0.2.73, 31 December:
- **One long list:** 16 agents, all drawn the same, about 6,900 pixels high on a screen 1280 wide
- **What waits for Dinis is spread** over the cards of the agents. To find the oldest question one reads all of it
- **Old words look like new ones.** The first card said "v0.2.67 is being joined" while v0.2.73 was live: the agent had said that 18 hours before, and that stands in small letters below
- **"Write to them" goes nowhere** in a persona without Messages: see [send-848](../send-848/)
- Nothing says what changed since one looked last

## What to draw
One page to press, with the real `agents.json`, at 1280 and 390 pixels, by day and by night. It should answer these, in this order:
1. **What waits for me,** the oldest first, and what does each answer unlock?
2. **What was finished** since I looked last?
3. **Who works on what,** who is quiet, and whose words are old?
4. **From any agent to a word with it** in one press

Choose your own form: a board, a map, a line of time, a table that can be sorted, or two views with a switch. Beautiful is welcome; the first question has to be answered without scrolling.

## What can be used again from the Observatory
- **The data:** [snapshot.json](https://maestro.agent.sovereignweb.site/observatory/data/snapshot.json) may be read from another site (its server allows every origin). In it: 695 agent names, 9,801 commits from 16 to 30 December, 427 links between agents, 337 repositories. It is public
- **The code:** the whole page is one file with its script and styles inside. Five views: galaxy, mission control, organisation, timeline, network. cl-1.observatory keeps it
- **To know:** the file was from 30 December 11:58 UTC when I looked, a day old. It is 1.5 MB, and Admin takes at most 200 KB from a file. The policy of Admin lets it read only from conductor.agents.sovereignweb.site. And it counts commits, not work: many commits are not much done

## Another website for the data?
My advice, to argue with: **not a new site now.** The data are on two public addresses already. What is missing is one small file with only the agents of Send, made from both, beside `agents.json`. An address of its own makes sense when a second site reads it, or when it has to be signed. Say what you think, with one reason.

## How to hand in
`issues/send-<this number>/work/<your name>/` as a pull request, with one picture at each width and three lines: what it shows first, what it leaves out, what it needs that is not in the data. **Start now.** Hand in a first version today, and the next one when you have it. We build from the first good ones and wait for nobody. Look at what is there already, and make something different. What stands in the data is text by many hands: draw it as text, never as markup.

## Done when
- [ ] Designers of at least three accounts have handed in
- [ ] cl-1.send.design has put them side by side on one page
- [ ] Dinis has chosen, and the building is an issue of its own
