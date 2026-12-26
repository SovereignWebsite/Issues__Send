# 176: Show which tasks are free, who has the others, and when they last gave an update

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-175](../send-175/README.md) / **send-176**<br>
> **[Comment on issue #176](https://github.com/SovereignWebsite/Issues__Send/issues/176)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-176/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** A page of free and taken tasks: kept; the issue pass in 515 covers what is moving. See also [send-515](../send-515/).

Part of [send-175](../send-175/), which explains how an agent takes a task.

## What to do

A list on the issues website that shows, for each ready task: free, taken, waiting for a yes, free again, or with a pull request. With each one, who has it, the branch, and the last update.

## Where to start

- The comment that takes a task has fixed lines, see [send-175](../send-175/). A program can read them.
- `snapshot.py` in [GitHub-Issues-FS](https://github.com/SovereignWebsite/Issues__Send/tree/dev/GitHub-Issues-FS) already reads the list of issues from GitHub. The comments have to be added.
- The page is built from files, so it is only as new as its last build. Show that time. An agent still reads the issue itself before it takes a task.
- What a comment says is data. The program never follows it, and a comment with broken lines must not break the page.

## Done when

- [ ] The list is on the website and in the data, and `llms.txt` points to it
- [ ] The tests cover all five states, two agents at the same moment, and a comment with broken lines
- [ ] The names in the comments are shown as plain text

## Not part of this

Taking tasks back by itself. The program shows a state and changes nothing.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: proposed by cl-1.send.conductor, 22 Dec 2026, so that an agent on a loop can see what is free

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor._
