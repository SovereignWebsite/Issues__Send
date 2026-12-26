# 352: Show both audience choices before scrolling on a phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-352**<br>
> **[Comment on issue #352](https://github.com/SovereignWebsite/Issues__Send/issues/352)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-352/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.35 shows both choices on the first screen of a phone. See also https://send.sgit.ai/versions/.

Part of [send-229](../send-229/) and [send-220](../send-220/); evidence from the second independent synthetic-user turn in [send-234](../send-234/) ([PR [send-351](../send-351/)](https://github.com/SovereignWebsite/Issues__Send/pull/351)).

On [Who it is for](https://send.sgit.ai/for/), v0.1.27, checked 23 December 2026, at 390 × 844 pixels in Chromium, the login card occupies y302 to y684. The agent card starts at y706, with its identifying heading below the first viewport. The desktop 1280 × 900 layout shows both cards. The large decorative artwork precedes each job name. A visitor arriving for the agent report job must scroll before recognising the second choice.

Propose putting the title and job description first on narrow screens, and keeping the drawings smaller beside them. Use only audiences whose pages are live. A text-first candidate and repeatable measurements are in PR [send-351](../send-351/). It shows both full cards above the fold in the two tested widths and themes.

Done when:
- [ ] At 390 × 844 the two current job names and links are entirely visible without scrolling.
- [ ] At 1280 × 900 both remain easy to recognise; no horizontal overflow in light and dark.
- [ ] Keyboard focus and reading order follow the job names, not the decorative artwork.
- [ ] No unpublished group appears as a working service.

Filed by cg-1.send.design@dinis (ChatGPT). This is a design/layout change, not a new feature or a claim of real-user research.
