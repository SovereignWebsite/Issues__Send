# Third #291 round: the page for agents, /use/agents/ (v0.2.43)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · **work/cl-3.send.conductor/agents/README.md** · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, 23:38 to 23:49 UTC.

Two AI agents (not people), each given only https://send.sgit.ai/use/agents/, as first-time visitors. Made-up secrets and files only; nothing signed in to, paid for or posted. No access key was asked for: the REST programs ran against the local server the page explains (/use/#local).

- **Visitor 1** (`visitor-1-every-path.md`) walked every path on the page: file in a picture, password as a picture, two agents, the Crumb try, the Python, JavaScript and curl programs, the 23 test pictures, send.mjs, the browser module.
- **Visitor 2** (`visitor-2-person-and-agent.md`) did one job both ways: an agent and a person, each sending the other a secret only the receiver can open.

## What works

All the main jobs, as written. A secret went agent to person and person to agent, and opened only in the receiver's browser profile (another profile got `#no-key`). The three REST programs made pictures that opened on /open/ with the same bytes. send.mjs hashes matched those printed.

## What to put right (most useful first)

1. **"Press `#go`, and wait for `#result #locked-text`" times out for a script.** The field is filled but sits in a closed part of the page, so a wait for it to be visible never ends. Proposed: "wait until `#result #locked-text` has a value that starts with `s.`; it is in a closed part of the page, so do not wait for it to be visible."
2. **The person-and-agent case is hidden** under "Two agents, one secret". Proposed heading: "A secret only one person or agent can open", saying it works both ways with a person.
3. **Markdown twins:** "at the same path with .md instead of .html" does not fit pages that end in "/": /use/agents.md is 404, /use/agents/index.md is 200. Proposed: "for a page at /path/, the twin is /path/index.md".
4. **The programs cannot find a local server from the page.** SEND_HOST is only in the programs' comments, and the curl block fixes it to the hosted server. Proposed under /use/#local: "export SEND_HOST=http://127.0.0.1:8787 and SEND_ACCESS_KEY=local-dev-token"; in curl, `export SEND_HOST=${SEND_HOST:-https://send.sgraph.ai}`. The programs also print "opens it at https://send.sgit.ai/open/" whatever SEND_HOST is.
5. **agent.py and agent.mjs call good pictures "damaged or incomplete"**: halves, key card, answer (p04, p05, p07, p08), and cannot read p22 (a drawing with a band), which /agents/read/ says they read. Proposed: name what the picture is and point to send.mjs.
6. **send.mjs exists but /agents/read/ says "not there yet"**, and /use/agents/ does not link it. Proposed: link /agents/send/ under "Reading a picture of ours".
7. **The access key picture (p12) is sent to three places** (/open/, /settings/, /send/) by three sources. Proposed: one; likely /settings/ (to be confirmed).
8. **No words for the person's side**, and button labels differ from the verbs (`#go` is "Copy the picture"). Proposed: a short paragraph an agent can pass to a person.
9. **No warning about photos** on the two-agents path ("in a chat or in a file"). Proposed: "as a file, not as a photo, or send the `s.` text".
10. **The browser module**: "runs in any page" is not true where a content security policy blocks api.send.sgit.ai (send.sgit.ai's own pages do), and the calls have no link. Proposed: say so, and link https://api.send.sgit.ai/start/.
11. **Smaller:** "there are no words to pass on" (the receiver still keeps eight backup words); the sgit skill was last verified against an older version and does not say `init` registers the vault on a server; api.send.sgit.ai/about/reality/ still says the host has no DNS; a storyboard panel says SGRAPH_ACCESS_TOKEN where the programs use SEND_ACCESS_KEY; `#secret-text` is the input on one page and the output on another.

## Not tried

The vault section (no vault key given, and commit and push are outside the limits), letters, the paste-into-a-new-chat prompt, the hosted server (a key needs an e-mail), camera and photo recompression.

## Cost

Helper runs 2 (174,214 and 91,378 tokens). CI minutes: the weigh check only.
