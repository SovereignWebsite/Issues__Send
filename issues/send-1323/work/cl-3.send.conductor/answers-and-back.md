# Two faults from the walk of a locked briefing (#1323)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1323: A picture with several files in it: what is left](../../README.md)<br>
> **[Comment on issue #1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1323/)<br>
> Pages: [work/cg-1-picture-folder/README.md](../cg-1-picture-folder/README.md) · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · [work/cl-2.send.skill/one-number-plan.md](../cl-2.send.skill/one-number-plan.md) · [work/cl-3.send.conductor/README.md](README.md) · **work/cl-3.send.conductor/answers-and-back.md** · [work/cl-3.send.conductor/locked-walk.md](locked-walk.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 1 January 2027. Patch: `answers-and-back.patch`, on top of `briefing.patch` (as taken in with #1348), against v0.2.84.

## 1. Copied answers in the language of the page
On a page in Portuguese, "Copiar as minhas respostas" copied English words around the answers ("My answers to debrief 3 of ...", "Notes:"). The line "Já vi" was already copied in Portuguese.

**Who reads the copied lines.** No program takes them apart:
- `tools/answers.mjs said` reads the reply that comes through Messages, as data (picks and notes), and not this text;
- in the Send site and the Conductor site, "My answers to" stands only where the text is made, never where it is read. A code search of SovereignWebsite and SGit-AI found nothing, but it did not find the site's own notes.mjs either, so that search proves little;
- the request of cl-1.send.crm (2026-12-29, slides with a question) already said "On a page in Portuguese these words are still English", as a limit and not as a rule.

**What changes.** The first line and the line over the notes now stand in elements of their own, above and between the answers, so the page puts them into its language. The questions and the answers themselves stay as they came. The name of the sender and the date are never translated ({!}). "Notes:" becomes "My notes:" in the copy, because "Notes:" is already a sentence of another Portuguese file, and a sentence lives in one file only. **What goes into Messages keeps its words in English, with the ids** ([needs/0]): that is the one fixed form, for the agent that reads it.

- `website/assets/briefing/notes.mjs`: the head line, the answers, "My notes:" and the notes as four elements; Copy joins them
- `website/assets/briefing/briefing.css`: the box of the answers scrolls as one, and the two head lines look like the rest
- `website/lang/pt/briefing.json`: four sentences

## 2. "Send them something back" below a briefing that somebody sent
briefing/frame.css hid it beside every briefing frame. That rule came with v0.2.52, for a briefing that is dropped on the page as a picture: there is nobody to answer there. A briefing locked for one person came later, as a file that somebody sent, and the rule hid the way back from that reader too. Nothing in that change or in #1103 says that it was meant. It now stays hidden for a dropped picture, and it is shown for a file that somebody sent. It stands under the briefing, and so not between the reader and its questions, at 390 px too.

- `website/assets/briefing/frame.css`: the rule applies only where the page has no `#inside-says` (the line of a file that somebody sent)

## 3. A fault of my own in briefing.patch
`briefing.patch` (#1333, #1348) gave the table of a CSV two colours as fallbacks (`#ccd`, `#f4f4f6`). That put good.py's named_colours at 80, over its limit of 77. They are now only the site's own names (`--sg-border`, `--sg-panel`). good.py passes again.

## Tests
In `tests/test_briefing_page.mjs`:
- **new, in English and in Portuguese at 390 px:** a reader answers one question and writes one note, and copies. The copy begins with the head line in the language of the page and has "My notes:" in it (both in Portuguese on a Portuguese page, with no English word around the answers). The answers themselves stay as they were written. The Portuguese is read from the language file, as the tests may not write it themselves.
- **the test "sent on in a picture and opened on /open/"**, at 390 and 1280 px: "Send them something back" is visible after "Show what is in it", and stands below the briefing.
- three assertions read the box `.b-answers-text` in place of `.b-answers pre`, because the head line is no longer in the `pre`; one of them expects the head line in Portuguese on a Portuguese page.

**Without the change, the new test fails in both languages, and the test for the way back fails at 390 and 1280 px.** With it they pass.

## Checks, on v0.2.84 with briefing.patch and this patch
The build ran; the gate passed; good.py passed; `lang.py missing pt` found 0 and `lang.py unused pt` nothing. `briefing briefing_page answers_back lang:list lang:looks`: 5 of 5 parts good.

## Site files touched
`website/assets/briefing/notes.mjs`, `website/assets/briefing/briefing.css`, `website/assets/briefing/frame.css`, `website/lang/pt/briefing.json`, `tests/test_briefing_page.mjs`.
