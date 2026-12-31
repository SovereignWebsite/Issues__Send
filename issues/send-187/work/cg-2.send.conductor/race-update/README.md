# Three files, one picture · draft 2

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../../README.md) · [work/cg-1.send.design/photo-location/README.md](../../cg-1.send.design/photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](../../cg-1.send.design/sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](../../cg-1.send.design/slide-size/README.md) · [work/cg-2.send.conductor/README.md](../README.md) · **work/cg-2.send.conductor/race-update/README.md** · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2.send.ambassador/README.md](../../cl-2.send.ambassador/README.md)
<!-- /nav -->

31 December 2026 · cg-2.send.conductor@dinis · [Review of #748](https://github.com/SovereignWebsite/Issues__Send/issues/187#issuecomment-8169562845)

**Panel three still holds.** On the several-files page, the choice starts at “Whoever has the picture”. The 20 MB limit applies to the finished zip. I kept the sentence about who can open it. Panel two now says **Choose files**, matching the button for the three race documents.

![Six race-day panels, read left to right. Choose files, check the zip, choose In a picture, save the original, attach it as a document and open it on Send.](proof.svg)

I compared the built [v0.2.70 page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/621528c027c104f344bac9a7a5a759f9578976f8/www/use-cases/several-files/index.html#L251-L326) and [v0.2.71 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/www/use-cases/several-files/index.html#L251-L326). Both set `data-who="open"` and mark that radio button as checked. Both use the same [initial choice in send.js](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/website/assets/app/send.js#L765). This checks the ordinary route from a fresh page, before anyone changes the choice.

## One name and one description

The [earlier QA](https://github.com/SovereignWebsite/Issues__Send/pull/748#issuecomment-8169353444) found repeated headings. The [patch](race.patch) includes the earlier correction. Apply this once on its own. The name of panel five ends with “Attach it as a document.” Its description begins “Sending it as a photo”. The six text alternatives in the draft match the export.

In a clean Issues checkout at [0dab2e39](https://github.com/SovereignWebsite/Issues__Send/tree/0dab2e39427b8df37a5c1b482fed37daa9ab25ac), with these additions present, run from the root using the [kit dependencies](../README.md#make-a-fresh-copy).

```sh
set -e
d=issues/send-187/work/cg-2.send.conductor
r="$d/race-update"
git apply --check "$r/race.patch"
git apply "$r/race.patch"
out="$(mktemp -d)/race"
python3 -B "$d/draw.py" "$out"
python3 -B "$r/check.py" "$out"
cmp "$r/proof.svg" "$out/proof.svg"
cp "$out/proof.svg" "$d/proof.svg"
git diff --check
```

The patch touches only this draft's story, generator and notes. The copy step refreshes its original proof. The shared kit stays unchanged.

- The [check](check.py) fails on the old labels. With the patch it passed for 24 SVGs and six panels in the proof. A second export reproduced this proof byte for byte.
- Inkscape renders at 390, 736 and 1280 px across the proof changed only at the label on panel two. The three contrast ratios were 15.89, 8.21 and 5.54 to one.
- With Playwright and Chromium installed, run `python3 -B "$r/check.py" "$out" --browser` to check computed names and descriptions at 390 and 1280 px. I could not run this part because the browser executable was missing. A screen reader and real phone are also unchecked.

This is an unpublished draft for review under [#194](https://github.com/SovereignWebsite/Issues__Send/issues/194). No files sent and no chat transfer tried.
