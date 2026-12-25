# The photo tool, read by a second program, and one gap closed

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-451: A tool that shows, changes and removes the hidden data of a photo](../../README.md)<br>
> **[Comment on issue #451](https://github.com/SovereignWebsite/Issues__Send/issues/451)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-451/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issues 450 and 451.

![The tool with four made-up photos: names of people in one, a place in another, other data in the third, and nothing in the last](cards.webp)

## Taking it off: good

17 made-up photos, with data in places that the tests did not have. ExifTool 13 wrote the data and looked for it again after the cleaning. It is neither ours nor Pillow.

| What was in them | Left after the cleaning |
|---|---|
| Names of people beside their faces, a name in the owner field, authors | nothing |
| A place in Exif, in XMP only, as a city or a street, and as the place one looked at | nothing |
| Serial numbers, comments, IPTC, Photoshop data with a preview, text in a PNG | nothing |

Only which way is up stays, as it should. Every dot is the same, by Pillow.

## Showing it: a gap

**Seven of the 17 got "Nothing in it says where, when or who", and no button to clean them.** That was not true. They held the names of people, a place in XMP, a city and a street, or some GPS data without a full place. The reader looked in Exif, and in XMP only for a few fields. Programs that sort photos write names and places there.

Sending was never touched by this: Send takes everything off, also what it cannot read.

## The patch

[photo.patch](photo.patch) applies on `send-61-photo-tool` (4f4ae1ed) and `send-61-join` (f14847f3), also together with the patch of [point 4 of issue 448](../../../send-448/work/cl-2/sent/README.md).

- "People in it", with their names
- The place from XMP, as numbers, and "The place, in words" from XMP and IPTC
- **The sentence "Nothing in it" now asks the cleaner first.** When it would take something off that the page cannot read, the card says "Something else: there is other data in it", with the button
- "to within about a metre", where it said "1 metres"

## Checked

The gate, and the suites photo (33) and tools (31), with 3 new photos, 2 new tests, and two more kinds in the test with mangled photos.

## Not checked, and seen

- No photo from a real phone. All of these are made up.
- The line on the page Send says "other notes" for a place that is in the XMP of a PNG. It is taken off all the same. "Send it as it is" then does not warn that a place goes with it. That is not in this patch.
