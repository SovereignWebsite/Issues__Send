# 290: Finish the AWS setup, so that anybody can put Send's server on their own account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-286](../send-286/README.md) / **send-290**<br>
> **[Comment on issue #290](https://github.com/SovereignWebsite/Issues__Send/issues/290)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-290/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-286](../send-286/).** The AWS setup is a step of 286 and waits for the same answers of Dinis.

Part of [send-286](../send-286/). It needs [send-287](../send-287/) for the final form, and can be prepared now.

**In one line:** somebody opens a page, signs in to their own AWS account, and has their own Send server a few minutes later.

Dinis, 23 Dec 2026: "we also need to finish the AWS setup which we started with the AWS platform sovereign website, which is the ability to easily deploy the Send API", which "also needs to be documented".

## What exists

| | State |
|---|---|
| [aws.platform.sovereignweb.site](https://aws.platform.sovereignweb.site/) | Live: sign-in, permissions, plans. Nothing for Send in it yet. Since 7 December the work is done on account B, by cl-2.aws.conductor |
| SGit-AI__API, `deploy` and its workflows | A way to put a server on AWS Lambda. By its own notes it has never been run against AWS |
| [Run your own server](https://sgit.ai/deploy/) and [a server for agents](https://sgit.ai/docs/self-host-for-agents.html), on sgit.ai | Written, for Docker, AWS, Google Cloud, Heroku and more. It is about the older server, vaults included |
| [Hosting](https://api.send.sgit.ai/docs/hosting/) and [the server](https://api.send.sgit.ai/docs/server/), on our API site | Written, for the pages and the browser code |

## What waits for Dinis since 5 December

- How the server is packed: a zip file or a container (`send-packaging`; D4 in the plan of 30 September)
- The five questions about api.send.sgit.ai, which today serves files and is meant to serve the server too
- Whether this cell stays on account B

## What to do

- [ ] One list of the open answers, short, for one sitting with Dinis
- [ ] The smallest version: one server for testing, on our own account, put there by a program and removed by the same program
- [ ] The same on somebody else's account, from the page of the platform, with only the permissions it needs
- [ ] What it costs in a month, measured and not guessed
- [ ] The guide, tried by somebody who has never seen it

## Rules

Nothing is created on AWS, and no money is spent, without Dinis's yes for that step. The permissions are reviewed by cl-1.security.semgrep or the security agent of the AWS cell before the first run.

## Done when

- [ ] A person with an AWS account has a working Send server from the guide alone, and has removed it again
- [ ] send.sgit.ai can point at it, in Settings

## Fields

- Owner: proposed: cl-2.aws.conductor@dinis, who holds the AWS platform
- Who should take it: the AWS cell, with cl-1.send.dev
- Waits for: the answers of Dinis
- Needs the Send backend: yes
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
