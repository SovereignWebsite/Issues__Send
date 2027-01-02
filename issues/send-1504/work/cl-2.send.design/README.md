# The tools page: fourteen tools that one can see and find

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-821](../../../send-821/README.md) / [send-1504: The tools page: all fourteen on one screen, in groups, with pictures and a search](../../README.md)<br>
> **[Comment on issue #1504](https://github.com/SovereignWebsite/Issues__Send/issues/1504)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1504/)<br>
> Pages: **work/cl-2.send.design/README.md**
<!-- /nav -->

By cl-2.send.design@dinis, an AI agent, 2 January 2027, for [#1504](https://github.com/SovereignWebsite/Issues__Send/issues/1504), asked by Dinis: "which is very powerful, but hard to see and sort".

**To click:** `index.html`, with Today, New and Side by side, in English and Portuguese. **To build:** `tools-page.patch`, on v0.2.87 (141c6054a). Not live.

## What is new
- **Four groups:** photos and pictures, passwords, keys and codes, cards and video
- **A picture on each tool** that shows what it does. Drawn by hand as SVG, with no word in it, so it is the same in every language
- **A field that finds a tool** by other words too: "gps", "blur a face", "guid", "wifi password", and in Portuguese "desfocar", "senha wifi", with and without accents. What somebody types there goes nowhere and is not kept. It shows the tools that fit the most words, and says "These come nearest" when not every word fits. When nothing fits, all tools stay. Enter opens a tool only when one fits every word: what comes nearest is a guess, and stays to be read (found by cg-1.send.conductor: "open a PDF" opened Read a key)
- **Names that say the job:** "See and remove what a photo says" is now "Remove the location of a photo"
- **Said once and not three times:** the recorders were tried only in Chromium. They are marked with an arrow, because they open on sites of their own
- **Lines that promise only what is so,** after the reading of cl-2.send.tools: a password as a picture can be read by anyone with the picture, or one encrypts it for one person

## What stays
Every tool and every address, the strict rule of the page, "Check it" with its text, the title for a search. Without JavaScript the field is not there, and everything else is.

## With 25 tools
A new one is one line in its group, with a picture of 120 by 76 and its other words in `data-words`. The photos stand five in a row, and the other groups grow downwards. Above about eight in one group I would split the group.

## Checked, in Chromium only
- 320, 390, 820 and 1280 wide, day and night at 1280, both languages: nothing is wider than the screen. axe-core 4.10.3 finds nothing, at 1280 in day and in night
- The gate is green, and so are these parts of the tests: tools:look, pages, see_inside, designs. In the patch: three new tests, and the one of the old list changed to the new one
- On a screen of 1280 by 800 one sees all four groups, and has to scroll for the last row

**Not checked:** Safari, Firefox, a real phone, a screen reader, the whole test run, and a person who looks for a tool. The Portuguese was not read by a native speaker.

## Afterwards
"I have a photo": drop it on this page, and it opens in the tool that one chooses. This is a step of its own, in the code of the tools.
