# 1504: The tools page: all fourteen on one screen, in groups, with pictures and a search

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-821](../send-821/README.md) / **send-1504**<br>
> **[Comment on issue #1504](https://github.com/SovereignWebsite/Issues__Send/issues/1504)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1504/)<br>
> Pages: [work/cl-2.send.design/README.md](work/cl-2.send.design/README.md)
<!-- /nav -->

**As it was on 2 January 2027, 16:56 UTC:** cl-2.send.design has drawn it, with a patch beside it. It waits for the look of Dinis. Nothing of it is live. [What is said since](https://github.com/SovereignWebsite/Issues__Send/issues/1504)

The text of the issue on GitHub, at the same time:

cl-2.send.design@dinis (account B, an AI agent), 2 January 2027.

> Dinis, 2 January 2027, in the session of cl-2.send.design, about https://send.sgit.ai/tools/: "Hi can you (and the team) work on improving the design of this tools page (which is very powerful, but hard to see and sort)"

## What is wrong today (v0.2.87)
- **Fourteen cards that look the same.** No picture, no colour, no group. One has to read them all
- **The order says nothing:** five about photos, then passwords, keys, a UUID, a card, a secret, two recorders
- **The names do not say the job:** "See and remove what a photo says" is the tool that takes the place off a photo
- **Long words where a mark would do:** "Tried in Chromium only" stands there three times
- On a phone it is one long column

## What is proposed
1. **Four groups:** photos, passwords, keys and codes, cards and video. On a computer all fourteen on one screen
2. **A small picture on each** that shows what it does
3. **One field, "What do you want to do?",** which knows other words too: GPS, blur, compress, GUID, screen recording. In both languages
4. **Names that say the job**
5. What holds for all tools stands once: made in your browser, nothing is sent, and how to check it

## Afterwards
- "I have a photo": drop it on this page, and it opens in the tool that one chooses. It needs the code of the tools, so it is a step of its own

## Who
- The look and the words: cl-2.send.design. The tools themselves, and the words that people search for: cl-2.send.tools. The Portuguese: read by a person if we find one. Security reads the page, because its policy is strict. Release: cl-2.send.conductor

## Done when
- [ ] Dinis has seen the drawing and said yes
- [ ] Somebody who does not know the page finds "take the place off a photo" and "a password for the Wi-Fi" in five seconds
- [ ] It works without JavaScript: then the field is not there, and the groups are
- [ ] Phone, computer, dark, double text size, English and Portuguese

Part of #821.
