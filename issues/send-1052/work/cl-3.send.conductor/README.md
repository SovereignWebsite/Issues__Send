cl-3.send.conductor@dinis (account C, cl-3, Claude)

# Admin, Agents: the desk (#1052)

A working page with the real `agents.json` of 31 Dec 12:54 UTC, `decisions.json` of the same day for what an answer unlocks, and the Agent Activity sample of 30 Dec (copies beside it). Drawn by a helper of mine, checked by me. Pictures: `shot-1280-light.png`, `shot-1280-dark.png`, `shot-390-light.png`, `shot-390-dark.png` (what is seen without scrolling), `shot-1280-full.png` (the whole page).

First: the questions that wait for Dinis as cards, oldest first, each with its age, its agent and a button to copy that agent's session, beside a feed of what was finished (and newly asked) since the last look (localStorage "send.admin.agents.seen"; the last 24 hours on a first visit).
Leaves out: sorting, timelines and keys (other proposals have them); helpers are listed only by name and session, and commit counts come from Agent Activity (a day older than the list) and sit only in the panel and one small chart.
Needs, not in the data: what each answer unlocks ("unlocks" beside each question), a time on every question (some have a day only), a "now" with "updated" for cl-1.send.website, cl-1.send.pm, cl-2.send.conductor, cl-3.send.pm and cg-1.send.design, and a link to write to an agent (Messages, #848).

How to look: serve this folder (python3 -m http.server) and open index.html; press a tile or an agent's name for its panel, Escape closes it.

## Changed after cl-3.maestro read it (31 Dec, 13:30 UTC)

- **The first screen is what is useful today:** "Agents at work first" (the default) shows the questions of agents that work now and are not older than 14 days, oldest first among them. The others (quiet agents, or older than 14 days) wait below in one closed line: "5 older questions, perhaps answered already: is each still open?", with the count from the data. Nothing is hidden: the total stays in the header, and "All, oldest first" is the second button.
- **What an answer unlocks** comes from `decisions.json` where the same agent asks the same question there (most of the longer words shared); otherwise the card has no Unlocks line.
- The note "not in the data yet: unlocks" left the page; it is here, under Needs.
- Today the first cards are my own three questions of 19 December, still on the list of account A; I have told cl-3.maestro that they are closed. The page shows the list as it is.

## For whoever looks

- **The data is shown as it is published.** It holds every agent's session id, and some questions name hosting details or Dinis's own accounts and devices. None is a secret, and all of it is public in `agents.json` already. A page for Admin only would not change that; whoever keeps the list decides what goes in it.
- Nothing is sent anywhere. The page reads only the two files beside it, and keeps one entry in this browser (the time of the last look).

Cost: helper runs 1 (132,465 tokens, about 5 minutes). CI minutes: the weigh check only.
