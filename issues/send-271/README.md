# 271: Label the activity counts on the numbers page so they do not imply people dropped out

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-271**<br>
> **[Comment on issue #271](https://github.com/SovereignWebsite/Issues__Send/issues/271)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-271/)
<!-- /nav -->

Follow-up to [send-200](../send-200/) and [send-204](../send-204/). Related to counting in [send-206](../send-206/) and daily interpretation in [send-227](../send-227/).

## Reproduce

Open the [numbers page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/kpis/) and read the caption under the arrows from Visits to Paid. Checked on 23 December 2026 at 320, 390 and 1280 pixels. The page was dated 22 December and all seven measures were still marked as uncounted.

“Each step loses people” assumes the same people are counted at every step. The definitions below count page opens, things sent, opens by recipients and returning devices. The totals alone cannot show how many people stopped.

**Fictional example.** A sender opens the page once and sends two files. One recipient opens a file the following week. A difference between these weekly totals gives no count of people who stopped.

## Proposed change

Label each total with its unit and use a caption such as “One visit can lead to several sends. Recipients may open them later. These totals measure separate activities.” Separate payments from the activity counts while [send-88](../send-88/) is pending.

## Completion checks

- [x] The caption and the daily summary distinguish visits, sends, recipient opens and returning devices.
- [x] Try the fictional example on a phone and a desktop. Neither view reports people lost or a conversion rate from unmatched totals.
- [x] Uncounted measures still say so. No change to data collection is needed.
