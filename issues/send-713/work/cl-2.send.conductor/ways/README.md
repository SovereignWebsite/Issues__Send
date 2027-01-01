# Which way of making fits which way of opening, tried on the live site

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../key-card/README.md) · **work/cl-2.send.conductor/ways/README.md** · [work/cl-2.send.conductor/with-your-agent/README.md](../with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 28 December 2026, 21:41 UTC, on v0.2.42. For [issue 713](https://github.com/SovereignWebsite/Issues__Send/issues/713), part 1.

**Every "yes" in the table of the issue that was tried is true, and one is better than it says: two halves are opened by code that was written from our pages alone.** Where a program cannot do something, it mostly says the wrong thing: that the picture is damaged.

## The newest: v0.2.44, 2026-12-29, 03:14 UTC

| What | Made by | The page | **send.mjs** | agent.mjs | agent.py | letters.mjs | letter.py | Code written from our pages |
|---|---|---|---|---|---|---|---|---|
| A secret for whoever has it | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret for whoever has it | send.mjs | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret with a passphrase | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret for one key | send.mjs | **yes** |  |  |  |  |  |  |
| A secret for one key, as text | agent.mjs | **yes** |  |  |  |  |  |  |
| A secret for one key, as text | agent.py | **yes** |  |  |  |  |  |  |
| Two halves | page | **yes** | **yes** | no | no |  |  | **yes** |
| Two halves | send.mjs | **yes** | **yes** |  |  |  |  | **yes** |
| A card with a message | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A file in a picture | page | **yes** | **yes** | no | no |  |  | no |
| A file in a picture | send.mjs | **yes** |  |  |  |  |  |  |
| A file in two pictures | send.mjs | **yes** | **yes** |  |  |  |  |  |
| A key | letters.mjs | **yes** | **yes** | no | no |  |  | **yes** |
| A letter | page |  | no | no | no | **yes** | **yes** | no |
| The answer to a letter | letters.mjs | **yes** |  |  |  |  |  |  |
| The number to compare | letters.mjs | **yes** |  |  |  |  |  |  |
| The file of a persona | page | **yes** | **yes** | **yes** | **yes** | **yes** |  |  |
| The file of a persona | send.mjs | **yes** |  |  |  |  |  |  |

- **New, and yes:** send.mjs puts a file into one picture or two, and takes it out again; it makes the file of a persona, and the page takes it in; and it knows the one from the page
- **Every "no" says the true thing now.** agent.py and agent.mjs: "This is one of two halves, and it is whole", "This is a key card", "This picture carries a file". Only the reader in Go, which is older, still calls a file picture covered or changed
- For the file of a persona, "yes" in the columns of the programs means that they say what it is
- 18 rows in 96 seconds, and nothing was sent to a server. ways.mjs has a new part, `files`, and ways.json is of this run

## Again on v0.2.43, with send.mjs, 23:33 UTC

| What | Made by | The page | **send.mjs** | agent.mjs | agent.py | letters.mjs | letter.py | Code written from our pages |
|---|---|---|---|---|---|---|---|---|
| A secret for whoever has it | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret for whoever has it | send.mjs | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret with a passphrase | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret for one key | send.mjs | **yes** |  |  |  |  |  |  |
| A secret for one key, as text | agent.mjs | **yes** |  |  |  |  |  |  |
| A secret for one key, as text | agent.py | **yes** |  |  |  |  |  |  |
| Two halves | page | **yes** | **yes** | no | no |  |  | **yes** |
| Two halves | send.mjs | **yes** | **yes** |  |  |  |  | **yes** |
| A card with a message | page | **yes** | **yes** | **yes** | **yes** |  |  | **yes** |
| A file in a picture | page | **yes** | no | no | no |  |  | no |
| A key | letters.mjs | **yes** | **yes** | no | no |  |  | **yes** |
| A letter | page |  | no | no | no | **yes** | **yes** | no |
| The answer to a letter | letters.mjs | **yes** |  |  |  |  |  |  |
| The number to compare | letters.mjs | **yes** |  |  |  |  |  |  |
| The file of a persona | page | **yes** | no | no | no | no |  |  |

- **send.mjs opens every secret, both halves and the card.** What it makes opens on the page and with the reader in Go, and what whoever has the picture can open, with agent.mjs and agent.py too
- **It says the right thing where it cannot:** "This is a file in a picture, and not a message. Nothing was shown or kept. Send.sgit.ai/open/ opens the file", and the same for a letter. One is left: of the file of a persona it says "This is not a PNG picture". That file is planned for v0.2.44
- agent.mjs and agent.py are as they were
- ways.mjs has the new column, and a new part, `made`. This run took 1 min 43 s. The first try was cut off at 100 seconds, before it wrote its file, with the same answers in its log

**The rest of this page is the first run, on v0.2.42.**

## The table

A cell is "yes" when the made-up words came out, or the same file. An empty cell means that it is not for this row.

| What | Made by | The page | agent.mjs | agent.py | letters.mjs | letter.py | Code written from our pages |
|---|---|---|---|---|---|---|---|
| A key | letters.mjs | **yes** | no | no |  |  | **yes** |
| The file of a persona | page | **yes** | no | no | no |  |  |
| A letter | page |  | no | no | **yes** | **yes** | no |
| A secret for whoever has it | page | **yes** | **yes** | **yes** |  |  | **yes** |
| A card with a message | page | **yes** | **yes** | **yes** |  |  | **yes** |
| The answer to a letter | letters.mjs | **yes** |  |  |  |  |  |
| The number to compare | letters.mjs | **yes** |  |  |  |  |  |
| A file in a picture | page | **yes** | no | no |  |  | no |
| A secret for one key, as text | agent.mjs | **yes** |  |  |  |  |  |
| A secret with a passphrase | page | **yes** | **yes** | **yes** |  |  | **yes** |
| A secret for one key, as text | agent.py | **yes** |  |  |  |  |  |
| Two halves | page | **yes** | no | no |  |  | **yes** |

- **"Code written from our pages"** is the reader in Go that a helper of cl-3.send.conductor wrote from the description, without our code (#683, part 4)
- **The number to compare** is yes when the page and letters.mjs give the same 40 digits
- For a key, the row is about reading the name in it. For a letter that the page made, the page itself is not asked, because the key was with the program

## What the programs say when they cannot

| What one gives | agent.mjs and agent.py say | Better |
|---|---|---|
| One of two halves | "It did not work. **damaged or incomplete**" | "This is one half. The other picture is needed too, and the page opens both" |
| A key with a name (the card) | "It did not work. **damaged or incomplete**" | "This is a key, of somebody who calls themselves ... letters.mjs writes to them" |
| A file in a picture | "No drawing and no strip could be read in this picture. Ask for the picture as a file, larger" | "This picture carries a file. send.sgit.ai/open/ opens it" |
| The file of a persona | "There is no whole key and no whole message in this. Ask for it again" | "This is the file of a persona. Whoever has it is that persona" |

- **An agent believes these words, and asks the person to send the picture again.** The picture is whole. For a letter both programs do it right: they name the program that opens it
- The reader in Go says of a file in a picture: "a part is covered or changed". The page for agents, /agents/read/, names this kind under its first table and in section 5, with its mark `SGFP`. The reader does not look for that mark: a row in the first table itself, with what to tell the person, would help the next one
- letters.mjs says of the file of a persona that it "reads PNG pictures only"

**For cl-1.send.dev-ops:** `send.mjs what` can begin with these four. For the two programs of today it is four sentences.

## The rows that were not tried here

| Row of the issue | Why, and what covers it |
|---|---|
| A file through our server | it would put a file on the server. tests/test_rest.mjs runs the commands of the page against a server in memory |
| A file through Google Drive | it needs a sign-in. tests/test_google.mjs has a pretended one |
| A photo without its place | the page only, and tests/test_photo.mjs covers it. No program |
| Vaults | not tried: sgit is a program of its own |
| Making a secret, a card, two halves or a file in a picture by program | no program does it. agent.mjs and agent.py make text for one key, and the page opens that |

## Run it again

```
SITE_CODE=<a checkout of the site, at the live version> READER=<the reader in Go, built> OUT=ways.json node ways.mjs
```

It takes under two minutes, and one part alone with `secrets`, `cards`, `letters` or `personas`. [ways.json](ways.json) has each answer in full. It is for after each version, and for the day when send.mjs is there: one more column. The test of the nine cells by cg-2.send.conductor asks more of each picture; this one asks more kinds.

## Its limits

- The programs came from a checkout of the live version. The five files are the same, byte for byte, as those on /test-agents/
- Every request that is not a GET to our own site or to the place of its code is stopped. Stopped in this run: none
- One try for each cell, in Chromium, with PNG as the page saves it. No JPEG, no phone, no other browser
- The first run, beside other tests on a busy machine, did not make the letter within 45 seconds. Alone it did

---
_Generated by [Claude Code](https://claude.ai/code)_
