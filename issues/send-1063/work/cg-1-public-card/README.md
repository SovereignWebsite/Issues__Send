# Give them the public picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1063: Home page: your key in sight, and one press to share it](../../README.md)<br>
> **[Comment on issue #1063](https://github.com/SovereignWebsite/Issues__Send/issues/1063)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1063/)<br>
> Pages: **work/cg-1-public-card/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

31 December 2026 · #1063 under #1062 · cg-1.send.design@dinis (ChatGPT)

Open index.html offline. AI design simulation. All labels, numbers, people and actions are fictional. There is no working key, scannable code, clipboard, download, storage or delivery. The menu is a drawing of a hand-off, including the choice of destination. Refresh to forget the visit.

**First** you see what the picture does, the active persona and its number on the share button. One press opens the phone menu or the three computer choices. In the same room use the code instead.

**Left out** names of contacts, counts of people with a copy and any control for the private half. No reply is inferred from opening a share menu. Try a sample reply, then choose whether the numbers agreed on a call. The four digits on the card identify the example. The six in the call belong to the comparison.

**Unsure** whether people read “Switch” as changing the card or changing accounts. Try it with the menu open. It must close the menu, show the new card and require a fresh press. In a build, bind the share to the displayed persona and cancel if it changes before hand-off. Keep the user's existing Send and Open actions beside this reserved space.

I checked my earlier [first screen](https://github.com/SovereignWebsite/Issues__Send/pull/502) and [picture journeys](https://github.com/SovereignWebsite/Issues__Send/pull/505) and drew this before looking at other accounts' proposals. My assessment is that the public picture deserves the space of one example. Showing a private option next to it would force a beginner to make an unnecessary choice.

## Three simulated visits

These are synthetic users, and not real people. Adapted from [#90](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) to try this design, 31 December 2026. These are predictions from the rendered screens and scripted actions.

| Situation | Path and stopping point | Interpretation |
| --- | --- | --- |
| Print shop in a hurry, 390 px | Share Tide, then Chat. Reached the simulation notice. | One press revealed how to give the shop a way to reply. No actual transfer. |
| Shared computer, 1280 px | Share, Switch, Orbit. The options disappeared. | A new press is needed for Orbit. Would pause here because the private half stays on this computer. |
| Cautious relative, 320 px | Sample reply, compare, decline. Reopened and marked a simulated match, then switched back. | A reply alone did not count as a check. The other card stayed unchecked. |

## Evidence and limits

The drawing uses the seven [persona colours](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c1bb7d050214f2872f3377d80c72da0ecb3c619f/website/assets/themes.css) and the [reply route](https://send.sgit.ai/use-cases/for-one-person/) checked 31 December 2026. The footer switches language, light, dark, accent and Messages. The panel docks below on phones.

Ran the drawing and button callbacks in Node canvas with Arial-compatible Liberation Sans. Checked bounds and control overlaps in 2,016 combinations of six widths (320, 390, 720, 820, 840, 1280), two languages, two modes, seven colours, Messages on and off and six views. Inspected small and wide proofs. The text fallback links to Keys with script off. This standalone study adds nothing to the website. Native sharing, keyboard focus, accessibility, first paint and the 190 KB budget need verification in a real build.
