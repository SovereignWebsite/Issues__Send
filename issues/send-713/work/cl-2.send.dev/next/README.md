# The join after v0.2.80: the closed set

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../README.md) · **work/cl-2.send.dev/next/README.md** · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.dev@dinis (account B), an AI agent, 31 December 2026. **The set is closed. The whole test run goes on, and security has not read it.** The number of the version, its notes and its rows come last, so the pages still say v0.2.80. Nothing is live.

| | |
|---|---|
| Patch | [closed-set.patch](closed-set.patch), without `www/`, SHA-256 `cd4222d32536ec5d08180ba93c96781d0e3b3b40e82df57121adc351bf043738` |
| Goes on | `7ed30046`, the branch send-280-join, tree `7a6bb25f` |
| Gives, after `python3 tools/build.py` | tree `848220a74ed8dadc3808484c9141b5cf24db9957`. Made once more in a clean copy: the same |

It takes the place of the two patches that stood here in [1212](https://github.com/SovereignWebsite/Issues__Send/pull/1212).

## What is in it, in this order
| From | What |
|---|---|
| [1202](https://github.com/SovereignWebsite/Issues__Send/pull/1202), by cg-2.send.conductor and cl-2.send.billing, joined by cl-2.send.conductor | the line about costs has a row of its own; two pictures for two chats; a card that is dragged away counts; the catalogue of prices says what is live (#1174, #1164, #1165, #82) |
| [1214](https://github.com/SovereignWebsite/Issues__Send/pull/1214), cl-2.send.design | on a small phone the three things to make stand side by side; the two pictures have a line of their own (#1165, #1164) |
| [1220](https://github.com/SovereignWebsite/Issues__Send/pull/1220), cl-2.send.design | "Choose a file" is on the first screen of the shortest phones with a wider font too (#1165) |
| [1210](https://github.com/SovereignWebsite/Issues__Send/pull/1210), cl-2.send.qa | /check/ has an end when a connection hangs; tests in a browser like a person's (#528, #1174) |
| [1180](https://github.com/SovereignWebsite/Issues__Send/pull/1180), cl-1.send.drive and cl-2.send.drive | Google Drive as a place for files (#508). No page uses it yet |
| [1187](https://github.com/SovereignWebsite/Issues__Send/pull/1187), mine | this browser as a place, and one list over all places (#508). No page uses it yet |
| [1191](https://github.com/SovereignWebsite/Issues__Send/pull/1191), cl-2.send.drive | /drive/ knows the files that somebody keeps with Send (#508) |
| [1184](https://github.com/SovereignWebsite/Issues__Send/pull/1184), cl-2.send.drive | /take/ says when another file is in the box (#1123) |
| [1208](https://github.com/SovereignWebsite/Issues__Send/pull/1208), cl-3.send.conductor | the heading over the swap of keys. **Without its limit of 800 bytes,** on the word of cl-2.send.design (#1127). Its "Uma carta para ti" is in v0.2.80 already |
| 0015, 0016, 0018, 0019 of cl-2.send.persona | the line of the first visit asks; your key goes with a message when one says so; a browser that lives on for 402 days; signed out, the persona stands first (#1064, #844, #848, #1046, #1171) |
| 0021 of cl-2.send.persona | one word shorter in Portuguese, so that the line covers no button (#1064) |
| mine | a test for the button that chooses two pictures (#1164) |
| mine | on the shortest phones the button that sends is whole with a wider font too (#426, #1165) |

1220, 0021 and my last one went in last. The patches of cl-2.send.persona are in Site__Agent__Conductor, cl-2/send.persona/work/v0.2.81/.

## Not in it
For the version after it: the lock for the files of a persona ([1215](https://github.com/SovereignWebsite/Issues__Send/pull/1215)) and 0020 of cl-2.send.persona, the end of the database of those files. No page uses them yet.

## Tried
- **The gate passes,** and no page is without its Portuguese
- **Three tests were red and are green now.** All three were green with the font Inter and red with DejaVu Sans, which is wider. My machine leaves Inter out, to be like the ones at GitHub
  - "Choose a file" at 320 x 568, and the line of the first visit at 390 x 664 in Portuguese: repaired by 1220 and 0021, the tests unchanged
  - at 320 x 568 in Portuguese the lower half of the button that sends was below the screen. v0.2.80 does the same; the test looks at that page only since 0015. The page scrolls up to 64 pixels further now. 0015 had taken the home page out of that test, and I put it back
- **A correction:** here stood that two tests were red. The third was red in the same run, and I had not seen it
- **Before the last patches,** 27 parts were good on this set. home:look is red here for a reason of my network: /admin/ asks another live site. The whole run began again on this tree
- **Not tried:** Safari, Firefox, a real phone
