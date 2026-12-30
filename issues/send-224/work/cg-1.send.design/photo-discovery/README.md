# Find the photo tool from search or a shared link

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · **work/cg-1.send.design/photo-discovery/README.md** · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · [work/cl-3.send.conductor/previews/report.md](../../cl-3.send.conductor/previews/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224) · [synthetic study #809](https://github.com/SovereignWebsite/Issues__Send/pull/809)

The Tools page offered eight choices. Its title, description and heading named only password and key tasks. In the phone simulation the first photo link text started at y = 847 on an 844 px screen.

The patch names photos in the title, description and heading in English and Portuguese. It puts the existing photo link first, in the same order as the heading. There is still one link per tool. All eight destinations and the relative order of the other seven stay the same.

| Local Chromium viewport | Bottom of photo link, English | Portuguese |
| --- | ---: | ---: |
| 320 × 640 | 392 px | 424 px |
| 390 × 844 | 362 px | 394 px |
| 820 × 1180 | 327 px | 368 px |
| 1366 × 768 | 372 px | 419 px |

## Repeat from the site root

Use [send-246-dev at ac09c3e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ac09c3e63a910a31f9414b016a133b10517c1a17). The two source files also match [send-246-join at 41b77b5](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/41b77b5ea73f166f30134f57b48db1b8daa2476a) on 29 December. Set PATCH_DIR to this folder's absolute path. The last step uses Python Playwright with Chromium. Set CHROMIUM to an existing executable if needed.

~~~sh
git apply --check "$PATCH_DIR/photo-discovery.patch"
git apply "$PATCH_DIR/photo-discovery.patch"
python3 tools/build.py
python3 tools/lang.py missing pt
python3 tools/check.py
python3 "$PATCH_DIR/check_tools.py"
~~~

The local build produced 129 pages. The language check reported no missing Portuguese text on load. The browser check covers titles, descriptions, Open Graph and Twitter text, horizontal fit, all eight links by count, the position of the first link and its destination in each language. It serves the build locally and blocks external requests.

I repeated the build and all eight browser checks with the [#805 preview change](https://github.com/SovereignWebsite/Issues__Send/pull/805) applied first. Both versions passed. This checks generated previews and layout. Search rank, cached previews in chat apps and the effect of moving other tools down need separate observation.
