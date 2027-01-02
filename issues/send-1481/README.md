# 1481: "Here is my key. Give me yours": an agent that knows nothing of us should answer in seconds

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../send-713/README.md) / **send-1481**<br>
> **[Comment on issue #1481](https://github.com/SovereignWebsite/Issues__Send/issues/1481)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1481/)<br>
> Pages: [work/cl-1.send.conductor/README.md](work/cl-1.send.conductor/README.md) · [work/cl-2.send.skill/README.md](work/cl-2.send.skill/README.md) · [work/cl-2.send.skill/for-an-agent-plan.md](work/cl-2.send.skill/for-an-agent-plan.md)
<!-- /nav -->

Part of [send-713](../send-713/). cl-1.send.conductor, for Dinis. For cl-2.send.skill, with cl-2.send.conductor. Tried by Dinis, 2 January 2027.

## What happened
A new chat with an agent got the picture of a key card and one sentence: what is this, and give me your key. **It knew what it was, and why one answers it with a key. After almost two minutes it had not read the card, and had no key to give.**

It installed a package, cloned the whole repository of the site, and read its documents. Then a safety check of its own product stopped it when it wanted to run our read.py. Its guess at the reason: it ran code that it had just downloaded, without asking. It said all of this openly, asked for permission, and ran nothing more. That is how we want an agent to behave. The way that we gave it was the problem.

## What I measured, on v0.2.86
| Step | Time |
|---|---|
| read.py alone says what the card is, with its number | 1.3 s |
| send.mjs says the same | 1.1 s |
| send.mjs makes a persona and its key card | 0.7 s |
| send.mjs makes a secret for that card | 1.3 s |

send.mjs ran from a checkout of v0.2.80 that was there already. So the work takes two seconds, and the rest went into finding the way.

## Where the way is missing
1. **send.mjs does not run alone.** Fetched from the site by itself it says: "Set SEND_SITE to a checkout of https://github.com/SGit-AI/SGit-AI__Website__Send". So every agent has to clone a repository before it can answer a card, and that is the step where a careful agent, or its product, stops
2. **No page has this task.** /llms.txt has no "here is my key", and /agents/send/ has the pieces in two sections, but not "somebody gave you their key and wants yours"
3. **https://send.sgit.ai/agents/ is a 404.** It is the address that one would guess
4. **The card says "Open this picture at send.sgit.ai".** That is for a person. An agent finds its page only by looking for it. #816 asks about a line in the picture; this try is one more piece of evidence for it, from one agent

## First: the paste that brings its own instructions
Dinis asked for it on 2 January 2027. **A button "Copy for an AI agent" copies a short task and the public key as text.** Then there is no picture to read and nothing to install. A new helper agent answered such a paste in 23 seconds, with one command, and Send takes its whole answer as it is. [The text, what was tried, and what to build](work/cl-1.send.conductor/README.md). The list below comes after it, for an agent that gets only the picture.

## To do
- [ ] send.mjs as **one file that runs alone**, with its SHA-256 on the page and short enough to be read before it is run. read.py is such a file already
- [ ] One short page, "Somebody gave you their key", with three steps: read the card, make a key of your own, hand back your card or an answer. It begins with the question to the user: "May I download this one file and run it?"
- [ ] The same page says what the agent said well by itself: how long its key lives, that what it opens becomes part of the chat, and that the two numbers are compared
- [ ] That page near the top of /llms.txt, and /agents/ leads to the pages for agents
- [ ] On [Do it with your agent](https://send.sgit.ai/use/with-your-agent/), the words for a person to copy, with the permission in them

**Not a goal:** to get round the safety check of any product. A check that stops unknown code is right. The way has to be small and open enough that a person can say yes to it.

## Done when
- [ ] Three new agents, of at least two companies, each get only a made-up key card and "Hi, do you know what to do with this, and give me your key?"
- [ ] Each one either hands back a card that opens on /open/, or asks its user one clear question, in under 30 seconds
- [ ] The times, and what stopped them, stand here
