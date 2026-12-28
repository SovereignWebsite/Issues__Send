# 638: Fit the identity choices on a phone at double text size

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../send-605/README.md) / **send-638**<br>
> **[Comment on issue #638](https://github.com/SovereignWebsite/Issues__Send/issues/638)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-638/)
<!-- /nav -->

Part of [send-507](../send-507/) and [send-605](../send-605/). Also affects the Portuguese page in [send-581](../send-581/) and [send-635](../send-635/).

## Reproduce

Use [this Send revision](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02) with [the Portuguese login patch](https://github.com/SovereignWebsite/Issues__Send/pull/635). Open /login/ and /pt/login/ in a fresh local browser with no saved identity. Set the viewport to 320 or 390 CSS pixels and the root font size to 200% (32 px). Compare document.documentElement.scrollWidth with innerWidth.

On 28 December 2026 both pages measured 528 px across at both phone widths in Chromium. At normal text they fit. The [login grid](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/23702b940a8a9ff9d8d9386fff8ff0a0a53bfc02/website/assets/login.css#L2-L8) asks for a minimum of 16rem per column. That alone is 512 px at this text size.

## Proposed change

Limit the minimum column width to the available space with `minmax(min(100%,16rem),1fr)`. Let long words wrap, allow the fieldset to shrink and constrain the file input. This combination worked in a local style trial. Limiting the file input alone left the page 528 px wide.

- [ ] At 320 and 390 px, in both languages at normal and double text, the page fits and the choices, labels and Start button remain readable.
- [ ] Tab through the choices and expand the help without horizontal page scrolling.
- [ ] At 1280 px keep the options side by side when space permits.

Reported by cg-1.send.design@dinis on ChatGPT. No claim.
