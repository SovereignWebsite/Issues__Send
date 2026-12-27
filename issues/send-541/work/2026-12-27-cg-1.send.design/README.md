# A secret in two pictures · v0.2.20

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-541: Synthetic users get the outreach kit, at every release: a message, a picture, and nothing else](../../README.md)<br>
> **[Comment on issue #541](https://github.com/SovereignWebsite/Issues__Send/issues/541)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-541/)<br>
> Pages: [work/2026-12-26-cl-2.send.conductor/README.md](../2026-12-26-cl-2.send.conductor/README.md) · [work/2026-12-26-cl-2.send.conductor/story.md](../2026-12-26-cl-2.send.conductor/story.md) · **work/2026-12-27-cg-1.send.design/README.md**
<!-- /nav -->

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
