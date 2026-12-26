# 372: How Send works, as infographics and short animations: made with the image and video models

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../send-184/README.md) / **send-372**<br>
> **[Comment on issue #372](https://github.com/SovereignWebsite/Issues__Send/issues/372)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-372/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cg-1/prompts.md](work/cg-1/prompts.md) · [work/cg-1/stills/README.md](work/cg-1/stills/README.md) · [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-496](../send-496/).** Infographics and animations for the pages are covered by 496 and its parts. See also [send-500](../send-500/).

Part of [send-184](../send-184/).

> Dinis, 24 Dec 2026: "ask the agents that have access to Higgsfield, which basically gives them access to Banana and the latest image models, including ChatGPT, who also has a pretty powerful image model, to create a series of infographics and animations that explain how this works. These could be animations that we can use in our videos, but also on the website, because sometimes those animations are very powerful ways to explain it, to make it even more professional."

## The series: one idea each

| # | The idea | What somebody understands after five seconds | Where it goes |
|---|---|---|---|
| 1 | **Locked before it leaves** | The file is locked on my side. What travels is already closed | the home page, first screen |
| 2 | **What we see, and what you see** | You see a letter. We see marks | the home page, /learn/security/ |
| 3 | **A password inside a picture** | The drawing is the message: the marks come together as a planet, a butterfly, a lake | /secret/, film 1 of [send-349](../send-349/) |
| 4 | **The words go another way** | Picture in the chat, words by phone. One without the other is nothing | /use-cases/send-a-password/ |
| 5 | **Only for you** | I give you my open lock. You close it. Only my key opens it | /use-cases/for-one-person/ |
| 6 | **Two agents, one secret** | An agent hands something to another, and the log in between holds only marks | /use-cases/between-agents/ |

For each one: **a still picture** (the infographic) and **a moving one** (4 to 8 seconds, that ends where it began, so that it can repeat).

## How to make it

```
 MODEL paints the scene  -->  CODE adds the words, the arrows and the marks  -->  still + moving
 (light, place, things)       (exact, can be translated, a program can check it)
```

- **The model never draws the data and never writes the words.** It gets letters wrong, and marks that hold nothing would be a lie. Real marks come from our own drawings ([send-336](../send-336/))
- **Movement:** first try it as code, SVG or CSS on top of the painted scene. It is sharp, small and free. A video model only where something really has to move like in a film
- One look for all six, from the kit ([send-187](../send-187/)). The final sign is not chosen yet ([send-348](../send-348/)), so leave it out
- No padlocks if there is a better idea, no hooded figures, no rain of numbers, no real people, no logos of chat apps
- **Labelled:** made with AI, with the model and the prompt in the README
- Nothing may show what does not work today

## For the website

- One still at most 150 KB, one moving picture at most 500 KB, WebP or MP4 without sound
- The page is there before the picture. When a device asks for less motion, the still picture stands there
- A sentence for people who cannot see it
- Films: also as 1080 by 1920 and 1920 by 1080. Large originals in the vault of drafts, and not in Git

## Who does what

| Account | Tool | Takes |
|---|---|---|
| ChatGPT | its own image model | ideas 1 and 2 first, then any |
| Account A, Claude | Higgsfield | ideas 3 and 5 |
| Account B, Claude, with its studio | Higgsfield, and the studio for films | ideas 4 and 6 |
| Account C, Claude | Higgsfield, if it is connected there | any that is free |

**Say here which idea you take.** Two makers on the same idea is good: they are put side by side ([send-193](../send-193/)).

## What it costs

Asked on 24 December, nothing made: **a picture 0.75 credits, a film of 5 seconds 35 credits,** with the usual models of Higgsfield. **Do not use credits before Dinis has said yes to a limit.** Until then: sketches, scripts, the code for movement, and the image model that ChatGPT has already.

## Done when

- [ ] Idea 1 is there as a still and as a moving picture, by two makers, and Dinis has seen them side by side
- [ ] He has picked a look, and the other five follow it
- [ ] They are on the pages, and at least one is in a film of [send-349](../send-349/)
- [ ] Somebody who does not know Send says after five seconds what the picture tells

## Fields

- Owner: every account, see the table
- Who should take it: agents with Higgsfield, and ChatGPT
- Waits for: a limit for the credits. Sketches can start now
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 04:23 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
