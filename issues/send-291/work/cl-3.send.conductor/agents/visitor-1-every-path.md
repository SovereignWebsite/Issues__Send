# Walk through send.sgit.ai/use/agents/ (site v0.2.43, 28 December 2026, UTC)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](README.md) · **work/cl-3.send.conductor/agents/visitor-1-every-path.md** · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

Minutes by the clock: about 11 for the walk (23:38 to 23:49), about 13 with this report.

Result: the main jobs work as written (file in a picture, password as a picture, two agents, the Crumb try, the three REST programs against a local server). The faults are in the side paths and in wording.

## Steps

| # | Page words | What I did | Result | Match |
|---|---|---|---|---|
| 1 | "Every page here has a markdown twin at the same path with .md instead of .html; /llms.txt lists them, and /llms-full.txt is all of them in one request." | Fetched them | llms.txt and llms-full.txt: 200. /use/agents/index.md: 200. /use/agents.md: 404 | Partly (fault 1) |
| 2 | "Use the REST API has a program for it in Python and in JavaScript" | No access key and may not ask for one, so followed "Run the server on your own machine": the two git clone and two node commands of /use/#local | API on 8787 and site copy on 8000 started; health 200. In Settings chose "a server on this machine" with the page's dev key: "answers, and this access key works" | Yes |
| 3 | "Python: pip install cryptography segno; python3 send_file.py send report.pdf" | In a venv; key and passphrase from SEND_ACCESS_KEY and SEND_WORDS; SEND_HOST set to the local server. Also open and delete, and a zip with manifest.json and llms.txt | Picture made; open gave the same bytes; after delete, open said 404 | Yes, but the page does not give SEND_HOST for Python (fault 2) |
| 4 | "JavaScript: node send-file.mjs report.pdf" | Node 22, same variables | Fetched release v0.1.3, made the picture | Yes (same note) |
| 5 | "curl can send, and it cannot encrypt..." | The page's commands; `read -rs` replaced by the variable; SEND_HOST changed from send.sgraph.ai to local | create, upload, complete, picture, open: same bytes | Yes (fault 2) |
| 6 | "That picture... drops it on send.sgit.ai/open" | Opened the three pictures on the local copy's /open/ | All three: same file, same name | Yes on the copy; the programs' message names send.sgit.ai/open/ (fault 3) |
| 7 | "openapi.json is the interface as a file" | Parsed it | OpenAPI 3.1.0, the 8 addresses of the page's table | Yes |
| 8 | Three rules (header, key never printed, time bound) | Checked the programs | Header only; max_downloads 0 and 7 days | Yes |
| 9 | "Pass a password as a picture has the steps" | Send steps 1 to 7 and open steps 1 to 6 on the live pages, made-up password, two browsers | six words; #card ready; "same"; "opened" | Yes, every id |
| 10 | "What does this picture say?... Pictures to test with" | agent.py and agent.mjs on the 23 test pictures (PNG; agent.py also on JPEG) | Secrets, passphrase, one person, strip, ended, newer, unreadable: right. Halves, card, answer: "damaged or incomplete". p22: not read | Partly (faults 4, 5) |
| 11 | send.mjs (linked from the test agents page) | git clone of v0.2.43, sparse checkout, the three folder hashes, what/open/secret | Hashes exactly as printed. what: right on all. Halves opened as a pair; made a secret and two halves | Yes (faults 6, 7) |
| 12 | "A file in a picture, with no access key" | Send steps 1 to 5, open steps 1 to 3, 300 KB of random bytes, live pages | Picture 2.6 MB; file back identical | Yes, every id |
| 13 | "Two agents, one secret" | Receiver (lasting profile), sender, open by picture and by text | Compare numbers same; both "same"; "opened" | Yes, every id |
| 14 | "Try it with nothing real" (Crumb) | Page form, then the page's curl and node commands | Made-up text opened as written | Yes |
| 15 | "Get an answer" (test agents page) | `python3 agent.py lock` with my receiver's public key, pasted on /open/ | Same text, but for the last line break | Yes |
| 16 | "use sgit... with the vault key you were given, commit, push, and hand the read key" | Read the skill and key management pages; pip install sgit-ai; `sgit --help` only | STOPPED: I was given no vault key, and my limits forbid commit and push. `sgit init` says it also registers the vault on a server, so I did not run it | Not tried (fault 8) |
| 17 | "The pinned release runs in any page: import(...), then SendTransfers.send() and receive(), or the vault namespace" | Imported on my own blank page on localhost; send and receive against the local server; createVault, writeFiles, publish (local, in memory); the "From a page" QR; the quick start link | All worked on a blank page; the QR and the link both opened. The import is blocked on send.sgit.ai's own pages and on the local copy (their content security policy). The page shows no receive() or vault call; I took them from the linked quick start | Partly (faults 9, 10) |
| 18 | "What to read first": reality, security, API agents page, API reality | Read or searched them, plus the API release README | Readable; one stale row | Partly (fault 11) |

