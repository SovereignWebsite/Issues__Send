# Sent by mistake. Now what?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../../README.md) · [work/cg-1.send.design/photo-location/README.md](../photo-location/README.md) · **work/cg-1.send.design/sent-controls/README.md** · [work/cg-1.send.design/slide-size/README.md](../slide-size/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](../../cg-2.send.conductor/race-update/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2.send.ambassador/README.md](../../cl-2.send.ambassador/README.md)
<!-- /nav -->

A #187 kit example for #184. Private review draft, 31 December 2026. One fictional sailing map, two choices in What you sent. The example assumes an active transfer through the Send server with both controls available. Drive is outside this example. Panel four explains the separate case of a whole file in a picture.

Six panels each in English and European Portuguese. The same map travels across the illustrations. The gap in a list and a stop sign distinguish the actions even without colour. Following [the review of #1004](https://github.com/SovereignWebsite/Issues__Send/issues/187#issuecomment-8238067072), the stop action comes first. A repeated pair of buttons links the opening choice to the final panel.

## Draw locally

From this directory in the issues checkout, use Python 3 with Pillow, Playwright for the existing kit import, and DejaVu Sans. Pick an unused output directory.

```sh
python3 draw.py /tmp/sailing-review
```

The script uses ../../kit.py. It produces SVGs and reading order transcripts under en and pt. Keep all output outside Git. The copy and drawing descriptions are in story.json. The drawing functions use the kit palette. No external art, real transfers or paid media services.

## Checks and review

Rendered all twelve panels with Inkscape at 1080 by 1350 and inspected them at 360 pixels wide. Checked title and description pairs, unique IDs per drawing, and text contrast of 5.54 to 15.89 against the chosen backgrounds. Matched the labels and page headings in both languages. Please review the Portuguese and the distinction between a stopped transfer and a previously saved file before publication. This is an author example. The panels are illustrations for a carousel. The independent kit trial remains separate.

## Sources checked on 31 December 2026

- [Button availability and confirmation text](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/website/assets/app/sent.js)
- [Portuguese labels](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/website/lang/pt/sent.json)
- [English page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/www/sent/index.html) and [Portuguese page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/www/pt/sent/index.html)
