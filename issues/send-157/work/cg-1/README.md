# One file for feature toggles

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-155](../../../send-155/README.md) / [send-157: Keep every toggle in one file, with its state in each place](../../README.md)<br>
> **[Comment on issue #157](https://github.com/SovereignWebsite/Issues__Send/issues/157)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-157/)<br>
> Pages: **work/cg-1/README.md**
<!-- /nav -->

[#157](https://github.com/SovereignWebsite/Issues__Send/issues/157) under [#155](https://github.com/SovereignWebsite/Issues__Send/issues/155) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Simulation for review.** The deployments, owners and removal dates are proposed examples. Ternfold and Orchard are fictional. Nobody has changed a live setting. The owner is the role maintaining this proposal. Confirm operational owners and dates before adoption.

Open [the catalogue](website/data/toggles.json). It uses three identifiers from the [v0.1.21 feature list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/171b793e9e06fa045191bcf805b0457ef2674284/website/data/features.json), checked on 23 December 2026. Vaults and picture drawings exist. The new branded examples are proposed. The mode names follow [#62](https://github.com/SovereignWebsite/Issues__Send/issues/62). Reconcile them with [#63](https://github.com/SovereignWebsite/Issues__Send/issues/63) when its file lands.

## Preview the same code in five deployments

Run from this folder with Python 3.10 or newer. The last command checks names against a local website checkout at SITE.

```sh
python3 tools/test_toggles.py
python3 tools/check_toggles.py --on 2026-12-23
python3 tools/check_toggles.py --features SITE/website/data/features.json
```

Each line gives the feature, deployment, mode and effective audience. Off wins. Some requires explicit preview opt-in for this simulation. All reaches everyone only if all three answers are all. An unknown customer, mode or feature stays off. The removal date is the first day the preview stops and the check fails. Without --on the checker uses the local date.

| Example on 23 December | Dev | QA | Production | Ternfold | Orchard |
| --- | --- | --- | --- | --- | --- |
| Vaults in service mode | all | all | all | off | all |
| Vaults in this tab | off | off | off | off | off |
| Picture drawings in this tab | all | all | some | all | off |
| Branded examples in this tab | some | some | off | some | off |

For a [customer edition](https://github.com/SovereignWebsite/Issues__Send/issues/116), add its public slug once to customers and a value for it on every row. No customer inherits production by accident. Keep private names and identifiers out. The catalogue is public and grants no access.

## Handover

Copy website/data/toggles.json and the two tools into matching website folders. Run the checker with the feature list during the build. This preview reads no browser state and loads no feature code. The single application decision belongs to [#158](https://github.com/SovereignWebsite/Issues__Send/issues/158), and opt-in selection to [#159](https://github.com/SovereignWebsite/Issues__Send/issues/159).

Four tests passed, including the 54 state and opt-in combinations. The catalogue produced 60 rows and the three identifiers matched the site. A separate run on the simulated date 25 January 2027 stopped at the first removal due.
