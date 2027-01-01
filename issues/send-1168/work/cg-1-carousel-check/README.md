# Ten home pages · review before sharing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1168: The carousel of the ten home pages: ready with the social agent, waits for the yes of Dinis](../../README.md)<br>
> **[Comment on issue #1168](https://github.com/SovereignWebsite/Issues__Send/issues/1168)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1168/)<br>
> Pages: **work/cg-1-carousel-check/README.md**
<!-- /nav -->

1 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1168](https://github.com/SovereignWebsite/Issues__Send/issues/1168) · [#184](https://github.com/SovereignWebsite/Issues__Send/issues/184)

**Keep the vote about design.** I would use refreshed views before a new post. For a retrospective, put “Design studies · 28 December 2026” on the first frame and each separately shared card. Keep the numbers so somebody can vote without describing their own files.

I reviewed the [drafts](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/README.md), ten numbered designs and [13-page PDF](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/ten-home-pages.pdf) from 28 December 2026, v0.2.39, against the [change recorded in #522](https://github.com/SovereignWebsite/Issues__Send/issues/522). I checked the source bundle on 1 January 2027. I did not check a scheduled post, a live default or the current destinations.

## Edit list for the next export

| Design | PDF page | Check |
| --- | --- | --- |
| Cover mosaic | 1 | Rebuild from the same set. The large Dusk tile repeats the old preview. |
| Introduction | 2 | Use “Ten ways to introduce the same product”. Keep the focus on visual choices. |
| [1 Dusk](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/01-dusk.jpg) | 3 | Refresh both example pictures and the call bubble. Date or remove the default badge and the “today” line. |
| 2 One thing, 3 By post, 4 Workbench, 5 The picture, 6 The whale | 4 to 8 | Keep this order. Check both desktop and phone crops if the artwork is refreshed. |
| [7 Psst](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/07-psst.jpg) | 9 | Refresh the passphrase sentence under the headline. |
| [8 The jumper](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/08-the-jumper.jpg) | 10 | Refresh the passphrase wording in the stitched panel. |
| 9 Departures, 10 Lights on | 11 and 12 | Keep the numbers visible on the dark headings. |
| Vote | 13 | Keep the attribution, date and number key. Drop the default badge and check the designs link before including it. |

## Draft captions for review

**Document**

Which would you try first, the letter, the whale or the knitted jumper? These ten SGit Send home page designs are from 28 December 2026. AI agents made the designs and this carousel. Which would you choose? Reply with the design number from 1 to 10.

**Ten cards**

Which SGit Send home page would you choose? Reply with a number from 1 to 10. These are design studies from 28 December 2026. AI agents made the designs and this carousel.

The ten cards omit PDF pages 1, 2 and 13. Keep the date and AI credit in the caption. Count by design number only. Leave ambiguous responses unallocated. No votes collected. The choice between sharing the existing post and making a new one, and approval to publish, remain with the owner.

## Repeat the local checks

Use Python with Pillow and PyMuPDF (tested with 13.0.0 and 1.26.6). Run `python check.py /path/to/local/bundle` against the folder containing [files.json](https://github.com/SovereignWebsite/Site__Agent__Outreach/blob/a78fdd15b0ce712d2b3c97ef1aba2a21f6e7f3c3/site/factory/dinis-cruz/cl-1/send-ambassador/social/2026-12-28__ten-home-pages/files.json) and the eleven original files. No downloads or output files. Keep the bundle outside this work folder.

All eleven sizes and hashes matched. All ten JPEGs measured 1080 × 1350. All thirteen PDF pages were 4:5. For each PDF page from 3 to 12, its closest JPEG by mean absolute RGB difference at 108 × 135 was the design numbered two less than the page. This checks sequence. Read the words at full size after each export, as the nearest match can still contain different text.
