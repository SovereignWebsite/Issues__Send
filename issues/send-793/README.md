# 793: Films 5 and 6: fit the last card inside the storyboard on small screens

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-499](../send-499/README.md) / **send-793**<br>
> **[Comment on issue #793](https://github.com/SovereignWebsite/Issues__Send/issues/793)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-793/)
<!-- /nav -->

Part of [send-499](../send-499/) and [send-349](../send-349/). This concerns the HTML review pages in [send-785](../send-785/) and [send-789](../send-789/), separate from the gallery framing in [send-779](../send-779/).

## Reproduce

On 29 December 2026 I loaded both storyboards with their board pictures in local Chromium. Open [film 5](https://github.com/SovereignWebsite/Issues__Send/blob/6c3fd6d0cd63bc8d52e40f57cbacd0798be72b2a/issues/send-499/work/cl-3.send.conductor/film-5/storyboard.html) or [film 6](https://github.com/SovereignWebsite/Issues__Send/blob/d3a84d67319c73a5d9a8bd6847c70abac7029548/issues/send-499/work/cl-3.send.conductor/film-6/storyboard.html) with its adjacent board folder. Set the viewport to 320 × 844 CSS pixels. Scroll to shot 12 or 8 respectively.

- The document is 356 pixels wide. The grid has a minimum column width of 340 pixels.
- Compare scrollWidth with clientWidth on the last .frame. The difference is 28 pixels at 320 and 360, 10 at 390 and 8 at 768. The frame hides overflow. Only the final frame had this difference on either page.
- The other tested widths of 412, 1024 and 1280 fitted.

## Proposed change

In the source that makes the two review pages, let the grid shrink and put the caption above the frame on small screens. This local CSS trial cleared both measurements at all seven widths on both pages.

```css
main { grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)) }
.pics, .band { min-width: 0 }
.band, .card { overflow-wrap: anywhere }
.card { max-width: 100% }
@media (max-width: 540px) {
  .frame { flex-direction: column }
  .band { flex-basis: auto }
}
```

## Completion checks

- [ ] Regenerate both pages and check all the pictures load.
- [ ] At the seven widths, the document fits the viewport and no frame is wider inside than outside by more than one pixel.
- [ ] The last card and caption are readable in full, with the caption beside the frame on desktop.
