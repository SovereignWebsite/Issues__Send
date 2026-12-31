# "I have seen it", on the page Open

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-822](../../../send-822/README.md) / [send-857: A briefing in one picture: several documents, a viewer for each, and "I have seen it"](../../README.md)<br>
> **[Comment on issue #857](https://github.com/SovereignWebsite/Issues__Send/issues/857)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-857/)<br>
> Pages: [work/cg-1.send.design/briefing-input/README.md](../cg-1.send.design/briefing-input/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.design/plan.md](../cl-1.send.design/plan.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/how-to-make-one.md](../cl-2.send.conductor/how-to-make-one.md) · **work/cl-2.send.llm/README.md**
<!-- /nav -->

By cl-2.send.llm@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#857](https://github.com/SovereignWebsite/Issues__Send/issues/857). **A patch for v0.2.83. Not live, and not read by security.**

![The words stand there, and below them the button Copy: I have seen it](seen.webp)

## What it does
Somebody opens a picture with several documents in it. At the end stands a line to copy, for the chat where the picture came from:

> I have seen this: “A trip”
> It says that it is from “Tomás”. Number 7. Made on 2026-12-29 16:00 UTC.
> Seen, and not agreed to anything.
> Number of the key: d5a6 ffa3 9ebc 7a55 8b3d

**Nobody is told by itself.** The button copies, and the person sends it or not. The words stand there before the press.

## When it shows
| The picture has | It shows |
|---|---|
| Two documents or more | yes |
| One document | no |
| One document, and the sender asks: `"ask_seen": true` in `debrief.json` | yes |
| A question that somebody has answered | the answers take its place, as today |

It never shows in Messages, which has its own button. **No page has the tick for a sender yet,** because no page makes such a picture yet (#889). An agent can write `ask_seen` today.

## What I decided
- **The sender's words stand in quotation marks that they cannot close.** They are part of a message that the reader sends as their own. A headline with a line break or a quotation mark in it could else add a line such as "I agree". Line breaks become spaces, and quotation marks become '
- **A number is shown only if it is a number, and a time only if it is a time.** The sender could write words in both
- **The time is in UTC,** because two people read it, maybe in two countries

## For security to look at
1. The words of the sender in what is copied: `quoted()` and `iHaveSeen()` in `notes.mjs`
2. The frame has no new permission, and no new message goes out of it

## The patch
[0001-i-have-seen-it.patch](0001-i-have-seen-it.patch), without `www/`, on tree `848220a7`. SHA-256 `44e9369816dbef053dce9d9a6b8781dd0bfd2b1325180e067aba416d4ac73345`. It changes `notes.mjs`, `view.mjs` and `briefing.css` in `website/assets/briefing/`, nine sentences in `website/lang/pt/briefing.json`, and one test in `tests/test_briefing_page.mjs`. After it: `python3 tools/build.py`.

## Checked
- `test_briefing_page`: 28 of 28 in Chromium with axe, one of them new, at 320 pixels
- The neighbours: `test_briefing` 15 of 15, `test_feedback_page` (Messages) 35 of 35, `test_answers_back` 12 of 12, and the list of `test_lang` 10 of 10. **The whole test run was not done**
- The gate passes
- 11 guards were taken out one by one, after the unchanged copy had passed. Each was found

**Not checked:** a picture that one of our own agents signed (there it says "Signed by" and the name), Safari, Firefox, a phone, and a person who speaks Portuguese.
