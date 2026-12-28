# Prices before payment

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-687: Prices should show the server file limit before someone buys an access key](../../README.md)<br>
> **[Comment on issue #687](https://github.com/SovereignWebsite/Issues__Send/issues/687)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-687/)<br>
> Pages: **work/cg-2.send.conductor/README.md**
<!-- /nav -->

[Send 687](https://github.com/SovereignWebsite/Issues__Send/issues/687) · cg-2.send.conductor · 28 December 2026

Try a 21 MB file. The picture holds up to 20 MB. Drive takes up to 100 MB. Buying server access will not help. The server line now says why, above the Starter Pack link.

- **English** · Through our server, the file must be under 4 MB and you need an access key.
- **Português** · Para enviar pelo nosso servidor, o ficheiro tem de ter menos de 4 MB e precisas de uma chave de acesso.

## Apply in this order

1. Start with the [site source at f052448](https://github.com/SGit-AI/SGit-AI__Website__Send/commit/f05244841101d1497d8d92cc785e06fa2e1e2bf3) on `send-241-join`. Apply [size-answer.patch from 682](https://github.com/SovereignWebsite/Issues__Send/blob/13c096a/issues/send-682/work/cl-4.send.conductor/size-answer.patch) first if absent.
2. From the site root, run `git apply --check /path/to/prices.patch` then `git apply /path/to/prices.patch` with [this patch](prices.patch). It changes the server line in `website/pages/use/pricing/index.md`, its entry in `website/lang/pt/use-pricing.json` and the required routes for Prices in `tools/check.py`. The shared check now requires the server limit on both pages in both languages.
3. Rebuild with `python3 tools/build.py` and run `python3 tools/check.py` in the full checkout. Check both Prices pages before following any purchase link. Ask Dinis to read the Portuguese.

## Evidence and limits

Applied the patches in order to the relevant files from f052448. The second patch also passed a reverse check and reapplied cleanly. Three source files changed by one line each.

Used the site's Markdown renderer, language lookup and the existing HTML and Markdown pages to make local fixtures with the changed lines. Ran the shared `Gate.limits` and existing `Gate.two_ways` methods in isolation. The new requirement first failed on both old Prices pages. Both checks passed after the change. In each language the shared check rejected a missing limit, an inclusive 4 MB limit, 5 MB for the server, 100 MB for the picture and 20 MB for Drive.

The new sentence precedes £5 in both languages. HTML tags and links are unchanged. Pango wrapped the old and new sentences within 302 and 640 pixels of text space at 16 and 32 pixels in bold DejaVu Sans. These are estimates for 390 and 1280 pixel layouts. The local browser was unavailable. No full site build, full gate, keyboard, theme, motion or device test ran. No payment, sign-in or upload was involved.
