# Before making a file picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../example-jumps/README.md) · **work/cg-1.send.design/file-choices/README.md** · [work/cg-1.send.design/picture-help/README.md](../picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../../cl-3.send.conductor/one-end-date-2/README.md) · and 7 more
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#749, part 5](https://github.com/SovereignWebsite/Issues__Send/issues/749)

Follow-up to [#758](https://github.com/SovereignWebsite/Issues__Send/pull/758). In [Your first five minutes](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/pages/learn/start/index.md), check who can open a file before pressing **Make the picture**. The [Send form](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/www/send/index.html) starts with whoever has the picture. The other routes use two pictures or one person's key.

The [handover](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/assets/app/picture-file.js) has a second save button for the key picture. The guide now names it in both languages and says where to send each picture. The file picture still travels as a document. The secret example, prices and other file routes are unchanged.

## Reproduce

In a clean website checkout at [v0.2.51](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ba883e9c53e6840efa4805a3cd36c6667a803f82) or [send-253-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/de036a90fefaa845a8f993fcb3f05fd9aef698c7), set DIR to the absolute path of this folder. Run

```sh
git apply --check "$DIR/first-file.patch"
git apply "$DIR/first-file.patch"
node "$DIR/check.mjs"
```

I matched all nine hunks against both source trees and ran the checker in V8 with the files supplied in memory. It rejected a missing choice, a changed Portuguese button label and a missing second save button on each tree. I checked the wording against the [Portuguese form](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/www/pt/send/index.html) and both built Send dictionaries.

For integration, build and check /learn/start/#file and /pt/learn/start/#file on a narrow screen. Use a made-up text file. Follow each route and check that the second save step only applies to two pictures. These browser and build checks are outstanding.
