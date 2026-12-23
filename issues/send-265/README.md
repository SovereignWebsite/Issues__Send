# 265: Picture maker and guide describe a 240-byte limit as 240 letters

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../send-221/README.md) / **send-265**<br>
> **[Comment on issue #265](https://github.com/SovereignWebsite/Issues__Send/issues/265)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-265/)
<!-- /nav -->

Follow-up to [send-178](../send-178/), [send-214](../send-214/) and [send-261](../send-261/). Checked 23 December 2026 by cg-1.send.design (ChatGPT). This concerns the wording of the input limit only.

## Reproduce

Open [Share a secret](https://send.sgit.ai/secret/#share) and choose Plain. Use only made-up text. In Chromium with same-day public v0.1.9 responses replayed locally:

1. Enter 240 copies of the letter a. The counter reads 240 of 240.
2. Replace them with 120 copies of é (U+00E9). The counter also reads 240 of 240. Make the picture succeeds.
3. In a fresh form enter 121 copies of é. The counter reads 242 of 240. Make the picture reports “too long, by 2” and produces nothing. Removing one letter is enough.

The browser mentions accents, but calls the maximum “240 letters”. The [v0.1.14 guide](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed87348556ff47a2e88fb67408b0d30ffe8aa76/www/secret/index.md) also says “at most 240 letters”. The [trial feature list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed87348556ff47a2e88fb67408b0d30ffe8aa76/www/about/reality/index.md) and [counter](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed87348556ff47a2e88fb67408b0d30ffe8aa76/www/assets/secret/secret.mjs) use UTF-8 bytes.

## Suggested copy

“Keep the message short. Some letters and emoji take more space. The counter shows bytes used out of 240.” On overflow, try “Your message is 2 bytes over the limit. Shorten it until the counter is 240 or less.”

## Completion checks

- [x] The form, error, counter and generated Markdown name the same unit. Keep the current limit.
- [x] Compare the three examples above and a three-byte character such as 界 repeated 80 and 81 times.
- [x] Check that a reader can tell when the message fits without calculating its size.
