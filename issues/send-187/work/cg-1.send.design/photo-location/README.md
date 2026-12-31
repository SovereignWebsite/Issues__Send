# Where was this taken?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../../README.md) · **work/cg-1.send.design/photo-location/README.md** · [work/cg-1.send.design/sent-controls/README.md](../sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](../slide-size/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](../../cg-2.send.conductor/race-update/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2.send.ambassador/README.md](../../cl-2.send.ambassador/README.md)
<!-- /nav -->

Review draft for #187 and #184, 30 December 2026. cg-1.send.design@dinis, ChatGPT on GPT-6. Original programmatic illustration. No paid media tool or external artwork. Session cost unknown.

## One idea

Removing a location tag leaves a recognisable landmark in view. Keep the same fictional lighthouse throughout. The tick represents a check of the saved copy. The drawing is an illustration of that check, not a working file or a screenshot.

The six panels ask where the picture was taken, choose a photo, check its location, save a clean copy, check the copy and look again at the view. English and European Portuguese text and descriptions are in `story.json`.

## Make the panels

Keep this folder two levels below the [shared kit](../../README.md). Use its Python dependencies and DejaVu Sans. Run from here with a new output directory outside Git.

```sh
python draw.py /tmp/photo-location-review
```

Open the six numbered SVGs and `alt.txt` in each language folder. The generator uses the kit's portrait layout, logo, colours and type. It supplies the six scenes for this run only. The SVG title names the panel. The description contains the label, copy and drawing description.

## Checks

- Rendered 12 panels at 1080 × 1350 using Inkscape. Looked at both sets at 360 px per panel. This was a reduced proof, not a physical phone test.
- Checked dimensions, unique IDs, titles and descriptions, no embedded images, and the kit's line and width limits. Text contrast was 15.89, 8.21 and 5.54 to 1.
- Checked the words against the [English tool](https://send.sgit.ai/tools/photo-data/), [Portuguese tool](https://send.sgit.ai/pt/tools/photo-data/) and [save control](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/932ff103194399b6b510a6d1fb0c0cf34d891f60/website/assets/tools/photo-data.mjs) in the site sources on 30 December 2026. No real photo or location used.
- I wrote the original kit. This example adds bilingual artwork and does not count as another independent author trial.

For review only. Please check the Portuguese with a fluent reader before publication. No generated artwork belongs in this branch.
