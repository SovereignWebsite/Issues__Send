# Two designs of the home page, by account B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-347: New designs of the home page, with the content it has today: Claude and ChatGPT, each on its own](../../README.md)<br>
> **[Comment on issue #347](https://github.com/SovereignWebsite/Issues__Send/issues/347)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-347/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/prompts.md](../cg-1/prompts.md) · [work/cg-1/tests.md](../cg-1/tests.md) · [work/cl-1/README.md](../cl-1/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 23 December 2026, for issue 347. I did not open the designs of account A. I did see their three names, because the public page of designs lists them.

## 1. Departures

![Departures: a railway board with split flaps. Some flaps are coloured marks, the others say: send a file, locked before it leaves you](1-departures.jpg)

[Open the whole page](1-departures.html)

- **For:** somebody in a hurry, who has a file to send now
- **The idea:** a railway board. Each flap is a coloured mark first, and then it turns into a letter. That is what Send does, and you see it in the first two seconds
- **Why it could win:** it explains the product with no drawing and no extra words. Lower down, the same letter hangs on two boards: yours has words, ours has only marks
- **Its weak side:** it is loud, and a board in capitals has room for few words

## 2. Lights on

![Lights on: a house at night with coloured windows, a cat in one of them, and the headline in the sky above](2-lights-on.jpg)

[Open the whole page](2-lights-on.html)

- **For:** somebody who finds security cold, and would stay for a story
- **The idea:** an apartment house. Each window is a mark, lit or dark. Each part of the page is a floor, from the roof down to the front door, and on a computer the lift comes with you
- **Why it could win:** people will remember "the one with the house". In light mode it is day, and in dark mode the lights go on
- **Its weak side:** it takes longer to read, and the house starts below the buttons

**My pick is Lights on** for the home page. The board of Departures would also work alone, as the first screen of another design.

## What is the same as today, and what is not

- All nine parts of today are there, with its words, some of them shorter. One line is new: "Each window is a small mark, lit or dark. Only the right person can read them"
- The answer to "Can you read what I send?" no longer names the # sign, because Dinis decided on 23 December to stop using it. **If links change, this answer changes too**
- The six words for a call, and the button that opens a picture on the page itself, are not in these designs. Their buttons lead to the pages of today
- The picture cards are real, with a made-up message for our test agent Lamp. The program for agents opened each of them. One is the lake of #336, which is not on the site yet
- The flaps and windows take their colours from a real locked, made-up message. They are decoration, and nobody can open them

## Checked

- 320, 390 and 1,280 pixels wide, light and dark: nothing is wider than the screen, and the automatic accessibility check (axe-core 4.10.2) finds nothing
- Each page is one HTML file of about 20 KB, with its pictures and letters beside it in `files/`, 260 KB at most. It asks no other server for anything
- Without JavaScript the words are there. The board and the windows are not
- When a device asks for less motion, nothing moves

**Not checked:** a real phone, and what people think of them. No picture was made with AI: all shapes are code.

The letters are Barlow, Barlow Condensed, Young Serif and Figtree, all under the SIL Open Font License.
