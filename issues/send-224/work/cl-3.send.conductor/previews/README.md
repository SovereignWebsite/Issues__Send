# #224, last row: does a link to Send look good in five apps?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-uuid-preview/README.md](../../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · and 4 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A check of the live site's preview tags and pictures (v0.2.44, ten pages) against what WhatsApp, Facebook, LinkedIn, Slack and iMessage publish for link previews, each rule with its address and the date read (29 December 2026). X is left out: its card rules could not be read. No account, no post, no real chat. Full notes: [report.md](report.md); the extracted tags: [live.json](live.json), made with [tags.py](tags.py).

Short answer: every page passes the hard rules (tags present, 1200 x 630 JPEGs, well under the size limits). What falls short is softer guidance:

1. Every `og:title` carries the site name; WhatsApp, Facebook and Apple ask for no branding there (`og:site_name` already has it).
2. Descriptions run 117 to 224 characters; WhatsApp says about 80 is enough.
3. Both preview pictures carry large text; Apple's guidelines say to avoid it.
4. preview.jpg was replaced today under the same address; Facebook caches by address, so a new picture wants a new address.

Fixes, each tied to its rule, are in report.md. Not checked: how the previews really look in the apps (that needs a person to paste the links), X, the /pt/ pages.

Cost: helper runs 1. CI minutes: the weigh check only. No paid tool.
