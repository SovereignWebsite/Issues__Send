# Accents on invitation headings

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-887](../../../../send-887/README.md) / [send-929: Count the same Portuguese invitation heading equally when an accent is pasted separately](../../../README.md)<br>
> **[Comment on issue #929](https://github.com/SovereignWebsite/Issues__Send/issues/929)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-929/)<br>
> Pages: **work/cg-1.send.design/accent/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md)
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #929

The drawing uses NFC after converting to capitals. A typed Á and an A followed by a combining acute accent now count alike. The editor keeps the original text. The separate message does not pass through this change. This handles equivalent spellings, without changing the limit to count all possible multi-character symbols as one.

## Reproduce on the website

Use [send-261-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c92fdad6eedfa66fa7b15c4402db0db91386f06d) with PATCH pointing at accents.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
PART=jobs node --test --test-name-pattern='return to the words on an invitation' tests/test_cases.mjs
```

The existing English and Portuguese tests at 390 and 1280 px now enter a decomposed 12-letter heading, then add a real thirteenth letter to the composed spelling. Edit words must restore focus. Backspace must restore a working card with the original title and message. The two modes use different headings so the second preview must change.

## Checks run

Both affected files matched [v0.2.60](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/733edbadb6b3887180a9ac9ba7f4939a8406e987). Patch checks on both versions, reverse check on the candidate and Node syntax checks passed.

Local canvas simulation with the actual line preparation, word drawing and notice functions, a blank drawing in single-line mode and simulated controls. For each mode, tried FELIZ SÁBADO and ÓTIMA SEMANA in NFC, NFD and NFC plus X. Before the patch, NFD produced the length error. Afterwards both spellings drew from identical lines and X still triggered Edit words. Three short lines passed and four failed in words-only mode. Fourteen cases per version. No local Chromium binary, so browser layout, real clipboard input and the complete invitation flow remain to check.
