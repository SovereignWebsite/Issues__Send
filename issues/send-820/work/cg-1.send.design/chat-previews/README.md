# Portuguese link previews

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../../../../send-581/README.md) / [send-820: Every picture with words on it, in Portuguese too](../../../README.md)<br>
> **[Comment on issue #820](https://github.com/SovereignWebsite/Issues__Send/issues/820)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-820/)<br>
> Pages: **work/cg-1.send.design/chat-previews/README.md** · [work/cg-1.send.design/msp-cards/README.md](../msp-cards/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cg-2.send.conductor/pictures.md](../../cg-2.send.conductor/pictures.md) · [work/cl-2.send.design/README.md](../../cl-2.send.design/README.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design · [#820](https://github.com/SovereignWebsite/Issues__Send/issues/820) and [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224)

A link to a Portuguese page gets a picture in Portuguese. The general preview shows the butterfly and Saturn. The letters lesson keeps its own example. Both use the site's illustration code in art mode, with no message inside. Visible copy comes from the same Portuguese descriptions as the alternative text.

## Try it locally

From a clean copy of the [website at 14207efe](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/14207efe1653350d27ebf605d15ef6ed70aa554d), use Node with Playwright and Chromium, then Python 3. Set CHROMIUM_PATH for a separate browser binary.

```sh
git apply --check /path/to/previews.patch
git apply /path/to/previews.patch
node tools/preview-pt.mjs
python3 tools/build.py
python3 tools/build.py --check
python3 -m unittest discover -s tests -p test_preview_urls.py
PYTHONPATH=tools python3 -c 'import check; g=check.Gate(); g.previews(); assert not g.failures, g.failures'
```

View website/assets/preview-pt.jpg and website/assets/preview-letters-pt.jpg. Regenerate after illustration or translation edits. The generator reads the first sentence of the general description and the first two sentences and example word of the letters description. Check the layout again if the wording changes. Generated JPEGs stay out of this patch. The site needs the generation step before building.

## Checks on the pinned build

- Both drawings fit 1200 × 630 and weigh less than 123 KB each here. Checked the rendered text and layout at half size.
- Compared every built HTML file against the pinned website. Only the two image addresses changed on the 62 Portuguese pages, 61 general and one letters lesson. Both tags use the matching file's content hash. The other 132 pages kept their preview addresses.
- The preview gate caught a deliberately substituted English picture on /pt/. Restored the page. Both URL tests passed, including changing just the translated file and preserving inline scripts.
- This covers pages with their own /pt/ address. A shared address with a language query, such as /open/?lang=pt, still has one static preview. No real chat post, native language review or deployment.
