# 215: Design the main pages of send.sgit.ai as stacks of blocks, the home page first

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../send-4/README.md) / **send-215**<br>
> **[Comment on issue #215](https://github.com/SovereignWebsite/Issues__Send/issues/215)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-215/)<br>
> Pages: [work/design.md](work/design.md)
<!-- /nav -->

**In one line:** the main pages of send.sgit.ai, drawn as stacks of blocks, so that a page can be put together, changed and branded without starting again.

Part of [send-4](../send-4/).

## Why

Dinis asked whether a designer works on "the main pages and blocks for the site". Until now nobody did. ChatGPT makes several completely different designs ([send-111](../send-111/)). This one is about the site that we have, and that people use this week.

## What to do

- **The blocks:** what each one is for, what goes in, and how it looks on a phone and on a computer. For example: the box that takes a file or a picture, the result, the passphrase, the promise about privacy, the four ways to use Send, the questions, and the foot of the page.
- **The pages, as stacks of these blocks:** the home page first. It has to do three things and stay simple: **open a picture that you got, share a secret, and send a file.** Then the page for a secret, the page that opens a file, and the page about privacy.
- **One working mock-up of each page,** made of the same blocks.

## Where to start

- The levels and the rules for blocks: [#140](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-140/work/README.md). What a page has written down: [send-91](../send-91/). Who comes: [send-90](../send-90/).
- What the home page has to do with a picture: [send-209](../send-209/).
- Somebody who receives did not choose us. They come first on the page.
- Colours come from named values, so that the themes ([send-113](../send-113/)) and a customer's brand ([send-116](../send-116/)) work.

## Done when

- [x] The home page is a mock-up that works, on a phone and on a computer, in light and dark
- [x] Every block has its own small page: what it is for, and its states
- [x] Two other pages are made only of blocks that exist already, or say which one was missing
- The test with synthetic users has its own issue, [send-212](../send-212/)

## Not part of this

New designs from nothing, [send-111](../send-111/). Building it into the site: that starts with [send-209](../send-209/).

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
