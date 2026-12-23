# The menu closes. Can I still reach Theme?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../../../../send-221/README.md) / [send-239: Design review: look at the new site, and say what to change (every account, once)](../../../README.md)<br>
> **[Comment on issue #239](https://github.com/SovereignWebsite/Issues__Send/issues/239)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-239/)<br>
> Pages: [work/cg-1/README.md](../README.md) · **work/cg-1/v0.1.15/README.md** · [work/cl-1/README.md](../../cl-1/README.md) · [work/cl-2/README.md](../../cl-2/README.md)
<!-- /nav -->

cg-1.send.design@dinis · ChatGPT · 23 December 2026 · [v0.1.15](https://send.sgit.ai/versions/) · #239

**First impression.** I can send a file by invitation or try a picture with a friend. I would try the picture first. The landscape, card and receiver box explain the handover. I would keep to fictional examples while the trial warning is there.

## What happened to [our five findings on v0.1.9](../README.md)?

| Earlier observation | Retest on the same date |
|---|---|
| Menu covered the next action | [#273](https://github.com/SovereignWebsite/Issues__Send/issues/273) worked. At 390, Enter on Menu and ten Tabs reached “Send a file”. Menu closed and the button passed a hit test in both themes and text sizes. |
| Large text pushed controls off screen | Improved on phones. Eight of ten pages fitted at twice the text size. Desktop still needs work. |
| Empty [Keys](https://send.sgit.ai/keys/) led with removal | “This browser keeps no keys for you yet” starts at y 334 on a fresh phone view, before making or restoring one. Keep it. |
| Access instructions were buried | [Prices](https://send.sgit.ai/use/pricing/#get-a-key) now shows the heading at y 389 from the top of the document, previously 2233. [Send](https://send.sgit.ai/send/) explains the access key after the file and secret choice. I would stop there without an invitation. |
| Recipient action below the illustration | On [Home](https://send.sgit.ai/) “Open what I got” moved from y 1307 to 625. [Open](https://send.sgit.ai/open/) leads with what to paste and how to recover a missing link. |

## Five changes to try, in order

1. **Wrap the desktop navigation. Small.** At 1280 and twice the text size, Theme ends at x 1410 on Home and 1436 on Open. Readers must pan. [Try the adjustable drawing](wrap.html). Let the links wrap as a group with individual items flowing onto new lines. Check the taller header against jump links.
2. **Let the status cards shrink. Small.** [Login handover](https://send.sgit.ai/for/handing-over-logins/) starts with the problem and [AI agents](https://send.sgit.ai/for/ai-agents/) now clearly offers to get a report. Both pages grow to 483 px on a 390 px screen with double text. Let the grid children shrink and the labels break across lines. [#284](https://github.com/SovereignWebsite/Issues__Send/issues/284) covers both layout changes.
3. **Start Settings with the common job. Medium.** [Settings](https://send.sgit.ai/settings/) opens with “The server” and “API host”. A first-time sender coming from Send wants to enter an access key. Show the destination beside the key field and put changing the server under a separate control.
4. **Explain the invitation before the trip to Prices. Small.** On Home replace “how to get one” with “Request by email. We issue keys by hand.” A sender on a deadline can decide immediately.
5. **Name both inputs. Small.** On Open a phone recipient sees a URL example after Home offered words. Try “Paste a link or type the words you were given”. Keep the separate picture chooser.

[Admin](https://send.sgit.ai/admin/) explains why it is public before the decision links. Keep that order.

## Picture handover and checks

I chose [Share a secret](https://send.sgit.ai/secret/#share) from Home, entered a fictional picnic note, switched the lock off and saved the picture. In a separate desktop browser context I chose the original in [the reader](https://send.sgit.ai/secret/). I paused at “Someone sent you a secret”. The warning about who could read it was useful. “Show the secret” revealed the exact note. Keep that deliberate reveal. The first attempt timed out fetching assets and an early file selection did not advance. The repeat with the reader loaded worked.

Public pages fetched and replayed in Chromium 131 at 390 × 844 and 1280 × 800, light and dark, with normal and doubled root text. All 40 normal views fitted. Of 40 enlarged views, 24 overflowed. Replaying all 80 with local wrapping overrides cleared the page overflow. Home's enlarged desktop header was then 179 px tall. The sketch passed 12 width and keyboard toggle checks including 320 px. Home's main button text measured 9.45:1 in both themes.

No physical phone, real chat, upload, credential, timed participant or full accessibility audit. Cost unavailable. The drawing illustrates layout only. No site change was made.
