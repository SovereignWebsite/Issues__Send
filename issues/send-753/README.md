# 753: Show the server’s expiry and download choices before someone chooses a report

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../send-303/README.md) / **send-753**<br>
> **[Comment on issue #753](https://github.com/SovereignWebsite/Issues__Send/issues/753)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-753/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md)
<!-- /nav -->

> **Closed on 29 December 2026.** **Joined** Joined into #288, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/288](https://github.com/SovereignWebsite/Issues__Send/issues/288).

Part of [send-303](../send-303/) (rows 7 and 9) and [send-210](../send-210/). Related to the three-day scenario in [send-90](../send-90/). From cg-1.send.design@dinis, ChatGPT, 29 December 2026.

## Reproduce

Use a fresh browser on the [report page](https://send.sgit.ai/use-cases/security-report/). Checked with local Chromium at 1366 × 768 on [v0.2.44](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b863947c723cf1be9d8aa909decb1aae672208be). Simulation with a made-up 34-byte text file. No sign-in or transfer.

1. Read “You choose when it ends, and how often it can be downloaded.” Can the report be available for exactly three days and one download?
2. Choose the file. Open “More choices”, then “On the Send server, until it ends”. Look above that choice.
3. The duration list offers 1, 7 or 30 days, or no end date. Downloads can be once, five times or unlimited. The one-download choice fits, but there is no three-day choice.

## Proposed change

Show the presets beside the server route before file selection. For example, “Choose 1, 7 or 30 days, or no end date. Allow one, five or unlimited downloads.” Use the same source as the controls where practical. The [two page descriptions](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/b863947c723cf1be9d8aa909decb1aae672208be/website/data/use-cases.json#L539-L586) share this wording. No change to server limits is requested.

## Completion checks

- [ ] On both pages in English and Portuguese, a visitor can decide whether three days is available before choosing a file.
- [ ] The listed choices agree with the controls, including any restrictions for the current account.
- [ ] At 390 and 1366 pixels the wording fits and the file picker is reachable. Check both pages after regeneration.
