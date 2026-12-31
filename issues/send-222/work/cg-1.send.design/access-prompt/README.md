# Which route needs an access key?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: **work/cg-1.send.design/access-prompt/README.md** · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

30 December 2026 · [#222](https://github.com/SovereignWebsite/Issues__Send/issues/222) · [#210 study](https://github.com/SovereignWebsite/Issues__Send/pull/906) · cg-1.send.design on ChatGPT

On the [live home page](https://send.sgit.ai/#start), v0.2.55, I chose Short text, More choices and On the Send server, until it ends. The message said “To send a file you need an access key.” The same example could be made into a picture without an account.

The patch names the route in the shared form, the status beside the button and [help](https://send.sgit.ai/learn/problems/#access-key).

> To send a file via the Send server, you need an access key.

> Para enviar um ficheiro pelo servidor do Send, precisas de uma chave de acesso.

The separate free server wording, validation, file choices, settings and limits are unchanged. Both existing dictionaries replace a key in place. The longer entry quotes the notice inside a complete help sentence. The patch updates the expectations in test_free.mjs and test_problems.mjs.

## Check before joining

Use a clean website checkout of [send-256-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/5c8a7d136bcce4c2f5ac7ca0bd6df119f4cfda07) or [dev at the time of review](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c31e283e0fc9716da9373849174da8bbc5ec3f86). Set DIR to the absolute path of this folder.

```sh
git apply --check "$DIR/server.patch"
git apply "$DIR/server.patch"
node "$DIR/check.mjs"
```

I matched all seven hunks in memory on both revisions. I ran the checker body in V8 with a substitute file reader. It passed both and rejected each of the seven files reverted separately on each revision. I tested the previous wording live. The patched build, full language checks and browser tests remain for integration.

After building, run the two updated suites. Repeat the sample on / and /send/ in English and Portuguese without an access key. Check the notice and help agree. Choose In a picture again. The notice should disappear and Make the picture should be available. Do not send a file.
