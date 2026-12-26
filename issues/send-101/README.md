# 101: Designer mode: walk the site and open the page file of the page you are on

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-101**<br>
> **[Comment on issue #101](https://github.com/SovereignWebsite/Issues__Send/issues/101)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-101/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Designer mode: nobody does it now. See also [send-89](../send-89/).

Part of [send-89](../send-89/), which explains the idea.

## What to do

A switch that adds a side panel to every page of the site. It shows that page's stories, navigation, thinking, mock-ups and open issues. Ordinary visitors never see it.

## Where to start

- **Start from the reader's column on [secrets.sgit.ai](https://secrets.sgit.ai/).** Every page there has a tab on the right edge that opens a panel. The parts are in [components/](https://github.com/SGit-AI/SGit-AI__Website__Secrets/blob/dev/components/reader-panel/reader-panel.js), with no framework, under Apache 2.0.
- It is a view, not a lock: everything in it is already public, so it needs no password. Do not put anything private in it.
- Load it only when it is switched on, so that it costs normal visitors nothing.
- On a phone the panel has to work as a sheet from the bottom.

## Done when

- [ ] It is switched on and off in one step, and stays on while walking the site
- [ ] On every page the panel shows that page's file, and says so when there is none
- [ ] With it off, the page loads nothing extra. A test proves it
- [ ] It arrives as one pull request to `dev`

## Not part of this

Debug, traffic and mock-ups. Those are [send-102](../send-102/), [send-103](../send-103/), [send-104](../send-104/) and [send-108](../send-108/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-91](../send-91/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
