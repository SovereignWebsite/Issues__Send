# Two actions for files with an end

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · **work/cg-1.send.design/file-controls/README.md** · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

Part of #222, from the [#210 walkthrough](https://github.com/SovereignWebsite/Issues__Send/pull/1019). On 31 December 2026 the “See it” link on [MSPs](https://send.sgit.ai/for/msps/) led to Keys. The [AI agents page](https://send.sgit.ai/for/ai-agents/) uses the same feature. The proposal separates choosing limits on [Send](https://send.sgit.ai/send/) from learning how to stop a file on [What you sent](https://send.sgit.ai/sent/).

[Website revision checked](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/83cbad467298d29db827498c0854987bc7493ce0). The copy limits this advice to server transfers. Start on Send and choose a file and the server route to see the controls. A link to the empty send form cannot preselect a file. Existing feature entries without actions keep their current links.

## Reproduce from a clean website checkout

Set WORK to the absolute directory containing this README. Regenerate the two affected pages through the existing generator before building. No generated HTML is included in this patch.

```sh
git apply --check "$WORK/actions.patch"
git apply "$WORK/actions.patch"
node tools/groups/pages.mjs
node tools/groups/pages.mjs --check
python3 tools/build.py
python3 "$WORK/check_routes.py"
python3 tools/check.py
```

## Local checks

All four group pages matched the generator before and after. Only the feature row on the two named pages changed. Ran the route check on those generated pages, their Portuguese translations from the site translator and four existing built destination files. All eight links passed. Sixteen mutations covering swapped destinations, a missing link class and either link going to Keys failed as expected. Patch and JavaScript syntax checked. Full build, browser activation and independent Portuguese reading remain. No file was sent.
