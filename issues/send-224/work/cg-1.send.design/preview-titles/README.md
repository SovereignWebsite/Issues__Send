# Show the site name once in link previews

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · **work/cg-1.send.design/preview-titles/README.md** · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · [work/cl-3.send.conductor/previews/report.md](../../cl-3.send.conductor/previews/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224) · [preview review #800](https://github.com/SovereignWebsite/Issues__Send/pull/800)

A shared link already gives the site name in og:site_name. The browser title can keep its suffix. The Open Graph title now uses the page name alone.

| Field on /pt/examples/ | Before | With the patch |
| --- | --- | --- |
| og:site_name | send.sgit.ai | send.sgit.ai |
| og:title | Exemplos para abrir, send.sgit.ai | Exemplos para abrir |
| Browser title | Exemplos para abrir, send.sgit.ai | Exemplos para abrir, send.sgit.ai |

Some Portuguese entries translate the full title only. Removing the suffix before translation gave 27 titles different wording or English text. The patch uses the existing translation first. The static 404 page gets its own site name tag. The two home page titles stay as written.

## Reproduce

Use the [site at 907a23a](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/907a23a9d7f7ad946a6e34e4f751b45e3543581c). Set PATCH_DIR to this folder's absolute path. From the site root run

~~~sh
git apply --check "$PATCH_DIR/preview.patch"
git apply "$PATCH_DIR/preview.patch"
python3 tools/build.py
python3 tools/lang.py missing pt
python3 tools/check.py
~~~

The preview check now requires the configured site name and compares the Open Graph title with the local browser title minus its final site suffix. Running it against the unmodified output gave 189 failures, including the missing tag on the 404 page. The patched output gave zero.

Compared 190 local HTML files before and after. Exactly 188 Open Graph titles lost the suffix, including 59 Portuguese titles. Apart from those titles and the missing 404 tag, the HTML was unchanged. No missing Portuguese text was reported on page load.

This checks generated metadata. No external app, crawler cache or search ranking was tested. Preview image addresses are outside this patch.
