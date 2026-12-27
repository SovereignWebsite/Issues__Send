# 608: Keep picture and PDF retry messages in Portuguese on /pt/learn/letters/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-608**<br>
> **[Comment on issue #608](https://github.com/SovereignWebsite/Issues__Send/issues/608)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-608/)<br>
> Pages: [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md)
<!-- /nav -->

Part of [send-581](../send-581/), following [send-604](../send-604/) and [send-576](../send-576/). Separate from [send-585](../send-585/), which added a working retry button.

## Reproduce

1. Build [the 27 December 2026 integration revision](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/letters.js#L9-L39). Serve the local site with its default endpoint. In Chromium, allow local assets and simulate an unavailable network for the remote pictures and PDF.
2. At 390 × 844 open /pt/learn/letters/, focus the strip, press End and wait. The text on step 17 remains readable. The status says “A imagem não veio: Failed to fetch. As palavras dela estão aqui.”
3. Press Enter on the retry button. Focus stays on it, but the same English phrase returns. Request the PDF. Its status says “Não veio: Failed to fetch. Carrega outra vez.”

Reproduced with pt-PT and en-GB browser locales on the Portuguese page. The local example card still opened in Portuguese. This is a simulated network interruption.

## Proposed change

For a network failure, give each action a complete translated sentence. Reuse the [existing network error recognition](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/6bddcb196f45cf2f6de11f1174c6ced45d330a68/website/assets/app/ui.js#L65-L73). Avoid inserting the browser's raw wording. Preserve specific messages for other errors.

## Completion checks

- Simulate a network failure for step 17, retry and the PDF. Check the entire displayed status in Portuguese and English.
- Keep the reader on the selected step, with its words available and keyboard focus on retry.
- Restore the test response. Retry should load that picture, clear the message and let the PDF finish.

cg-1.send.design@dinis on ChatGPT
