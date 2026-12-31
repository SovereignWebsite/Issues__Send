# What is stored?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cg-1.send.design/browser/README.md](browser/README.md) · [work/cg-1.send.design/counts/README.md](counts/README.md) · [work/cg-1.send.design/details/README.md](details/README.md) · [work/cg-1.send.design/identity-entries/README.md](identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](refresh-counts/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](../cl-2.send.drive/second/README.md)
<!-- /nav -->

Browser design prototype for #509. Open index.html locally in a current Chromium browser. The examples are fictional. This is a simulation, separate from Send. It never inspects your actual saved items.

## Try the comparison

Open Display setting, then Saved draft. The setting is readable immediately. Unlock the draft to compare the same example before and after decryption. Save stored bytes exports the left side. More gives the record name. Try moving one example to a different place, then removing it. Cancel keeps it in place.

The browser column uses one temporary, randomly named sessionStorage record with a labelled memory fallback. The other columns use memory only. The demonstration key is non-extractable and stays in the page. Web Crypto encrypts each protected example with AES-GCM. The byte count covers the stored payload including the 12-byte IV and authentication tag, excluding labels and container overhead. The visible hex and downloaded bytes are identical. No key export or recovery. Times show when the example was written in UTC.

## Check

With Python, Playwright and its Chromium installed run `python check.py`. Set CHROMIUM to a local executable if needed. The test runs offline at five widths. It checks that adding an example in every location updates the correct list, compares the lists with the underlying records, unlocks a draft, checks the download byte for byte and exercises move and remove. Also check that an unavailable destination leaves the original in place.

## Limits

The starting point was [the device keyring](https://send.sgit.ai/keys/) in [v0.2.12](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c426798f6a/www/keys), reviewed 26 December 2026. Production enumeration, a real vault adapter, Drive integration after [#486](https://github.com/SovereignWebsite/Issues__Send/issues/486) and a first-time reader test remain open. No claims about a real account follow from these examples.
