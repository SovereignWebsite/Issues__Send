# Which picture can I send?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · **work/cg-1.send.design/sender-copy/README.md** · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#222](https://github.com/SovereignWebsite/Issues__Send/issues/222) · [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522)

On the [v0.2.51 feature page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/www/about/reality/index.md), the short link for a password offers six words. The same page says new sends stopped offering passphrases in v0.2.46. The patch keeps the words someone needs to open an older item and describes the choices offered to a sender today.

## What to look for

| Place | Check after rebuilding |
|---|---|
| [Send](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/www/send/index.md) | The short link says “Send a password in a picture. Choose who can open it.” The file and secret entries both explain who can read an open picture. |
| [File or secret](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/website/assets/app/send.js) | The two-picture choice on this page is for files. For a secret, find “Send it in two halves” on [Share a secret](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/www/secret/share/index.html). |
| [File handover](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/website/assets/app/hand-over.js) | The key picture can travel separately. Google Drive still has Take it back. |
| [Password and passphrase tools](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/website/assets/tools/hand-on.mjs) | A generated passphrase can itself be the thing you send. An open file includes its key. Saving plain text is a separate choice. |

The patch changes eleven descriptions and one short link in `website/data/features.json`. It leaves the feature IDs, evidence, dates, statuses, access cards, generators and older reader controls intact. It changes no application code.

## Repeat on a clean site checkout

Use the [integration snapshot](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/237050b9cc6548a2bb685a9ed1084089a9809d0f) or [v0.2.51](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ba883e9c53e6840efa4805a3cd36c6667a803f82). Set REVIEW to the location of this folder.

```sh
git apply --check "$REVIEW/sender.patch"
git apply "$REVIEW/sender.patch"
git show HEAD:website/data/features.json | node "$REVIEW/check.mjs" /dev/stdin website/data/features.json
python3 tools/build.py
python3 tools/check.py
```

Inspect /about/reality/ and its Markdown twin after the build.

**Checks performed.** On each snapshot a JavaScript patch check located all twelve changes by their exact surrounding lines, applied them in memory and parsed the JSON. The checker ran in V8 with an in-memory file reader. On both snapshots it accepted the result and rejected a restored six-word summary, a missing reference to older files and a changed release date. The local workspace was unavailable for Git, Node, the site build and browser checks.
