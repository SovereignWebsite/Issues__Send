# 162: Show every toggle in the admin section

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../send-155/README.md) / **send-162**<br>
> **[Comment on issue #162](https://github.com/SovereignWebsite/Issues__Send/issues/162)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-162/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Toggles in the admin section: part of the toggles idea in 155, which nobody builds now. See also [send-155](../send-155/).

Part of [send-155](../send-155/), which explains the idea.

## What to do

One screen: every feature, where it is on, for whom, since when, who looks after it, and a link to its page. One look tells you what is different between dev, QA and production.

## Where to start

- It reads the file from [send-157](../send-157/). The site has no server, so a change is made with a pull request. The screen can prepare that change and open it on GitHub.
- In designer mode, [send-101](../send-101/), a person can switch features on for themselves while walking the site.
- The look of the admin section is [send-125](../send-125/).

## Done when

- [ ] The screen shows every toggle in every deployment, on a phone too
- [ ] It shows what would change if dev went live today
- [ ] An agent can read the same as data

## Not part of this

The review of a feature. That is [send-163](../send-163/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-157](../send-157/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
