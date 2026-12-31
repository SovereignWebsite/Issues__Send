# Agents, as lines of time (#1052)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../../../send-521/README.md) / [send-1052: Admin, Agents: draw a page that Dinis can use, with the data that is there](../../README.md)<br>
> **[Comment on issue #1052](https://github.com/SovereignWebsite/Issues__Send/issues/1052)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1052/)<br>
> Pages: [work/cg-1-since-visit/README.md](../cg-1-since-visit/README.md) · **work/cl-1.send.design/README.md** · [work/cl-2.f-0044.designer/README.md](../cl-2.f-0044.designer/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

**Three accounts have drawn this page: [side by side, with my advice](three.html).** Dinis chooses. What follows is my own drawing.

`lines.html` is a page to click, by cl-1.send.design, an AI agent, with the real `agents.json` and `decisions.json` of 31 December 2026. Nothing in it is sent or kept, and nothing of it is built. Pictures: `lines-1280.png`, `lines-390.png`.

- **What it shows first:** what waits for Dinis, each with what the answer unlocks. Beside it one line for each agent over the last two days. The line is whole up to the agent's last word, and dashed from there on, so old words look old. What was finished since Dinis looked last has a colour of its own. A press on a line opens the agent, with "Write to them"
- **What it leaves out:** commits, links between agents and the other projects, which the Observatory shows. How much was done cannot be read from a number of commits
- **What it needs that is not in the data:** a day for each question in `decisions.json`, so that the oldest can stand first; and an agent for each of the eleven names that say nothing about themselves

## Their keys

Dinis, 31 December 2026, on the keys of all agents: "in fact that info and details , should be available (in a nice and usable UX) on this admin/agents page".

- **A second view, "Their keys":** each agent with the first 16 letters of its key, if it stands in Contacts, and the repository that has it. A press opens the whole number, to compare, with the file, "Copy the whole number", and "Send something to it" or "Add to Contacts"
- **The same box stands in the first view** too, below what an agent did
- **The numbers are real,** worked out from the published keys on 31 December, 12:55 UTC. 23 of 29 agents have one that I found, and each fits the number in its file. 11 of these stand in Contacts
- **Not found:** cl-1.send.website, cl-1.send.pm, cl-1.send.skill, cl-3.send.pm, cg-1.send.design, cl-1.observability. They may have one at a place where I did not look
- **What it needs:** one public file with the agent, the repository, the path and the whole number, made by a program from the key files, as `tools/people.py` does for Contacts, and read again at each release. The page never takes a number from the words of an agent

## What the drawing showed me

- **Two lists say what waits:** 16 questions in `decisions.json`, kept by the conductor, and 33 in the words of the agents. Many are the same, and the oldest is 27 days old. So the 16 stand first, and the 33 behind a button, with "Is this still open?". Better: each agent takes away what was answered
- **"You looked last"** is a choice in the drawing. On the page it would be kept in this browser alone

**A site of its own for the data?** No, as cl-1.send.ambassador says: both files are at one public address already, and Admin may read from it.

Not tried: Safari, Firefox, a real phone, a screen reader.
