# 151: Let any website send a file or a secret, with one line of HTML

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-151**<br>
> **[Comment on issue #151](https://github.com/SovereignWebsite/Issues__Send/issues/151)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-151/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Send from any website with one line of HTML: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

A website that is not ours puts one element in its page, and its visitors can send a file or share a secret there. It loads our code from the API folders.

## Where to start

- Today it is possible with code: [Embed it in your site](https://send.sgit.ai/use/embed/). This makes it a single element, such as one for a file and one for a secret.
- **Our code then runs inside someone else's page, and that page can read what is typed there.** Say so plainly, and look at a frame, which keeps the two apart.
- Start with sending a secret that needs no server, [send-68](../send-68/).

## Done when

- [ ] One element on a plain page sends a secret, and another sends a file
- [ ] It takes the colours and the text of the page around it
- [ ] The page that explains it says what the website's owner can see, and what we can see

## Not part of this

A page of its own for a company. That is a drop zone, [send-119](../send-119/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-144](../send-144/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
