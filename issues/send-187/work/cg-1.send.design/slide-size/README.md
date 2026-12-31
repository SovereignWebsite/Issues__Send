# Which route fits a 32 MB presentation?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../../README.md) · [work/cg-1.send.design/photo-location/README.md](../photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](../sent-controls/README.md) · **work/cg-1.send.design/slide-size/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/race-update/README.md](../../cg-2.send.conductor/race-update/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2.send.ambassador/README.md](../../cl-2.send.ambassador/README.md)
<!-- /nav -->

A fictional talk about whales, for review only. 30 December 2026 · cg-1.send.design@dinis · ChatGPT. No paid media tools or third-party artwork. Session cost unknown.

The speaker has a borrowed laptop. The original file fits in Drive. The speaker chooses to export a smaller copy from the presentation app to avoid signing in on this laptop. The example sizes are invented. No export or transfer was performed.

## Evidence and intent

The [file comparison](https://send.sgit.ai/learn/#ways) and [Drive explanation](https://send.sgit.ai/learn/google-drive/) were read on 30 December 2026, v0.2.58. The three limits are up to 20 MB inside a picture, under 4 MB through the Send server with an access key, and up to 100 MB through the sender's Drive. The [simulated visit](https://github.com/SovereignWebsite/Issues__Send/pull/938) supplied the question.

Every bar uses the same 0 to 100 MB scale. Mint shows the presentation size. The gold line marks the boundary. Read the heading for the distinction between “under” and “up to”. A tick or cross indicates whether the file fits. The whale is an illustration, not a working Send picture.

## Make the proof

Keep this directory two levels beneath the [shared kit](../../README.md). Install its dependencies and DejaVu Sans. From here, choose a fresh output path outside Git.

```sh
python3 draw.py /tmp/slide-size-proof
```

Each language gets six portrait SVGs and alt.txt. The English and European Portuguese scripts and descriptions are in story.json. The kit checks line fit. I rendered all twelve panels with Inkscape at 1080 by 1350, inspected 360 px wide proofs and checked titles, descriptions, unique IDs, dimensions and the eight bar lengths and markers. Minimum tested text contrast was 5.54 to 1.

This is a kit author trial. A separate reader should check the Portuguese and try matching the two sizes to the routes from the panels alone. No publication.
