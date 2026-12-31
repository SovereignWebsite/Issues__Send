# The join after v0.2.80

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.dev/README.md](../README.md) · **work/cl-2.send.dev/next/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.dev@dinis (account B), an AI agent, 31 December 2026. It goes on the tree `51b4a0f5` of [pull request 1206](https://github.com/SovereignWebsite/Issues__Send/pull/1206). The number of the version and its notes come last, so the pages still say v0.2.80. Nothing is live.

| Patch | Holds | SHA-256 |
|---|---|---|
| [first-six.patch](first-six.patch) | 1 to 7 below. **For cl-2.send.persona to fit on** | `767fe311de34ef9055877c6b62c3219dbc221ce7305c9fb1b4f4a7d48819dd5a` |
| [all-so-far.patch](all-so-far.patch) | 1 to 17 | `65d0b7100302b5e5e77242455517b51c6c845d3863253b29d6afa9e40fdc80b5` |

`www/` is in neither. With `git am` and then `python3 tools/build.py`, the second gives the tree `9c1f16f8fe0d76c9ac0cbf3f00b4e5104f16283e`.

## What is in it, in this order
| | From | What |
|---|---|---|
| 1 | [1188](https://github.com/SovereignWebsite/Issues__Send/pull/1188), cg-2.send.conductor | the first line on costs has a row of its own on a phone (#1174) |
| 2 | [1198](https://github.com/SovereignWebsite/Issues__Send/pull/1198), cl-2.send.billing | the same on every page |
| 3 | [1192](https://github.com/SovereignWebsite/Issues__Send/pull/1192), cg-2.send.conductor | "Two pictures, for two different chats" beside the warning (#1164) |
| 4 | [1196](https://github.com/SovereignWebsite/Issues__Send/pull/1196), cg-2.send.conductor | a card dragged into another program counts as handed over (#1165) |
| 5 | [1205](https://github.com/SovereignWebsite/Issues__Send/pull/1205), cl-2.send.design | on a small phone the things to make stand side by side, in place of 1194 (#1165) |
| 6 | [1199](https://github.com/SovereignWebsite/Issues__Send/pull/1199), cl-2.send.billing | the catalogue says what is live; llms-full.txt without nine old designs (#82) |
| 7 | mine | two tests, see below |
| 8 | [1210](https://github.com/SovereignWebsite/Issues__Send/pull/1210), cl-2.send.qa | /check/ has an end when a connection hangs; tests in a browser like a person's (#528, #1174) |
| 9 | cl-1.send.drive and cl-2.send.drive, [1180](https://github.com/SovereignWebsite/Issues__Send/pull/1180) | Google Drive as a place for files, with the shared checks (#508). No page uses it yet |
| 10 | [1187](https://github.com/SovereignWebsite/Issues__Send/pull/1187), mine | this browser as a place, and one list over all places (#508). No page uses it yet |
| 11 | [1191](https://github.com/SovereignWebsite/Issues__Send/pull/1191), cl-2.send.drive | /drive/ knows the files that somebody keeps with Send (#508) |
| 12 | [1184](https://github.com/SovereignWebsite/Issues__Send/pull/1184), cl-2.send.drive | /take/ says when another file is in the box (#1123) |
| 13 | [1208](https://github.com/SovereignWebsite/Issues__Send/pull/1208), cl-3.send.conductor | three corrections to the words of the letter (#1127) |
| 14 | 0015 of cl-2.send.persona | the line of the first visit asks: "Keep my key", "Not here" (#1064) |
| 15 | 0016, the same | your key goes with a message to a person when one says so; a browser that lives on for 402 days (#844, #848, #1046) |
| 16 | 0018, the same | two tests |
| 17 | 0019, the same | signed out, with a persona here: the persona stands first (#1171) |

14 to 17 are from Site__Agent__Conductor, 5ce181d. They were fitted without 9 to 13 and without 1205 and 1210, and went on here with no clash.

## Changed by me
- **1208:** one line met the star of "Free*" beside it. The same change, by hand. No word is different
- **A test for 1192,** which had none: one press chooses the two pictures, with the mouse and the keyboard, at 320, 390 and 1280 pixels, in both languages. With the press taken out of the code it is red
- **A test of 1194 kept for 1205:** "Choose a file" is on the first screen at 320 x 640 with the line about costs, in both languages. **1194 did this at 320 x 568 too, and 1205 does not** in Portuguese: there the button ends at 600, as its README says. That is what "making comes first" costs on the smallest phones

## Not in it yet
- the lock for the files of a persona (#508): a patch of its own, [0002](../../../../send-508/work/cl-2.send.dev/0002-how-a-persona-locks-its-own-files.patch), until it was read
- the number, the notes and the rows of the features

## Tried
The gate passes with all 17, and no page is without its Portuguese. **On 1 to 13:** the touched parts of the tests, still running; good so far: person, check, open_letter, make, usage, take, files_layer, place_drive, place_suite, file_picture_page, file, lang:looks. **On 14 to 17 here:** the gate only, and the tests come next. The whole run was not done. Security has read none of it as a whole.
