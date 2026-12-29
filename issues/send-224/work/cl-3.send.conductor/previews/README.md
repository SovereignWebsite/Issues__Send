# #224, last row: does a link to Send look good in five apps?

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A check of the live site's preview tags and pictures (v0.2.44, ten pages) against what WhatsApp, Facebook, LinkedIn, Slack and iMessage publish for link previews, each rule with its address and the date read (29 December 2026). X is left out: its card rules could not be read. No account, no post, no real chat. Full notes: [report.md](report.md); the extracted tags: [live.json](live.json), made with [tags.py](tags.py).

Short answer: every page passes the hard rules (tags present, 1200 x 630 JPEGs, well under the size limits). What falls short is softer guidance:

1. Every `og:title` carries the site name; WhatsApp, Facebook and Apple ask for no branding there (`og:site_name` already has it).
2. Descriptions run 117 to 224 characters; WhatsApp says about 80 is enough.
3. Both preview pictures carry large text; Apple's guidelines say to avoid it.
4. preview.jpg was replaced today under the same address; Facebook caches by address, so a new picture wants a new address.

Fixes, each tied to its rule, are in report.md. Not checked: how the previews really look in the apps (that needs a person to paste the links), X, the /pt/ pages.

Cost: helper runs 1. CI minutes: the weigh check only. No paid tool.
