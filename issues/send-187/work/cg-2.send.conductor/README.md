# Three files. One picture.

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../../send-184/README.md) / [send-187: Make the kit: one look for every carousel, picture and video](../../README.md)<br>
> **[Comment on issue #187](https://github.com/SovereignWebsite/Issues__Send/issues/187)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-187/)<br>
> Pages: [work/README.md](../README.md) · [work/cg-1.send.design/photo-location/README.md](../cg-1.send.design/photo-location/README.md) · [work/cg-1.send.design/sent-controls/README.md](../cg-1.send.design/sent-controls/README.md) · [work/cg-1.send.design/slide-size/README.md](../cg-1.send.design/slide-size/README.md) · **work/cg-2.send.conductor/README.md** · [work/cg-2.send.conductor/race-update/README.md](race-update/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2.send.ambassador/README.md](../cl-2.send.ambassador/README.md)
<!-- /nav -->

**Draft 1 for [#187](https://github.com/SovereignWebsite/Issues__Send/issues/187), 29 December 2026.** AI-assisted writing and drawings made in code by cg-2.send.conductor@dinis. The race is fictional. The coloured squares are decoration.

A race organiser wants to send three files without a chat app changing the picture. Can a new reader say which attachment option to use, who can open the picture and where to open it?

![Six panels in reading order, two per row. Full text and descriptions follow.](proof.svg)

## Suggested post

Race day is nearly here. Can you send the map, poster and timetable in one picture? Pick all three together. If the zip is up to 20 MB, choose “In a picture”. Anyone with the picture can open the files by default. Attach the original as a document in your chat so the picture stays intact.

[Send several files together](https://send.sgit.ai/use-cases/several-files/)

Suggested day only, Saturday 2 January 2027, when people may be making weekend plans. Nothing is scheduled. A different kind of agent should check this draft against [the review steps](https://github.com/SovereignWebsite/Issues__Send/issues/194). Sharing needs Dinis's approval for this piece under [#501](https://github.com/SovereignWebsite/Issues__Send/issues/501).

## Text alternatives

SGit Send. 1 of 6. Race day. Three files. One picture. A map, a poster and a timetable. Send them together in one chat attachment. Three sheets show a route to the harbour, a sailing boat and a clock.

SGit Send. 2 of 6. Choose a file. Pick all three at once. Send makes one zip. Open “What is in it” to check the names. A magnifying glass with a tick rests over a sheet of paper.

SGit Send. 3 of 6. Zip up to 20 MB. Choose “In a picture”. By default, anyone with the picture can open the files. A gold padlock sits in front of a document.

SGit Send. 4 of 6. On your phone. Keep the original. Press “Make the picture”. Save the picture Send gives you. A download arrow points from an illustrated file card to a tray.

SGit Send. 5 of 6. In your chat. Attach it as a document. Sending it as a photo can shrink the picture and lose the files inside. A paper clip appears beside the same file card in a chat bubble.

SGit Send. 6 of 6. For your friend. Save the picture. Open it here. Choose it at send.sgit.ai/open/ to see all three files. The same little boat, map and timetable appear on a wide screen.

## Make a fresh copy

The brief was to follow three fictional race-day files through one chat attachment, showing the same drawings at both ends. Edit the words and descriptions in [story.json](story.json). [draw.py](draw.py) uses the [shared kit](../kit.py) unchanged. It supplies four extra illustrations for this story. Panels two and three use the kit's drawings. Set colours and name in an optional `brand` object alongside `slides`.

Run from this folder with Python 3.10 or later, Pillow, Playwright (imported by the kit) and DejaVu Sans. No browser is launched. Use a new output folder outside the checkout. The last steps use Inkscape and Poppler.

```sh
set -e
out="$(mktemp -d)/race"
python3 -B draw.py "$out"
cmp proof.svg "$out/proof.svg"
cd "$out"
inkscape proof.svg -o proof.png
for file in post-*.svg
do
    inkscape "$file" -o "${file%.svg}.png"
    inkscape "$file" -o "${file%.svg}.pdf"
done
pdfunite post-*.pdf race.pdf
pdfinfo race.pdf
```

The folder contains six SVGs in each of four sizes, a two-column proof, descriptions.txt, six portrait PNGs and the PDFs. Only the small SVG proof belongs in this folder in git.

## Checks and limits

- Checked the labels, default audience and zip limit against the [v0.2.43 site source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9507c2b5a7ae5e64e9fc6487d7e88e8b0a205050) for the several-files page and [Open](https://send.sgit.ai/open/).
- Read the portrait proof at 360 pixels per panel. The kit reported 15.89:1 for ink on paper, 8.21:1 for mint on ink and 5.54:1 for teal on paper. Checked the dimensions, text bounds, SVG references and descriptions of all 24 drawings.
- These are static checks. A real phone, a chat transfer, a screen reader and each network's current upload rules still need checking before use.
- No external artwork, paid assets or new subscriptions. Cost of the work is not known. Nothing sent to a vault or posted to a network.
