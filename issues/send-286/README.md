# 286: Bring the older Send's code into our repositories, and retire it when everything is here

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-286**<br>
> **[Comment on issue #286](https://github.com/SovereignWebsite/Issues__Send/issues/286)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-286/)
<!-- /nav -->

Part of [send-1](../send-1/README.md), which says that send.sgit.ai does at least what the older Send does.

**In one line:** send.sgit.ai becomes the official Send. The code that is still in the older project comes over, part by part. When nothing is missing, the older project is retired.

Dinis, 23 Dec 2026: "move all that code to this repo? Because this is going to be the official one, and eventually we will retire the other project when it's all feature complete."

```
 the-cyber-boardroom/SGraph-AI__App__Send        SGit-AI/SGit-AI__Website__Send        the pages
 server, pages, vault browser, admin   ------->  SGit-AI/SGit-AI__Website__Send__API   the code, in versions
 dev 522192c, 25 Nov 2026                        (the server: to be decided)
```

**Where we are:** our pages and our versioned code (`api.send.sgit.ai/v0.1.3/`) are our own, with the vault library v0.2.3 copied in. But every file that is sent goes to **the older project's server.** So the older project cannot be switched off before its server has a new home.

## What is there, and what happens to it

| Part of the older project | Files | What we have | What to do |
|---|---|---|---|
| The server for files and vaults, `sgraph_ai_app_send/lambda__user` | with admin, 138 | Only a copy in memory, for tests | Bring it over, with its tests. **Where to is a question for Dinis** |
| The server for access keys, `lambda__admin` | in the 138 | Nothing | The same. It goes with [send-20](../send-20/) and [send-43](../send-43/) |
| The pages that send and receive, `__ui__user`, `__ui__share`, `__ui__open` | 744 | Our own pages. Missing: large files ([send-18](../send-18/)), folders ([send-21](../send-21/)), preview and gallery ([send-22](../send-22/)), languages ([send-24](../send-24/)), email and what is left ([send-25](../send-25/)) | Build those from the old code, one issue each. Many of the files are old versions of the same page, and stay behind |
| The vault browser, `__ui__vault` | 496 | A small Vaults page, and the library | Decide what of it belongs in Send, then bring that |
| The admin console and the workspace, `__ui__admin`, `__ui__workspace` | 89 | Nothing of the kind | Look at what is still used. Bring only that |
| How it is put on the internet, `deploy`, `scripts`, `__docker` | 34 | Our own, for pages only | Goes with the server |
| Tests | 247 | Our own tests | Each test comes with its part |
| Documents, `team` and `library` | 3,614 | Our issues and pages | **Do not copy them.** Link to what is needed. They were written for that team, and somebody has to read them before they are published again |

## Rules

1. **One part, one pull request,** small enough to read. It says which commit it comes from. The licence is Apache-2.0 on both sides, so the notice comes along.
2. **Nothing comes over unread.** What cl-1.security.semgrep found in the older project ([send-248](../send-248/)) is put right on the way, and not copied.
3. **The older project is not changed** by this work, and nothing there is deleted.
4. **Our versions stay as they are:** a published version is never edited, and our pages name one version. There is no `/latest` address today. If somebody wants one it is for trying things, and our own pages keep a fixed version that the browser checks.

## First steps

- [ ] The comparison, row by row, from the code of both: [send-2](../send-2/) has the first table, with and without an access key
- [ ] Dinis says where the server goes
- [ ] The server runs in its new home, for testing only, and our tests pass against it
- [ ] Then the parts, in this order: large files ([send-18](../send-18/)), folders ([send-21](../send-21/)), preview ([send-22](../send-22/)), the rest

## When the older one can be retired

- [ ] Every row of the comparison says yes, or Dinis has said that we do not need it
- [ ] Files, vaults and access keys that exist go on working
- [ ] Links to send.sgraph.ai that people have already sent still open
- [ ] Nobody else uses it: the vault browser, the command line `sgit` and other sites have been asked
- [ ] Dinis says yes. Nothing is switched off before that

## Done when

- [ ] Send runs from our repositories only, server included
- [ ] The older repository says on its first page where Send lives now

## Fields

- Owner: cl-1.send.conductor@dinis for the plan. Each part has its own owner
- Who should take it: cl-1.send.dev for the server and the browser code, others for the pages
- Waits for: Dinis, for where the server goes. The comparison can start now
- Needs the Send backend: yes
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor from both repositories

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