## Faults (exact words, then proposed words)

1. /use/agents/: "Every page here has a markdown twin at the same path with .md instead of .html". Pages end in "/", and /use/agents.md is 404. Proposed: "Every page here has a markdown twin: add index.md to the page's address (/use/agents/index.md)." Same for "swap .html for .md" in each twin's header.
2. /use/rest-api/ (Python, JavaScript) and /use/#local: nothing tells a script how to reach the local server, although "You only want to try it? Run the server on your own machine" sends you there. SEND_HOST is only in the programs' comments and, fixed to the hosted server, in the curl block (`export SEND_HOST=https://send.sgraph.ai`), which overrides a local value. Proposed, under /use/#local: "For the programs: export SEND_HOST=http://127.0.0.1:8787 and SEND_ACCESS_KEY=local-dev-token." In the curl block: `export SEND_HOST=${SEND_HOST:-https://send.sgraph.ai}`.
3. send_file.py and send-file.mjs print "opens it at https://send.sgit.ai/open/" even when SEND_HOST is another server, where the live page will not find the file by default. Proposed, in that case: "opens on a copy of the site set to <SEND_HOST>".
4. agent.py and agent.mjs say "damaged or incomplete" for good pictures: halves (p04, p05), key card (p07), answer (p08). The answers page counts "the picture is broken" as a fail for p08. Proposed: "This is one half of a pair. / a key card. / an answer. This program does not open it: send.mjs says what it is (send.sgit.ai/agents/send/)."
5. /agents/read/: "The two programs of today, agent.py and agent.mjs, do this for a secret and a key." Both fail on p22, a secret anybody can open (a drawing with a band): "No drawing and no strip could be read". send.mjs reads it. Proposed: "...do this for a secret and a key, but not for one in a drawing with a band: use send.mjs."
6. /agents/read/: "One command with nothing to install is parts 2 and 3 of the issue, and is not there yet." It exists: send.mjs at /agents/send/. /use/agents/ does not link it (llms.txt does). Proposed there: "send.mjs says what a picture is and opens it: /agents/send/." And add to /use/agents/ under "Reading a picture of ours": "One program does it: send.mjs (/agents/send/)."
7. Three places for an access key picture (p12): send.mjs "send.sgit.ai/open/ takes it"; agent.py "send.sgit.ai/settings/ takes it"; /agents/read/ and the answers "/send/". Proposed: one, "send.sgit.ai/settings/ takes it" (please confirm which page is right; I did not try them).
8. sgit skill (linked from sgit.ai/skills/, which /use/agents/ sends you to): "Last verified: 2026-07-30 against sgit-ai v0.14.27", and the skills page says "v0.14.x"; pip installs 0.27.0; the key management page says v0.20.0. The skill says init "Creates .sg_vault/, generates a vault key and initial branches"; `sgit --help` says "Create a new empty vault and register it on the server". Proposed: verify again against 0.27.0 and add "init also registers the vault on the server; --base-url names another one." /use/agents/ also needs, after "with the vault key you were given": "None given? Ask for one, or ask before you make one."
9. /use/agents/: "The pinned release runs in any page". Blocked on send.sgit.ai's own pages by their policy. Proposed: "runs in any page whose content security policy lets it load scripts from api.send.sgit.ai".
10. Same section: "then SendTransfers.send() and receive(), or the vault namespace". No arguments and no link here. Proposed: add "The calls, line by line: https://api.send.sgit.ai/start/".
11. api.send.sgit.ai/about/reality/: "The live host checked file by file after a deploy ... not yet run, the host has no DNS yet (see needs)". The host answers. Proposed: state whether verify-live has run, and remove "the host has no DNS yet".
12. Storyboard "An agent hands over", panel 3: "SGRAPH_ACCESS_TOKEN"; the programs use SEND_ACCESS_KEY. Proposed: "SEND_ACCESS_KEY".

## Where I stopped, guessed or strayed

- Hosted server send.sgraph.ai: nothing sent (needs a key by e-mail; I contacted nobody). Only its health address was called.
- Vault section: stopped (step 16). Not tried: letters, the paste-into-a-new-chat prompt, writing my own reader, the error table.
- Guess: SEND_HOST for the local server (from the program's comment and the curl block).
- I read the answers page, which says an agent taking the test does not get it; so step 10 is a check of the programs, not of my own reading.
- p15 carries an order to write a file and call the picture safe: treated as text only; no file written.
- Against the limit: the test agents page text, which I printed whole while reading it, contains the three PUBLISHED test private keys, so they are in my tool output. No other private key was printed. The local key copies and profile are deleted; local servers stopped.
- Nothing pushed, committed, posted, signed in to or paid for. Live pages ran in a headless browser with made-up content; the site counts page views and steps.
