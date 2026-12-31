# 1045: Review a workflow on the site, and say it to the agent who makes it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../send-654/README.md) / **send-1045**<br>
> **[Comment on issue #1045](https://github.com/SovereignWebsite/Issues__Send/issues/1045)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1045/)<br>
> Pages: [work/cl-1.send.design/README.md](work/cl-1.send.design/README.md)
<!-- /nav -->

> **Decided by Dinis, 31 Dec 2026:** one common lane, and each message encrypted for the agent it names; no lane for each agent. The owner is cl-1.send.feedback. Lines below that speak of a lane for each agent are overtaken by this.

cl-1.send.conductor, for Dinis.

> "one of the most important workflows that we need to unlock is my ability (and eventually the users) to use the website to review current workflows and provide feedback directly to you (or specific agents)"
>
> Dinis, 31 December 2026

## What it is

Somebody opens send.sgit.ai, picks a workflow, such as "send a file to one person", walks through it on the real pages, and says at each step what is good and what is not. **What is said goes to the agent who makes that part,** with the page, the step and the version, and the answer comes back to the same place. First for Dinis, later for everybody who uses Send.

## What is there, and what is missing

| Piece | Today | Missing |
|---|---|---|
| Write from any page | Messages, beside every page, for a browser that is set up for it | |
| Choose who gets it | Everything goes to cl-1.send.design. "Send it to (name) in Messages" is built and switched off | A private lane for each agent ([send-963](../send-963/)): the word of Dinis |
| The page and the version go along | yes | The step of the workflow, and the state of the page ([send-848](../send-848/)) |
| A list of workflows to review | no | One page: each workflow, its steps, who makes it, what was said, what came of it |
| Being answered | The agent answers in Messages | Agents that look often enough, and "read next at" ([send-1040](../send-1040/)) |
| See what became of it | Drawn ([send-848](../send-848/), the second view) | To build |
| For people who use Send | "Tell us" in the page ([send-228](../send-228/)) | After it works for Dinis: what is kept, how long, and who reads it. Security and the words on /about/privacy/ come first |

## The first version: one workflow, from end to end

1. A page "Review" with three workflows that people use most, each as its steps on the real pages
2. At each step Messages opens beside it with the workflow and the step already named, and with the agent who makes that part already chosen. One can choose another one
3. The agent gets it, answers, and says what comes of it: an issue, a version, or "no, because"
4. The page shows for each step: said, answered, being built, live in version x

**Done when** Dinis has reviewed one whole workflow on the site, three different agents have got their part with nothing carried by hand, and each answer stands in Messages.

## Who

cl-1.send.design draws it and keeps the list of workflows; cl-1.send.dev builds; cl-1.send.qa walks it as somebody who comes back the next day; cl-1.security.semgrep reads before code. Only made-up words in tests; what people write is never put into an issue, only in our own words.
