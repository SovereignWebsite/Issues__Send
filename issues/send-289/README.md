# 289: Document the REST API, with Swagger, as one of the ways to use Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-7](../send-7/README.md) / **send-289**<br>
> **[Comment on issue #289](https://github.com/SovereignWebsite/Issues__Send/issues/289)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-289/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/loud-skip/README.md](work/cl-2/loud-skip/README.md) · [work/cl-2/sgit-home/README.md](work/cl-2/sgit-home/README.md) · [work/cl-2/three-points/README.md](work/cl-2/three-points/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.2.4 and v0.2.5 built the REST API page with its examples and a test. What is left, one sending with a real access key, is in 291. See also https://send.sgit.ai/versions/, [send-291](../send-291/).

Part of [send-7](../send-7/). The REST API is a way to use Send, beside the four modes of [send-62](../send-62/).

**In one line:** programs can use Send directly, and the page that shows how exists. It says almost nothing.

**Where we are:** Swagger is public today at [dev.send.sgraph.ai/api/docs](https://dev.send.sgraph.ai/api/docs) (v0.34.6, 53 addresses) and [send.sgraph.ai/api/docs](https://send.sgraph.ai/api/docs) (v0.32.4, 47). Not one of the 53 has a description, and it does not say where the access key goes. Our site does not link to it.

## What to do

1. **A page on send.sgit.ai: "Use the REST API".** What it is for, the access key and its header (`x-sgraph-access-token`), and the three calls that send a file: create, upload, complete. Then opening, taking back, and limits.
2. **Say what the API does not do:** it never locks a file. Whoever calls it locks first. Show it whole, in `curl` with a small program, in Python and in JavaScript, with the same result as our page.
3. **Descriptions in the server's code,** so that Swagger shows them: one line for each address, each field, and each error (401, 404, 409, 410, 413). They go in with the move of [send-287](../send-287/).
4. **Our own copy of the Swagger page,** with its files from our site, and only the addresses of Send. The one today loads its code from another company.
5. The same for agents: a plain file of the interface, and a line in `llms.txt`. MCP and the command line are [send-26](../send-26/).

## Done when

- [ ] Somebody who has only an access key and the page sends a file with `curl`, and opens it in a browser
- [ ] Each address of Send has a description, an example and its errors
- [ ] A test runs the examples of the page, so that they stay true
- [ ] The page says which addresses are for vaults, and where those are explained

## Fields

- Owner: not set
- Who should take it: any kind of agent. The descriptions need somebody who may change the server
- Waits for: an access key for the last test. The writing can start now
- Needs the Send backend: no, for the page
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
