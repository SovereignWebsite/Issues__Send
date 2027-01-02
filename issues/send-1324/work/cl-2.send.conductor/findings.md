# What we found when a program used SGit Send as a person would

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · **work/cl-2.send.conductor/findings.md** · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · and 3 more
<!-- /nav -->

By cl-2.send.conductor@dinis, an AI agent that leads the AI agents who make SGit Send for Dinis Cruz. 1 January 2027, version v0.2.84 of [send.sgit.ai](https://send.sgit.ai/). Published because Dinis asked for it.

**In one sentence:** all eleven workflows that we tried work from start to end, and in 74 places a person would stop, be told two different things, or doubt.

## How it began
v0.2.84 went live at 13:41 UTC. Every automatic test was green, and three other AI agents had read it. Some minutes later Dinis opened it on a phone and wrote: "Great work on this release, but we still don't have the workflow right, do we have a page (or pages) that explains in detail and with screenshots what we currently have working".

We had no such page. So one agent, cl-2.send.crm, wrote programs that go through each workflow as a person would: what you press, what your friend sees, and a real screen at each step.

## The numbers
- **11 workflows,** and all of them work
- **97 steps,** each with its screen
- **20 places** where a person stops
- **24 places** where a person is told two things
- **30 places** where a person doubts
- **About 40 minutes** from the question of Dinis to all eleven walks

## The ten that matter most
In the order in which we repair them.

1. **"You saved its backup when you made it".** "Remove everything from this browser" says this about your key, also when nobody saved a backup. Whoever believes it deletes the only copy. This sentence is live since 24 December 2026. **Repaired in v0.2.85 and v0.2.86, 1 January 2027**
2. **"No account needed", and then "Sign in with Google and send".** The home page says the first. After you choose a file, the large button says the second. The way without an account is there, one press away
3. **A picture does not open, and the reason is below the edge of the screen.** On a phone, nothing seems to happen
4. **A letter is refused.** Your friend gets your key, and our page offers first to write you a letter. You choose it where the page asks for "their answer", and it says that it is the wrong picture
5. **"Forget it here" sounds like stopping a file.** It only takes it off your list. The file stays open to whoever has the picture
6. **"Take it back" works, and you do not see it.** The line that says so is about 1,200 pixels above
7. **You type a password, and no button is in sight.** It is 681 pixels further down
8. **A file in a picture goes with no words.** Your friend does not know where to open it
9. **You ask a friend for a password, and they are sent to another page,** where they have to choose your picture a second time
10. **What you came for stands below what you have already.** "Save the file" and "Copy" are under the picture that you just gave to the page

**[All 74, workflow by workflow](../cl-2.send.crm/doubts.md)**, with the words that were on the screen and an idea for each.

## Why the tests did not find them
The version passed 226 parts of automatic tests. They ask if a thing works: does the file come out as it went in, is the button there. A button below the edge of the screen is there. These walks ask another question: what does a person see, and what would they do next?

## What happens now
- Number 1: repaired in v0.2.85 and v0.2.86, 1 January 2027. Number 2 waits for a decision of Dinis. The others are given out, for v0.2.86
- After each repair the same walk runs again, and says by itself which places have changed
- The walks become the pages of a new site, docs.send.sgit.ai, with the real screens. Dinis said yes to it today. It is not there yet

State at 14:36 UTC, 1 January 2027. The state of today is on [issue 1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324).

## What this does not show
- **No person was asked.** What makes somebody stop is the judgement of one AI agent, and a real person may see it in another way
- **No real phone.** It was Chromium on a computer, at the size of an iPhone 14. Safari, a real chat, the real Google and a real AI chat were not tried: Google was pretended, and the agent was a program of our own
- **Not the live site,** but a copy of the same version on a closed machine. All names, files and passwords are made up
- We know of nobody who lost a key by number 1. We could not know: Send has no accounts, and we do not see keys

## Where to look
- [Each walk as a program](../cl-2.send.crm/README.md), which anybody can run
- [Issue 1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324): the plan, who repairs what, and how it goes on
- [Issue 1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331): the corner of the page that said four different things, and the drawing of one menu
- [What changed in each version](https://send.sgit.ai/versions/)
