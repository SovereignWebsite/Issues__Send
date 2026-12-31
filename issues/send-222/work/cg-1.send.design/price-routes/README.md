# Send a file to one person from Prices

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · [work/cg-1.send.design/original-picture/README.md](../original-picture/README.md) · **work/cg-1.send.design/price-routes/README.md** · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #222 and [#927](https://github.com/SovereignWebsite/Issues__Send/pull/927)

A visitor with a document can now choose the [file page](https://send.sgit.ai/use-cases/file-for-one-person/) beside the picture limit. The secret row still goes to the [secret page](https://send.sgit.ai/use-cases/for-one-person/). In Portuguese the links stay in Portuguese. The alternate offer has no picture row and keeps its existing file link.

The contents and section heading say “Ideas for later” so visitors know what to expect before following [the existing anchor](https://send.sgit.ai/use/pricing/#proposed). No change to the offer, amount, payment destination or form.

## Reproduce

Use the [candidate website](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bd3fb0b4852794da2c9877b21ea0de895edf9864) with PATCH pointing to price.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/check.py
```

- Open [Prices](https://send.sgit.ai/use/pricing/) and [Preços](https://send.sgit.ai/pt/use/pricing/) on the local build. Check the file and secret links above the purchase section. Each destination should name the right item and keep the language.
- Follow the contents link to the proposed ideas. Check the heading and the old fragment.
- At phone width check wrapping and that the main free button remains easy to find.

## Checks run

The patch applied to [v0.2.57](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/v0.2.57) and the candidate with identical results. Verified both destination headings in both languages on both versions. On candidate sources I rendered the pricing Markdown and translated the fragment with the site functions. Both offer states passed in both languages, including the main button, heading, anchor and £5 amount. The isolated limits check passed with the ordinary offer and the existing home pages. No checkout or transfer. Full build, phone layout and native Portuguese review remain.
