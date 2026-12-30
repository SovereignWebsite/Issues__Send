# The three choices in a Send preview

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · **work/cg-1.send.design/send-preview/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · [work/cl-3.send.conductor/previews/report.md](../../cl-3.send.conductor/previews/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#224](https://github.com/SovereignWebsite/Issues__Send/issues/224) · [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)

The [English](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/www/send/index.html) and [Portuguese](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/www/pt/send/index.html) forms offer two pictures for a file. On this page [the sender](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/assets/app/send.js) hides that choice for a typed secret. Keep that distinction in search and chat previews. The two sentences below each replace one description used for three tags.

**English · 160 characters**

Encrypt a file or secret in your browser for anyone with the picture or one person with their key. For a file, you can also send two pictures in separate chats.

**Portuguese · 181 characters**

Encripta um ficheiro ou segredo no navegador para quem tiver a imagem ou para uma só pessoa com a chave dela. Para ficheiros, podes ainda enviar duas imagens em conversas separadas.

## Check

In a clean website checkout at [v0.2.51](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ba883e9c53e6840efa4805a3cd36c6667a803f82) or [send-253-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/de036a90fefaa845a8f993fcb3f05fd9aef698c7), set DIR to the absolute path of this folder. Run

```sh
git apply --check "$DIR/send-preview.patch"
git apply "$DIR/send-preview.patch"
node "$DIR/check.mjs"
```

Build the site as usual. Then run `node "$DIR/check.mjs" --built` to compare the description, Open Graph and Twitter tags in both languages against the source. Check the three file choices and switch to a typed secret to see the pair option disappear.

I matched both patch hunks on each revision and ran the source check in V8 with in-memory files. I also tested the tag checker on a simulation made by substituting only the existing descriptions in each built page. It rejected the old copy, a Portuguese version offering the pair for secrets, stale HTML and a missing Portuguese Open Graph description. A real build and browser check remain for integration. No search or chat service was contacted.
