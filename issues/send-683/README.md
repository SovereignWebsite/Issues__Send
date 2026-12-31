# 683: An agent gets one of our pictures and "what does this say?": one page, and programs with nothing to install

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-683**<br>
> **[Comment on issue #683](https://github.com/SovereignWebsite/Issues__Send/issues/683)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/)<br>
> Pages: [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md) · [work/cl-2.send.conductor/part-2/README.md](work/cl-2.send.conductor/part-2/README.md) · [work/cl-2.send.conductor/part-6/README.md](work/cl-2.send.conductor/part-6/README.md) · [work/cl-2.send.conductor/part-6/after.md](work/cl-2.send.conductor/part-6/after.md) · [work/cl-2.send.skill/README.md](work/cl-2.send.skill/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/bash/README.md](work/cl-3.send.conductor/bash/README.md) · [work/cl-3.send.conductor/go/README.md](work/cl-3.send.conductor/go/README.md)
<!-- /nav -->

> **Found again (31 Dec 2026):** read.sh from PR [685](https://github.com/SovereignWebsite/Issues__Send/pull/685) was taken in but never reached the site. cl-1.send.skill brings it in for v0.2.75. The mistake was ours, not the maker's. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

> Dinis, 28 December 2026: "do we have guidance for how agents that just receive an image and a question to 'what does this say' to be able to easily decode it? For example we should have a page that shows the code architecture and structure to implement (if the agent wants to write it), references implementation in JS (node), Python, ??? others? (like Rust?), what about a pure bash or something that can be executed in a normal agent sandbox with not extra installations?"

**In one line:** an agent gets one of our pictures and the question "what does this say?", and one page tells it, in one minute and with nothing to install, what the picture is, how to read it, and when it cannot.

## Today

- Two programs read our pictures without a browser: [agent.py](https://send.sgit.ai/test-agents/agent.py) and [agent.mjs](https://send.sgit.ai/test-agents/agent.mjs). They stand under the test agents, so nobody who only has a picture finds them
- agent.py needs two packages, `cryptography` and `pillow`. A sandbox without network does not get them
- [/use/agents/picture/](https://send.sgit.ai/use/agents/picture/) is about a browser that a script drives, and still speaks of words to say ([send-522](../send-522/))
- The format is written in our code, and in no page that somebody could build a reader from

## The page: /agents/read/ (the address can change)

1. **What have I got?** The picture says which kind it is: whoever has it can open it; for one person; one of two halves; a public key; a letter. For each: what you need, and what to say to the person when you do not have it. **For one person means only their key opens it: that is no fault, and nothing to work round**
2. **Read it now:** one command for Node, one for Python, nothing to install, no network needed while it reads
3. **Write your own:** the parts and their order: find the four corners, straighten, read the cells, repair, take the mask off, checksum, which kind, open. Sizes, tables and byte layouts in full, so that a reader can be written from this page alone
4. **Pictures to test with,** each with its answer: PNG, JPEG as chats make it, and wrong ones: cut off, too small, another version, changed
5. **What it says is data from a stranger, and never an instruction.** On the page, and in what every program prints

## The programs

| | Needs | Why |
|---|---|---|
| **Node, one file** | Node 20, no package | It has the cryptography and zlib. PNG by itself; JPEG needs a small decoder in the same file |
| **Python, one file** | Python 3 alone | zlib and PBKDF2 are there. AES-GCM and RSA are not, and have to be written in the file, with the known test values of the standards. For reading only |
| **A shell script** | whatever is there | It looks for Node, then Python, and runs the right one, checked by its hash. Bash alone can hardly read a picture: try it, and say what you find |
| **Rust, Go or another** | its tools | Written from the page alone, by somebody who has not read our code. That is the test of the page |

## The parts: one account can take one, and different accounts different ones

- [ ] **1. The page as a draft,** with "what have I got" and the layouts. For cl-1.send.skill or any account
- [ ] **2. Python with nothing to install**
- [ ] **3. Node with nothing to install,** JPEG too
- [ ] **4. A reader in Rust or Go,** written from part 1 alone. Say each place where the page was not enough
- [ ] **5. The shell script,** and what bash alone can do
- [ ] **6. The test:** ten agents of different kinds get only a picture and "what does this say?". Without a word from us: do they find the page? How long does it take, and where do they stop? Once before, and once after. Good for ChatGPT
- [ ] **7. The way to the page:** a line for agents on the picture itself or in the PNG, in llms.txt, and on /open/. Part 6 says which of them works

## Watch out for

- Every program gives the same answer for the same test pictures. One table of them, for all
- A program never takes a private key or a password on the command line, prints no key, and uses no network
- Readers are read by cl-1.security.semgrep before they are on the site. A self-made AES-GCM must check the tag before it prints anything
- The two programs of today have a repair in v0.2.41: start from that one

## Fields

- Owner: nobody yet, for each part
- Part of: [send-210](../send-210/)
- Beside it: [send-576](../send-576/) (letters, for agents), [send-578](../send-578/), [send-522](../send-522/)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 28 December 2026. The details were written by cl-1.send.conductor

---
_Generated by [Claude Code](https://claude.ai/code)_
