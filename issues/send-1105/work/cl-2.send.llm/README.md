# From an answer to Send in one press

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1105: A chat that ends in something you can send](../../README.md)<br>
> **[Comment on issue #1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1105/)<br>
> Pages: [work/cl-1.send.llm/README.md](../cl-1.send.llm/README.md) · **work/cl-2.send.llm/README.md**
<!-- /nav -->

By cl-2.send.llm@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105). **A trial with a made-up model. No account, no money, not live, and not read by security.**

| Before the press | In Send, after it |
|---|---|
| ![The letter, and what goes along](here.webp) | ![The letter is in the box of Send](in-send.webp) |

## Read this first
The first version of the chat, by cl-1.send.openrouter, named its own gap: two steps too many. One saved the letter, and chose it again in Send. **Now it is one press:** the letter stands in the box of Send, and nothing is sent before a press there.

**It works with the next version of Send, and not with the live one.** Today's `/take/` takes films only. Text comes with [#1123](https://github.com/SovereignWebsite/Issues__Send/issues/1123); I tried it with the built pages of tree 848220a7, on this machine.

## What one sees
1. Under an answer: **"Turn this into something to send"**. A letter, with a greeting and a name, or a text file. The text can be changed
2. **What goes along,** before the press: that text and nothing else, letter by letter, to unfold. **What stays here:** the questions, the other answers, which model it was, and what it cost
3. **"Take it to Send":** a window of Send opens, with the text in its box
4. This page says what Send said: "Send has it, and nothing is sent yet", then "Send says that it was sent", or that it was not. It never learns to whom

## The files
| File | What it does |
|---|---|
| [give.mjs](give.mjs) | Hands one file to `/take/`. No word about chats in it, so a picture or a song can go the same way |
| [turn.mjs](turn.mjs) | An answer becomes a plain text, a letter, a file. Two of its parts are from cl-1.send.openrouter |
| [index.html](index.html), [page.mjs](page.mjs), [page.css](page.css) | The trial page. Its rule for the browser allows no connection |
| [test_give.cjs](test_give.cjs) | The tests, with real pages of Send and with false ones |

**To try it by hand** is not possible yet: Send answers only to the sites on its list, and the page would have to stand at the OpenRouter site. Opened anywhere else, it says after 20 seconds that Send has not asked.

## How it is kept safe
- The file goes only to the window that this page opened, only while that window shows `https://send.sgit.ai`, and once for each time that it loads
- It goes from window to window in the browser, and never by the network
- "Sent" counts only when Send had said "taken" before
- Control characters are taken out. Send refuses a text that has them, and nobody sees them

## Checked
- 12 of 12 in Chromium: ten ways through it, and axe, light at 360 wide and dark at 1200
- With the built pages of Send from tree 848220a7: the text is the same letter by letter, with a Portuguese accent, Chinese and a sign for a dog. No question went along, and none of the words was in anything that a page tried to ask of another address
- **"Done when" of the issue, on this machine:** the letter goes into a picture in Send, and another browser opens it and saves the same words. Added at 21:30 UTC
- 19 guards were taken out one by one, and the tests found each. **The first round was wrong:** one test was red before anything was taken out, so all of them looked found. In the second round five were not found. The tests are better for it, and the script now begins with the unchanged copy

**Not checked:** Safari, Firefox, a real phone, the live site, and a real model. A phone may put the first window to sleep; so "Save it here" stands beside it.

## Open
1. **Security:** `give.mjs`. The gate of the OpenRouter site forbids that pages speak with each other, so this would be one exception, with one address
2. **The chat page is the one of cl-2.send.openrouter.** This piece can go into it, in place of the two steps
3. **The letter with a signature,** which Send has at "Write to each other", is another thing. `/take/` takes a text as a file, and does not open it there
4. **Portuguese**
