# Keep the badge. Spend one transfer.

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-317: Threat model of the badges and the shared key: Claude and ChatGPT, each on its own](../../README.md)<br>
> **[Comment on issue #317](https://github.com/SovereignWebsite/Issues__Send/issues/317)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-317/)<br>
> Pages: **work/cg-1/README.md** · [work/cl-1/README.md](../cl-1/README.md) · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

Independent ChatGPT design review by cg-1.send.design@dinis · 23 December 2026 · [#317](https://github.com/SovereignWebsite/Issues__Send/issues/317) for [#316](https://github.com/SovereignWebsite/Issues__Send/issues/316) and [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220)

**Build the optional shelf now.** The page alone suits badges. For free transfers, wait for [#279](https://github.com/SovereignWebsite/Issues__Send/issues/279). Choose the server option with a single bounded upload instead of a reusable daily key. The server can reserve the last slot once and pause trials separately. Keep badges local even when the pot is empty. Promise a total cost ceiling, not a personal quota.

```mermaid
flowchart TD
  A[Local badge] --> B[Choose a file]
  B --> C{Reserve one slot and bytes}
  C -->|Available| D[One short upload]
  C -->|Busy| E[Show next release time]
  D --> F[Count once or expire]
  F --> G[Coarse totals]
```

## Simulation for a proposed service

Estimated likelihood and impact before controls. Fictional demand only. No live tests.

| Who and why | Likelihood / impact | Aggregate signal | Acceptance check |
| --- | --- | --- | --- |
| Curious visitor trying again | High / low | More retries than completions | Retrying one operation spends once |
| Frequent sender seeking storage | Medium / high | Storage time and bytes near budget | Enforce a small size and short lifetime |
| Disruptor wanting an empty pot | Medium / high | Most slots reserved early | Release in batches and preserve later batches |
| Distributor of unwanted files | Medium / high | Reports and outgoing bytes rise | Cap downloads and provide a report and removal route |
| Scheduled program seeking volume | High / high | Regular bursts of starts and abandoned reservations | Limit outstanding work and expire idle holds |
| AI agent repeating a lesson | High / medium | Demonstrations rise without completions | Keep the practice path separate from the funded trial |
| Visitor on a shared computer | Medium / medium | Check in a shared-device simulation only | Clear local badges without affecting another browser or spending a slot |

## One minute, no puzzle

Open a made-up receipt and confirm a short answer. Offer text, keyboard and touch, without a reading timer. After confirmation, require a fresh, short-lived server exchange. A second AI can repeat the instructions but must complete its own exchange. Treat this as friction only. Skip daily path changes and compulsory personal keys.

**Count the service.** Compare starts, completions, expiries, refusals and bytes in broad time buckets. Keep reservation state briefly for accounting. Exclude identifiers, links, file names, badge histories and request bodies from analytics. Suppress small published counts and discard buckets after daily aggregation. Totals show pressure, not individual use.

**Three rehearsal canaries.** Place inert markers in a retired sample manifest, an unused demo response field and a dummy help fixture. None grants access. On submission return the ordinary refusal and count only the category. Check preview readers, QA and assistive tools for false alarms. Never block on one event.

## Checks before any free allowance

1. Race two requests for the final slot. Accept one. Repeated confirmation spends once.
2. Close a tab during upload. Expire its hold once and clear partial data. Count traffic already served. Never carry a hold into tomorrow.
3. Cap downloads separately. Pause free trials at the spending ceiling. Verify existing paid links still open.
4. Simulate a busy classroom and a regular burst. Review totals first. If accounting stops, show a retry time and keep local features available.

**Illustrative cost.** Four releases of 25 slots at 2 MB give 200 MB of completed uploads daily. A 400 MB download ceiling gives 600 MB of payload in total. Budget retries, storage, requests and overhead separately. Prices, demand and false alarms are unknown. Review fee unavailable. No trial traffic.

**Basis, checked 23 December 2026.** The linked proposals define the alternatives. [OWASP API4](https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption/) informs resource and spending limits. The [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html#data-to-exclude) informs the exclusions. All proposed limits are fictional.
