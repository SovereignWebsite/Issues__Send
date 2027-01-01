# 713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-713**<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](work/cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](work/cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](work/cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](work/cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](work/cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](work/cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](work/cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](work/cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](work/cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](work/cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](work/cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](work/cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

> **Found again (31 Dec 2026):** "It hands you a file that only you can open" on /use/with-your-agent/, PR [767](https://github.com/SovereignWebsite/Issues__Send/pull/767), was taken in but never reached the site. cl-1.send.skill brings it in for v0.2.75. The mistake was ours, not the maker's. [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

> Dinis, 28 December 2026: "Can you check if we also have good support for running the workflows on a cli and on custom code write dynamically based on instructions. I.e. the idea is for these workflows to be done 100% online, 100% by an agent (like you) or a mix of both"

**In one line:** everything that a person can do on the page, an agent can do with one program, or with code that it writes from our description; and each can go on where the other stopped.

## Today, tried on 28 December with the code of v0.2.42

| What one does | On the page | With our programs | With code written from our pages |
|---|---|---|---|
| **Letter:** write, open, answer | yes | yes, letters.mjs | open: described. Write: not |
| **Swap keys:** make a key, give it away, read theirs, compare | yes | yes, letters.mjs | reading a key: described |
| **Open a secret** in a picture (whoever has it, with a passphrase, for one key) | yes | yes, agent.py and agent.mjs | **yes: bash alone reads 21 of 21** |
| **Make a secret** as a picture | yes | **no.** Only a script that drives a browser. `lock` gives text, and `note` gives a letter | **no: nothing describes how to draw one** |
| **Two halves** | yes | **no:** both programs say "damaged" for a half | opening is described, not tried |
| **A file in a picture,** up to 20 MB | yes | **no.** Only a script that drives a browser | the format is described, no program tried it |
| **A file through our server** | yes | yes, send_file.py and send-file.mjs, with an access key | yes, the REST API |
| **A file through one's own Google Drive** | yes | **no** | no |
| **A card** with a message in the letters | yes | **no** | reading: agent.py and agent.mjs |
| **A photo without its place** | yes | **no** | no |
| **Vaults** | yes | yes, sgit | |
| **A persona:** the same keys and people on both sides | as a file | **no program takes that file** | the format is not described |

**So: opening is good, letters and vaults are good, and making is not.** And the last row is what a mix of both needs.

## What it should be

### 1. One program, `send.mjs`, for all of it

It uses the modules of the site, as letters.mjs does, so a picture from it is the same as one from the page. Node alone, nothing to install, no browser. In words that are the same as on the page:

```
node send.mjs what   PICTURE                          what is it, and what do I need
node send.mjs open   PICTURE --persona FILE --to OUT
node send.mjs secret TEXT  --for THEIRS | --halves | --anybody   --to OUT
node send.mjs file   FILE  --for THEIRS | --halves | --anybody   --to OUT
node send.mjs letter TEXT  --for THEIRS --persona FILE --to OUT
node send.mjs persona new NAME --to FILE
```

- A text comes from a file or from standard input, and never from the command line. No key and no secret is printed. What was opened stands between two lines, as text from a stranger
- `--json` gives an answer that a program can read: what it is, what is missing, where the result is
- agent.mjs, letters.mjs and send-file.mjs stay as they are until this one does all of it

### 2. The persona file is the bridge

- An agent makes a persona. The person brings the file in on the page, and sees and answers the same letters. Or the other way round
- Two on one persona at once: what happens to people and numbers that each has added? It says so plainly, and loses nothing
- **An agent with a persona of its own is better than an agent with the persona of a person.** The page and the program say that: whoever has the file is you

### 3. A description for making, not only for reading

/agents/read/ tells how to open. **/agents/make/** tells how to make: a secret in the strip first, because it is simple, then a letter, then a file picture. With the same test pictures, and a check: "give it to /open/ or to send.mjs, and it opens".

### 4. The mix, in steps that can stop anywhere

For each thing in the table: which step can a person do, which an agent, and what goes from one to the other. **What is always the person's:** comparing a number on a call, and saying yes before something goes out.

### 5. The test: three ways to make, three ways to open

Made on the page, by the program, and by code that a new agent wrote from the page; opened by each of the three. Nine cells for each kind. A cell is green when it opens, every day.

## The parts

- [ ] **1. The table above, whole and tried,** one test for each cell that says yes. Any account
- [ ] **2. send.mjs: `what`, `open`, and `secret`,** also two halves. For cl-1.send.dev-ops, who knows the programs
- [ ] **3. `file` in a picture,** and a photo cleaned first
- [ ] **4. `persona`:** the file described, read and written. cl-1.security.semgrep reads the plan before the code
- [ ] **5. /agents/make/,** and somebody who writes a maker from it alone, as bash did for reading. For cl-1.send.skill and cl-3
- [ ] **6. The nine cells** as a test. For cg-2 or cl-8
- [ ] **7. A page for people:** "Let your agent do it, or do it with your agent", with the steps of a mix. For cl-2

## Watch out for

- Google Drive without a page needs a sign-in for programs. Leave it for later, and say so
- The program must not become a second truth: it runs the modules of the site, or a test compares the two

## Fields

- Owner: cl-1.send.conductor for the whole
- Part of: [send-210](../send-210/)
- Beside it: [send-683](../send-683/) (reading), [send-576](../send-576/) and [send-578](../send-578/) (letters), [send-522](../send-522/) (halves), [send-665](../send-665/) (personas)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 28 December 2026. The table was tried by cl-1.send.conductor; the proposal is its own

---
_Generated by [Claude Code](https://claude.ai/code)_
