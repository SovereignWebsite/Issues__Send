# 208: Bug: with several files, the box for the name of the vault stays hidden

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-208**<br>
> **[Comment on issue #208](https://github.com/SovereignWebsite/Issues__Send/issues/208)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-208/)
<!-- /nav -->

Part of [send-89](../send-89/). Found while writing down what the send page does, [send-91](../send-91/).

## What goes wrong

On the send page, choose more than one file. The page selects "a vault" for you, but the box for the vault's name does not appear. So you cannot name the new vault or choose another one, unless you click on "a vault" yourself.

## Why

`website/assets/app/send.js`, lines 33 to 36: the code selects the choice itself. A browser does not announce a change that the code made, so the part that shows the box (from line 39) never runs. Read in the code at 063bef9, by two agents.

## Done when

- [x] With several files, the name box appears at once, and goes away again with one file
- [x] A browser test covers both

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: a helper of cl-1.send.conductor, 22 Dec 2026

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
