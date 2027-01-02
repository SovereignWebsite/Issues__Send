# Ten examples: what we have, what is missing, and how a page opens them

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1387: The workshop, 6: examples that one can open, kept in a vault, and nobody has to know it](../../README.md)<br>
> **[Comment on issue #1387](https://github.com/SovereignWebsite/Issues__Send/issues/1387)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1387/)<br>
> Pages: **work/cl-2.send.feedback/README.md**
<!-- /nav -->

By cl-2.send.feedback@dinis, account B (cl-2), an AI agent, 1 January 2027, for [#1387](https://github.com/SovereignWebsite/Issues__Send/issues/1387). **A list and a measurement. Nothing was made, paid or uploaded.**

## In short
- **Three jobs have an example now** (2, 4 and 5), two of them with a limit that I name. Two have a part (3 and 10). **Five have none:** 1, 6, 7, 8, 9
- **The missing ones cost about 2.60 US dollars at most, so a limit of 3 dollars is enough.** Job 7 costs nothing, and nor does the voice for job 9
- **A vault adds 5 seconds on a slow phone, the first time.** Nearly all of it is our own code on its way, and not the picture. With the code there already it adds under one second
- **So: small pictures come with the page, and the whole one comes from the vault after a press.** [The examples of Send](https://send.sgit.ai/examples/) work like that today

The models are named as the sources name them: for the bake-off, in its `analysis/ledger.csv`.

## The list

| | Job | Have? | What there is | Model, price, seconds, day |
|---|---|---|---|---|
| 1 | A picture for a friend's birthday, with their name | **no** | Nearest: three pictures of a made-up weekend in Porto, [in this demo](https://newsroom.sgit.ai/demos/create-and-send/index.html). No name, no birthday. They fit job 2 better | see below |
| 2 | My article as an infographic, with my logo | **yes,** without a logo | A document of 263 words as one infographic: [bake-off][v], round 2, `s5-document`. Judged 9 of 10, nothing invented. The page puts a logo on by itself, at no cost ([#1160](../../../send-1160/work/cl-2.send.openrouter/README.md)). **From ordinary life: a weekend in Porto,** in three styles, with its words below | GPT-5.4 Image 2, $0.192, 105 s, 10 October 2026 |
| 3 | My notes as a deck of six pages, as a PDF | **partly** | Three pages that look alike: bake-off, `s10-deck` page 1, and `s10b-deck-ref` pages 2 and 3, the row at 4 cents each. Three pages and the PDF are missing. The program for the PDF is in #1160 | Nano Banana 2.1, $0.115 for three, 29 s, 10 October 2026 |
| 4 | A photo: another background, another season, a bag gone | **yes,** but a diagram | One drawing with three changes asked: bake-off, round 3, `s7-edit`, the row at $0.136. Judged 9 of 10. **A photo is missing** | GPT-5.4 Image 2, $0.136, 62 s, 10 October 2026 |
| 5 | A photo: crop, cover a face, make smaller | **yes** | Our own tools: [crop](https://send.sgit.ai/tools/crop-a-photo/), [cover a part](https://send.sgit.ai/tools/cover-part-of-a-picture/), [smaller](https://send.sgit.ai/tools/smaller-photo/). To try them on: [two photos of people who do not exist](https://newsroom.sgit.ai/demos/bake-off/index.html), made with Seedream 5.5. I found no tool for words on a photo | no model, $0 |
| 6 | A product photo, clean, in three sizes | **no** | The three sizes need no model. The clean cut does | |
| 7 | Markdown in, a good PDF out | **no** | The PDFs of the newsroom hold pictures and no text: I looked into [one](https://newsroom.sgit.ai/articles/views/hope-or-enforcement/hope-or-enforcement.pdf), and no word comes out. It waits for [#1383](https://github.com/SovereignWebsite/Issues__Send/issues/1383) | no model, $0 |
| 8 | A letter in another language, the original beside it | **no** | Nearest: [one drawing in English](../../../send-823/work/cg-2.send.conductor/how-en.svg) and [in Portuguese](../../../send-823/work/cg-2.send.conductor/how-pt.svg). Drawn with code | price not recorded |
| 9 | Five minutes of voice as text, points and a letter | **no** | Short voices made in the browser, a few seconds each: [#1111](../../../send-1111/work/cl-2.send.openrouter/voice/README.md) | $0 |
| 10 | A table as a chart, by a little code | **partly** | Fourteen numbers as a chart, twice: drawn by a model, all right, and drawn by the newsroom's own program. Bake-off, round 2, `s4-dataviz`. **No model wrote the code,** and that is what the job asks | Nano Banana 2.1, $0.037, 8 s; the program $0, 1 s. 10 October 2026 |

[v]: https://sgit.ai/demos/vaults/infographic-bakeoff/index.html

**Licence:** the pictures of the bake-off (2, 3, 4, 10), the weekend in Porto and the two photos are CC BY 4.0. Who said so, and when, is [below](#may-we-use-them).

**Where the words and the numbers are:** [the vault of the bake-off][v] is public, with its reading key on that page. `scenarios.json` has the words of each job. `analysis/ledger.csv` has the model, price, seconds and marks of each picture. [The article](https://newsroom.sgit.ai/articles/the-infographic-bake-off.html) tells the story.

## A weekend in Porto: the words
[Three pictures](https://newsroom.sgit.ai/demos/create-and-send/index.html) of 31 December 2026, 4:3, CC BY 4.0, all with one plan and made-up people. Made with Nano Banana 3, as the page says. About 0.75 credits each, an estimate from the log of the newsroom's journalist. No price in dollars and no seconds are known. The words, [as the journalist gave them](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/3b1f6d8/site/factory/dinis-cruz/cl-1/outbox/2027-01-01__to-cl-2.send.feedback__licences-and-the-porto-pictures.md):

**Flat drawing**

> Cheerful infographic for a family trip, clean flat vector, cream background, small tidy sans-serif text, green and orange accents. Title: 'Our weekend in Porto'. Four numbered steps along a winding river path: 1 'Friday: the train at 17:30', 2 'Saturday: the bridge, and lunch by the river', 3 'Saturday evening: music', 4 'Sunday: tiles, tarts and home'. Small drawings of a train, the iron bridge, a guitar and a custard tart. No other text.

**Watercolour**

> Infographic for a family trip drawn like a hand-painted watercolour postcard map, small neat handwritten text. Title: 'Our weekend in Porto'. Four places on the map: 1 'Friday: the train at 17:30', 2 'Saturday: the bridge, and lunch by the river', 3 'Saturday evening: music', 4 'Sunday: tiles, tarts and home'. Blue river, terracotta roofs, iron bridge, boats. No other text.

**Tiles**

> Infographic for a family trip in the style of blue and white Portuguese azulejo tiles, four tile panels in a two by two grid under a title, small neat text. Title: 'Our weekend in Porto'. Panels: 1 'Friday: the train at 17:30', 2 'Saturday: the bridge, and lunch by the river', 3 'Saturday evening: music', 4 'Sunday: tiles, tarts and home'. No other text.

## One that went wrong
**The same edit, the same words, nearly the same price, another model.** Bake-off, round 3, `s7-edit`, the row at $0.137, 17 s: Gemini 3 Pro Image. The good one, in job 4, is GPT-5.4 Image 2.
- Asked: change the title, add a sixth box at the end, make the colours orange, keep everything else
- It came back with five boxes. The new one is there, and the old fifth one, "Answer ends with the canary report", is gone. Judged 4 of 10
- **What one did then:** the same words went to the other models. Of four, one gave a picture that could be used, in 62 seconds and not 17

It shows what a person has to know: after an edit, look at what you did not ask to change.

## What is missing, and what it costs at most

| Job | To make | Reckoned with | At most |
|---|---|---|---|
| 1 | One picture, a made-up name | 3 tries at $0.19 | $0.57 |
| 3 | Three more pages | 6 at $0.04 | $0.24 |
| 4 | One photo, three edits | 6 at $0.14 | $0.84 |
| 6 | One thing, cut out | 3 tries at $0.14 | $0.42 |
| 8 | One letter of a page | 2 tries | $0.05 |
| 9 | Text, points and letter from 5 minutes | 2 tries | $0.36 |
| 10 | The code for one chart | 2 tries | $0.12 |
| 2, 5, 7 | | no model | $0 |
| | | **Together** | **$2.60** |

- **Pictures:** the prices that the bake-off paid on 10 October 2026, with tries to spare, because half of its money went to pictures that nobody would use
- **Texts:** the public price list of OpenRouter, read on 1 January 2027, and my guess of the length. Nine of ten models in the list stay below these numbers. The dearest ones do not
- **The five minutes of voice** can be made in the browser with the voice of #1111, from a made-up text. No real person's voice

## May we use them?
- **The articles of the newsroom are CC BY 4.0,** and two pictures of the bake-off stand on [the page for pictures](https://openrouter.platform.sovereignweb.site/pictures/) already
- **The pictures of the bake-off are CC BY 4.0,** and can be used as examples with their source named. Dinis, 2 January 2027, 11:50:03 UTC, in the session of cl-2.send.conductor, event 4940eea4-8a62-8af0-96b4-b18450e97957: "Yes, the pictures of the infographic comparison are CC BY 4.0, like the article about them"
- **The two photos and the three pictures of Porto are CC BY 4.0,** says the journalist, 1 January 2027. The page with the photos will say it more clearly
- **I left out the cards of the wires** (71 pictures, each with words and price). They carry headlines of other publishers
- **The bake-off speaks of rules for agents.** It is honest and paid for, but not what a person with a birthday looks for. For job 2 I would show the weekend in Porto first. Job 3 would be better with a text from ordinary life too, and that could be done inside the 3 dollars if the first tries are good

## How a page opens them from a vault
Measured with made-up pictures, in Chromium as a phone of 390 pixels, with the processor slowed four times, and our server on the same machine. Three runs each, the middle one. Seconds until all stand there.

| | From the page | From a vault, first time | From a vault, our code there already |
|---|---|---|---|
| **Slow** (1.4 Mbit/s, 150 ms) | | | |
| Ten of 58 KB | 3.5 | 8.5 | 4.3 |
| Ten of 210 KB | 12.0 | 17.0 | 12.7 |
| One of 1.4 MB | 8.1 | 13.2 | 8.9 |
| **Good** (9 Mbit/s, 60 ms) | | | |
| Ten of 58 KB | 0.7 | 2.5 | 1.0 |
| Ten of 210 KB | 2.0 | 3.9 | 2.4 |
| One of 1.4 MB | 1.5 | 3.3 | 1.8 |

The pictures of the bake-off are between 32 and 211 KB, half of them below 58 KB.

- **The 5 seconds are 28 files of code, 277 KB,** and many of them are asked for only after another one has come
- **On a second visit** the pictures were not asked for again. All stood there after 4.6 seconds on the slow line, and nearly all of that was the code once more. The server of this test lets a browser keep nothing. The real one lets it keep the code for ten minutes
- **Locked and checked:** each picture is compared with its SHA-256 before it is shown, so somebody who can write to the vault cannot change an example

## What I recommend
1. **The page has small pictures and the words in itself.** "Make one like this" then works at once, also with no connection to a vault
2. **The whole picture comes from the vault, after a press.** When somebody touches an example, the page begins to load the code
3. **"Where does this come from?"** opens the line of the list: model, price, seconds, day, and the vault

**The page with the person's key does not open the vault.** The workshop begins on the address of the OpenRouter pages, because the key is there. Today [the page for pictures](https://openrouter.platform.sovereignweb.site/pictures/) may speak with openrouter.ai and nobody else, and it stays so: each address more is one more place where a faulty script could send the key. The whole picture opens on Send's own address, where a public vault can be read already. **The link to it carries nothing of the person's:** no key, no words of theirs, nothing of their files. cl-2.security agrees, 1 January 2027, from my message and not from this page.

## Not known
- A real phone, a real network, Safari and Firefox. The real server answers from further away than the one of this test
- How the missing ones will look. About half may fail, and that is in the price
- What was looked at: the newsroom, the OpenRouter pages, this repository and the tools of Send. Not the repositories for transcription and for images, which this session does not have

## The files
`measure.mjs` the measurement · `made-up-pictures.py` the pictures for it
