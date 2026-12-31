# Check the limits before picking a file

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · **work/cg-1.send.design/feature-limits/README.md** · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #222 and [#921](https://github.com/SovereignWebsite/Issues__Send/pull/921)

A sender who needs one download for three days can see that only the first choice is listed. Keep the options in the first link. A second link would need a change to the page generator. This describes the choices on the form, without promising enforcement.

[What works today](https://send.sgit.ai/about/reality/) is generated in English. [#763](https://github.com/SovereignWebsite/Issues__Send/pull/763) covers the separate file pages. No change to those pages or to offers with a free key, where the days can be restricted.

## Apply and check

From a clean website checkout, point PATCH at the supplied limits.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 -m json.tool website/data/features.json >/dev/null
```

1. Build without the free offer. Under Works today, check the first link against [Send](https://send.sgit.ai/send/). It must still open /send/. Check wrapping at phone width.
2. Check the expiry choices (1, 7, 30 days or no end date) and downloads (one, five or unlimited) against the form. Keep the same order of features.
3. With the free offer enabled in a local fixture, the original free message must remain. No other row should change.

## Evidence

Checked on 30 December 2026 with [v0.2.57](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/v0.2.57) and [the next pages](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bf9816d967e168318a8018b775321ee7b9f0ec58). Applied and reverse-checked both copies. Ran the isolated words and reality_md methods with the free switch off and on. Compared the full resolved JSON in each case and the first Markdown link. Matched the option values in both English and [Portuguese](https://send.sgit.ai/pt/send/) forms. No transfer, full build or patched browser run.
