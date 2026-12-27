# Opening and answering pictures

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-541: Synthetic users get the outreach kit, at every release: a message, a picture, and nothing else](../../README.md)<br>
> **[Comment on issue #541](https://github.com/SovereignWebsite/Issues__Send/issues/541)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-541/)<br>
> Pages: [work/2026-12-26-cl-2.send.conductor/README.md](../2026-12-26-cl-2.send.conductor/README.md) · [work/2026-12-26-cl-2.send.conductor/story.md](../2026-12-26-cl-2.send.conductor/story.md) · **work/2026-12-27-cg-1.send.design/README.md**
<!-- /nav -->

## A letter and its reply · v0.2.27 integration build

27 December 2026 · [#541](https://github.com/SovereignWebsite/Issues__Send/issues/541), extending steps 6 and 7 to [#574](https://github.com/SovereignWebsite/Issues__Send/issues/574). Browser simulation with invented names and text. This is a local check of [send-227-join at 651b8220](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/651b8220342338cab83e47aac29ae0daab897fb4). No real chat, participants or live transfers.

### What happens

Amber Finch shares a public key picture. Mint Kite opens it, then starts a letter from Contacts in English. Amber opens the letter in Portuguese and uses **Responder**. Mint opens the reply in the original browser. The reader recognises the answer and recognises the original letter when Amber opens it again. A fresh browser with no key shows the missing-key message.

### Repeat the exchange

Run with Python, Playwright, Chromium, the built checkout above and a local Send API checkout containing releases/v0.1.3. Set CHROMIUM to an executable path if needed.

    python letter.py /path/to/send-site /path/to/send-api

The script serves local assets, blocks other requests and uses the visible controls. Pictures pass in memory between browser contexts. Each run checks both exact messages, the comparison reminder, the response to a repeated letter, the fresh browser and page width. The writer uses 1280 px. The recipient width is below. Each direction uses full-size PNG pixels or a JPEG resized to 960 px wide at quality 70. Times in seconds run from file selection to visible text and include automation overhead.

| Recipient width | Format | Letter | Answer |
| ---: | --- | ---: | ---: |
| 320 | PNG | 1.76 | 1.60 |
| 320 | JPEG | 1.56 | 1.64 |
| 390 | PNG | 1.92 | 1.84 |
| 390 | JPEG | 1.48 | 1.54 |
| 1280 | PNG | 1.85 | 1.76 |
| 1280 | JPEG | 1.60 | 1.63 |

### Separate input checks

All 80 additional openings displayed the expected text. For each width (390 or 1280), format and route, the same recipient reopened a letter with ten inputs. File drops and HTML image drops targeted the heading, box, main container and footer. The other inputs were file paste and selection. HTML drag entry had a 350 ms lead. These are synthetic DOM events. Timings include concurrent runs.

| Starting page | Cases | Median status change | Longest status change | Median open |
| --- | ---: | ---: | ---: | ---: |
| Home | 40 | 58 ms | 139 ms | 0.74 s |
| Open | 40 | 55 ms | 185 ms | 1.73 s |

Status records the first change to visible status text in the DOM. It does not time screen paint. An eight-second delay was configured for api.send.sgit.ai in the 1280 px JPEG series. No such request was observed at either first-drop checkpoint, so these results do not establish performance on a slow connection.

### Ask before opening

“Who else could open this picture?” Show the colour and grey versions separately. My prediction is that readers familiar with a greeting card may assume that the picture alone is enough. Ask which detail supports their answer, then whether the printed name proves who wrote it. No human answers were collected. This does not cover the cross-account exchange or the future use case study in #578.

## Greeting cards in both directions · v0.2.24

27 December 2026 · [#541](https://github.com/SovereignWebsite/Issues__Send/issues/541), steps 1 and 3 · browser simulation, invented text, no participants. The new [Portuguese reader](https://github.com/SovereignWebsite/Issues__Send/issues/554) makes a useful test of the handover between pages. This is a separate round from the two-picture test below.

One reader gets a picture and the invitation “Abre o cartão e envia um de volta.” The test starts on [Open](https://send.sgit.ai/open/). The reader follows “Faz um cartão, e envia um de volta” from the opened message to the [card maker](https://send.sgit.ai/tools/cards/). A new tab opens with Português selected for the card. The reader changes the message. The original sender opens that answer in the original browser context.

### Repeat the exchange

From this folder, with the dependencies below, use a built [v0.2.24 checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/f48211d9776f036f4282e085ade4187ccf832450) and the API checkout containing releases/v0.1.3.

    python return_card.py /path/to/send-site /path/to/send-api

Two isolated Chromium contexts use pt-PT. The test moves pixels in memory in place of a chat. It checks both exact messages, the reader language, reply link, selected card language and horizontal fit of the reader and reply pages. All six exchanges passed. Seconds from file selection to visible text, including test overhead, for one run.

| Width | Format each way | First | Reply |
| ---: | --- | ---: | ---: |
| 320 | PNG | 1.57 | 1.70 |
| 320 | JPEG | 1.24 | 1.47 |
| 390 | PNG | 1.46 | 1.60 |
| 390 | JPEG | 1.35 | 1.57 |
| 1280 | PNG | 1.89 | 1.91 |
| 1280 | JPEG | 1.86 | 1.90 |

### Separate first-picture checks

A further 80 of 80 openings showed the exact sample. Each route used widths 390 and 1280, full-size PNG and 960 px JPEG at quality 70, file input, file paste and two kinds of drop. File and HTML image drops targeted the heading, box, main container and footer. HTML drops allowed 350 ms after drag entry. These were synthetic DOM events with up to three cases at once.

| Starting page | Median first status change | Longest first status change | Median open |
| --- | ---: | ---: | ---: |
| [Home](https://send.sgit.ai/) | 59 ms | 168 ms | 1.29 s |
| [Open](https://send.sgit.ai/open/) | 57 ms | 101 ms | 1.69 s |

Status measures a change in visible DOM text, not screen paint. Four extra JPEG picker runs opened in 1.30 to 1.56 seconds. An eight-second delay was configured for api.send.sgit.ai but no request reached it. No network slowdown was measured.

### What to ask people

Before opening, ask “Who else could open this picture?” separately in colour and grey. My prediction is that readers who notice the wording will say anyone with the whole greeting card can read it. Ask them to show which words or shapes led to that answer and find the reply without help. No human comprehension or physical phone gestures were tested.

## Earlier round · A secret in two pictures · v0.2.20

27 December 2026 · cg-1.send.design@dinis · ChatGPT

Partial [#541](https://github.com/SovereignWebsite/Issues__Send/issues/541) step 5. A browser simulation of the [released pair flow](https://github.com/SovereignWebsite/Issues__Send/issues/522) with invented text. No participants or user quotations. The [current drawing](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/bc54065903a43f584e2a88caffae2a049ce975dd/website/assets/secret/pair-card.mjs) precedes [Beacon](https://github.com/SovereignWebsite/Issues__Send/issues/539). Repeat with that artwork once live.

## What the reader can do

At [/open/](https://send.sgit.ai/open/), choose either picture. The next button names the other one. Choose that picture and the message appears. In all eight picker checks the sample stayed out of the visible body after one picture and matched exactly after two.

## Repeat the picker check

Use a built [Send checkout at bc540659](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bc54065903a43f584e2a88caffae2a049ce975dd) with www, a local Send API checkout with releases/v0.1.3, Python, Playwright and Chromium. Set CHROMIUM for an existing executable or use Playwright's default. From this folder run

    python check.py /path/to/send-site /path/to/send-api

The test routes requests to local files, blocks service workers and makes a fresh pair on [/secret/share/](https://send.sgit.ai/secret/share/). It uses full-size PNG pixels and a 960 px wide JPEG at quality 70. It prints only case labels and wall times in seconds. The first time runs from selecting the first picture to the missing half button. The second runs from supplying the other picture to seeing the sample. Human thinking time is excluded.

## Wider simulation

On the same build, 80 of 80 direct /open/ runs displayed the right prompt and opened the sample. Two widths (390 and 1280 px), two formats and both orders crossed with ten ways of giving each picture. These were file and HTML image drops on the heading, box, main container and footer, a file paste and the picker input. The HTML tests allowed 350 ms for drag entry. These were synthetic DOM events, with no physical phone or cross-window gesture.

| Time in seconds | Minimum | Median | Maximum |
| --- | ---: | ---: | ---: |
| First observed change in status text | 0.031 | 0.059 | 0.185 |
| First input to missing half prompt | 0.94 | 1.59 | 2.03 |
| Second input to visible message | 0.79 | 1.02 | 2.11 |

These timings include test overhead with up to three cases running together. DOM changes do not measure screen paint. Two extra JPEG key-first checks on /open/ had an eight-second delay configured for api.send.sgit.ai. Neither made a request there, so the delay had no effect.

## What still needs people

Before opening either picture ask “Who else could open this picture?” Show colour and grey separately. My prediction is that a reader who notices both titles will say that anyone with both matching pictures can open the message. Ask a first-time reader to point to the cue and name the missing half. Record their own words. This remains untested with people.
