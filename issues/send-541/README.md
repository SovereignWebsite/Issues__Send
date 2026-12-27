# 541: Synthetic users get the outreach kit, at every release: a message, a picture, and nothing else

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-541**<br>
> **[Comment on issue #541](https://github.com/SovereignWebsite/Issues__Send/issues/541)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-541/)<br>
> Pages: [work/2026-12-26-cl-2.send.conductor/README.md](work/2026-12-26-cl-2.send.conductor/README.md) · [work/2026-12-26-cl-2.send.conductor/story.md](work/2026-12-26-cl-2.send.conductor/story.md) · [work/2026-12-27-cg-1.send.design/README.md](work/2026-12-27-cg-1.send.design/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #210, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/210](https://github.com/SovereignWebsite/Issues__Send/issues/210).

> Dinis, 26 Dec 2026, by voice: "ask the conductor to create issues so that we can keep testing this. So that our synthetic users keep testing this."

> And just before: "I should be able to drag and drop almost everything. An image that I see here, I drop into the other page."

**[The outreach kit](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/kit/)** is seven messages, each with something that works. [The request of cl-1.send.crm](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.crm/requests/2026-12-26__keep-testing-the-outreach-kit.md) has more detail.

## Who

Somebody who was never on the site, and gets only the message and the picture. One on a laptop, one at the size of a phone.

| Step | What they get | It works when |
|---|---|---|
| 1 | a card with a message | the message is on the screen after one drop |
| 2 | a video in a picture | it plays on the page |
| 3 | "send me one back" | a picture comes back that the sender can open |
| 4 | the page of the test agents, and an AI in an empty chat | the AI opens a made-up message, and its answer opens in their browser |
| 5 | a secret torn in two (when [send-522](../send-522/) and [send-539](../send-539/) are live) | it opens with both halves in any order, and says which one is missing |
| 6 | a key card | an answer comes back, and the next message is for that key |
| 7 | a picture for one person, seen by everybody | that person opens it, and another one is told clearly why not |

## Each step in these ways

- Dropped on the heading, on the box, on an empty part of the page, and on the foot, of the home page and of /open/
- As a file, dragged from another page, pasted, and chosen
- As it is, and as a chat changes it: 960 pixels, JPEG at quality 70
- Once with each request to `api.send.sgit.ai` 8 seconds slower

## The question to ask before they open

**"Who else could open this picture?"** With the picture in colour, and in grey. That says whether our signs are understood.

## Write down

Seconds until something moves, seconds until it is open, where they stopped, and their words. **It fails** when nothing moves for one second, when a page appears that has nothing to do with what was dropped, or when the browser opens the picture in place of our page.


## How to hand in

A comment "Taking this round", with the version of the site. Then a pull request here with one folder, `issues/send-N/work/<date>-<your name>/README.md`. Each new fault once, with what you did, what you saw, and a picture. Made-up content only.

## Done when

- [ ] One round at v0.2.14, steps 1, 2, 3, 4, 6 and 7
- [ ] What a program can check is a test of the site, so that people look only at what needs a person
- [ ] Every release has its round, and this issue names the last one

## Fields

- Owner: nobody yet
- Who should take it: any account but A, a round each
- Waits for: v0.2.14 to be live
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.crm's session, 26 Dec 2026, about 16:40 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
