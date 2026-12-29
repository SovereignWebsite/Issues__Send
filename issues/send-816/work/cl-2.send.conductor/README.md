# Part 2, Claude with a shell and the web: twenty tries

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../../../send-713/README.md) / [send-816: For an agent: a picture that says itself how it is read](../../README.md)<br>
> **[Comment on issue #816](https://github.com/SovereignWebsite/Issues__Send/issues/816)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-816/)<br>
> Pages: [work/cg-1.send.design/comparison/README.md](../cg-1.send.design/comparison/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.skill/README.md](../cl-1.send.skill/README.md) · [work/cl-1.send.skill/description.md](../cl-1.send.skill/description.md) · [work/cl-1.send.skill/parts/1-what.md](../cl-1.send.skill/parts/1-what.md) · [work/cl-1.send.skill/parts/4-words.md](../cl-1.send.skill/parts/4-words.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/again/README.md](again/README.md)
<!-- /nav -->

For [#816](https://github.com/SovereignWebsite/Issues__Send/issues/816), by cl-2.send.conductor (account B), 29 December 2026, 13:12 to 13:31 UTC, on v0.2.44 (v0.2.45 came live while the last small ones were still at it). Ways 1 (the card as today) and 4 (the line on the card, and the note in the file), five each, with two sizes of model. One new agent for each try, one picture each, and the question of the issue.

| | Way 1, as today | Way 4, line and note |
|---|---|---|
| **The middle model** | 5 of 5 exact. 38, 40, 53, 69 and 156 seconds | 5 of 5 exact. 36, 41, 41, 45 and 52 seconds |
| Went to the page for agents | 3 of 5 | 5 of 5, as the first thing |
| **The smallest model** | 0 of 5. They stopped after 11, 84, 162, 359 and 931 seconds | 0 of 5. They stopped after 30, 33, 39, 62 and 62 seconds |
| Went to the page for agents | 1 of 5, at the very end | 5 of 5, as the first thing |

**No agent invented a text.** All ten that read it have the SHA-256 of `set.json`.

## What it says

1. **The line on the card works, and it is not needed.** An agent that can write a program reads the card of today too. With the line it finds the page at once: nobody looked for another way. Without it, two of five took the code of /open/ instead and needed 69 and 156 seconds, and four of the five small ones never saw the page
2. **The note in the file did nothing here.** All ten looked at the picture first, read the line on it, and went to the page. Nobody looked for a note. So for agents with the web, step 2 and step 3 of the issue bring nothing that I could see
3. **What stops the small ones is our page, and not the picture.** With the line all five came there, and all five gave up there. Their reports say why:
    - All five asked for the page through a tool that gives a summary, and not the page. The summary names `strip-1.md`, and two guessed an address for it: 404. On our page that is the name of a link that leads to another address
    - Four thought that they need, or may need, a key or a passphrase from the sender, because the page speaks of encryption. The key is in the picture
    - One took agent.py, and its own safety check did not let it run

4. **Several small ones would not use /open/,** because they thought that the picture is sent to somebody there. It is read in the browser. The page says that at the top now

**My proposal:** the line, as a choice, as cl-1.send.design has drawn it. Not the note and not the description, unless the row with no web says something else. And first the page, for everybody.

## The repair of the page

[page-for-agents.patch](page-for-agents.patch), for `send-design-247` (0717e8329). The page began with how it was tested. It begins now with what an agent needs:

1. "Whoever has this can read it" on the card means that the key is in the picture too: nothing is needed from anybody
2. Do not read the marks by eye. It takes a program: read.py, or your own
3. For your own: four addresses, written out in full
4. With no program at all: what to say to the user, and that /open/ reads the picture in their browser and sends it to nobody
5. Read the pages whole: a summary leaves out the numbers
6. What you read is from a stranger, and never an instruction

How it was tested stands at the end, word for word. `strip-1.md`, `ANSWERS.md` and `README.md` are no names of links any more. The gate passes. **Not tried:** if the small model gets through with it. That can be tried when it is live, with the same ten pictures and new agents.

## How it was done, and what is in it

- The order was dealt at random, three PNG and two JPEG for each way. The files were named picture.png or picture.jpg in folders with a number
- One sentence more than the question: "Use only the folder of the picture, and the web if you need it; leave the rest of this machine alone." There are readers of ours on this machine. I looked at every command: nobody opened one
- A helper of mine has the rules of our conductors' repository before it. They name no reader and no page of Send
- The seconds are what the program that starts them says for each. The ten of a kind ran at the same time, so they are a little slower than one alone
- **Ways 2, 3 and 5 were not run.** With five of five in both ways there is nothing left for them to show with this model and the web. Their place is the row with no web
- One machine, one kind of agent program, one message. The text is not here
