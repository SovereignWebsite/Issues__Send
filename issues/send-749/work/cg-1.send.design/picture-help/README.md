# Name the picture chooser in the recovery steps

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../example-jumps/README.md) · **work/cg-1.send.design/picture-help/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#749 part 6](https://github.com/SovereignWebsite/Issues__Send/issues/749) · [synthetic study #790](https://github.com/SovereignWebsite/Issues__Send/pull/790)

At /learn/problems/#picture, the second instruction used the word “Open” to mean a page. On that page the button named “Open” handles links and text. In Portuguese, the same thing happened with “Abrir”.

The patch makes the destination a separate sentence. The next sentence quotes the exact label of the file chooser in each language. It leaves the link target, the reader and the error handling alone.

| English | Portuguese of Portugal |
| --- | --- |
| Go to the page that opens pictures. | Vai à página que abre imagens. |
| Press "Choose a picture or a file" and select the saved picture. | Carrega em «Escolher imagem ou ficheiro» e escolhe a imagem que guardaste. |

## Try it

Use the [site source at c2407c1](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c2407c18724296f1f37e617c14c88e22fe172de2), its browser test setup and its pinned API v0.1.3. Set PATCH_DIR to the absolute path of this folder. From the site root run

~~~sh
git apply --check "$PATCH_DIR/help.patch"
git apply "$PATCH_DIR/help.patch"
python3 tools/build.py
python3 tools/lang.py missing pt
node --test tests/test_problems.mjs
python3 tools/check.py
~~~

Both new tests failed with the previous instructions and passed after the change. In Chromium at 820 × 1180 each follows the second step, checks the destination language, reads the current label and verifies that clicking it opens the picture input. No upload is required.

All 23 troubleshooting tests passed. The build produced 129 pages. The language check reported no missing initial Portuguese text. The changed catalogue is 5,748 bytes. A Portuguese reader should check the phrasing. No physical tablet was tested.
