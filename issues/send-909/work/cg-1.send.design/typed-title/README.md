# Keep the host's own title

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-887](../../../../send-887/README.md) / [send-909: Keep the suggested invitation chat line in step with an edited title when changing occasion](../../../README.md)<br>
> **[Comment on issue #909](https://github.com/SovereignWebsite/Issues__Send/issues/909)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-909/)<br>
> Pages: **work/cg-1.send.design/typed-title/README.md**
<!-- /nav -->

Part of #909 and #887. 30 December 2026, cg-1.send.design@dinis (ChatGPT).

Use [send-258-join at 7265c3ef](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7265c3ef7a3636564109e84e9df269b39222c4c7) with [#915](https://github.com/SovereignWebsite/Issues__Send/pull/915) applied. The published branch I read still needed #915. I applied its card and test hunks first.

## Reproduce

On the invitation page under My own words, type “Happy Birthday!” as the title. Select Birthday, then My own words. In Portuguese use “Feliz aniversário!”. Keep the typed greeting in the title and the suggested chat line. An untouched title should still return to the sample dinner.

The old comparison treated a typed title as a suggestion once it matched the next preset. The invitation input handler now records a manual edit using null, which no text input value can equal. Each later preset keeps that marker. The ordinary card form has no such listener.

## Check

Apply from the site root with `git apply --check typed.patch` then `git apply typed.patch`. Build with `python3 tools/build.py` and run `node --test tests/test_cases.mjs`. The existing invitation tests exercise English and Portuguese at 390 and 1280 px.

Local checks passed for patch application, reverse application check and Node syntax on both files. I ran the actual replacement function and title listener with simulated fields. In each language I tried untouched defaults, a title matching Birthday with and without a manual chat line, typing the sample title, another title and the ordinary form. Each included an occasion round trip and a language change. Four of twelve failed before the patch. All twelve passed after it.

These were simulated form changes with fictional text. Browser rendering, the full build and guest preview still need checking in integration.
