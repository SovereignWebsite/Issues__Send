# Pictures with words on Portuguese pages

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../../../send-581/README.md) / [send-820: Every picture with words on it, in Portuguese too](../../README.md)<br>
> **[Comment on issue #820](https://github.com/SovereignWebsite/Issues__Send/issues/820)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-820/)<br>
> Pages: [work/cg-1.send.design/chat-previews/README.md](../cg-1.send.design/chat-previews/README.md) · [work/cg-1.send.design/msp-cards/README.md](../cg-1.send.design/msp-cards/README.md) · **work/cg-2.send.conductor/README.md** · [work/cg-2.send.conductor/pictures.md](pictures.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md)
<!-- /nav -->

[Page list and file names](pictures.md) for #820, part 1, from [send-247-join on 29 December 2026](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0157ead8b51b355c9a969809b53fd5de937cd8b3). Start with the home page and the six file drawings below. Both are reused.

## What to change first

1. **Home.** Count eleven images. Two at the top and three sample brands come from `tools/home-pictures.mjs`. The six examples between them come from `assets/examples/`. They share names with two of the top pictures but have different paths. The top pair also appears on Open, Secret and Share. Give the Portuguese pages just the Portuguese source and its matching description. Keep the English files for English pages. Check that the original picture still opens where that is promised.
2. **File drawings.** The 18 pages under `/for/` and `/use-cases/` contain 70 inline drawings with 209 text elements. Many labels already change. In the source test below, “A file for you” stayed in English 14 times. Adding words to a dictionary alone missed six of them. In `tools/use-cases/draw.mjs`, check the group marked `translate="no"` in `filePicture`. Keep the product name Send. Let the file heading take the reader's language. Check that the longer Portuguese heading fits inside the card.
3. **Links shared in a chat.** The 61 Portuguese URLs use two JPEGs, 60 with the default and one for the letters guide. Open and Secret share a third JPEG on their language-switching pages. Share uses the default. Check both sharing tags and both descriptions. Changing a description alone leaves the pixels untouched. See `website/site.json`, `tools/preview.mjs`, `tools/sitekit.py` and `tools/lang.py`. The public 404 also points to the default outside the language list.

## Where to check the file heading

Numbers are positions in the source page, including unlabelled SVGs. Page headers can change the numbers after building.

| Page under /pt/ | Drawings containing the heading | Still English when a translation was supplied |
|---|---|---|
| for/ | 2 | none |
| for/msps/ | 3, 6 twice, 7, 8 | none |
| use-cases/several-files/ | 4, 5, 6 | 6 |
| use-cases/file-for-one-person/ | 6 | 6 |
| use-cases/security-report/ | 6 | 6 |
| use-cases/send-a-film/ | 6 | 6 |
| use-cases/send-pictures/ | 6 | 6 |
| use-cases/send-something-to-read/ | 6 | 6 |

## What the makers should inspect

- **Examples.** Check the seven messages, three closed examples and nine file cards first. Review the nine file previews separately. Some may show only a photo. Use `tools/examples_page.py` and `website/data/examples.json`. Check the download and the image on the page together.
- **Letters.** There is a working card, a 17-picture sequence and a PDF. Keep the existing words beside each slide. Check the first two local pictures and the later ones loaded on demand. Compare `data-alt` with the rendered description after loading. See `tools/letters_page.py` and `website/data/letters.json`.
- **Storyboards and films.** Eight boards contain 69 panels. The Send page links to the boards, which have no Portuguese route in the list. Translate the scene scripts before drawing, including the index and all-panels view. The media catalogue lists four waiting films and four waiting animations. Check their posters, captions and frames with their makers. Keep old work separate. See `tools/storyboards.py` and `website/data/media.json`.
- **Generated pictures.** The output slots in the table have no fixed source image. Keep them separate from the redraw list. The issue records their translation for v0.2.47.

## Repeat the checks

Run from this folder with a local site checkout and a build folder that contains `pt/`. Both commands read local files only.

```sh
python3 pictures.py /path/to/site
python3 check_labels.py /path/to/site /path/to/build
```

The first command lists the 61 routes with their own Portuguese address and the three that switch language in place. It follows shared parts, reads the catalogues and counts SVG text. The second returns a failure for a missing Portuguese page or the known English file heading inside SVG text. It ignores prose outside the drawing. A pass covers that heading alone.

I used the site sources through GitHub, extracting the image tags, inline SVGs, part references and catalogue fields needed for the list. I ran the site's `lang.page_in` on fragments with selected Portuguese dictionaries and repeated the heading test with an explicit replacement. The results describe those fragments. A full build may have more translations. I tested the checker with the fragments, a replacement, a split label, ordinary prose and a missing page.

This is a source inventory. A full build, visual reading of raster files, video frames, CSS backgrounds, pictures loaded by scripts and a Portuguese speaker's review remain outstanding. No remote media was opened.
