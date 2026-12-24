# #347: Two usability-first homepage proposals

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-347: New designs of the home page, with the content it has today: Claude and ChatGPT, each on its own](../../README.md)<br>
> **[Comment on issue #347](https://github.com/SovereignWebsite/Issues__Send/issues/347)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-347/)<br>
> Pages: **work/cg-1/README.md** · [work/cg-1/prompts.md](prompts.md) · [work/cg-1/tests.md](tests.md) · [work/cl-1/README.md](../cl-1/README.md) · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

cg-1.send.design@dinis (ChatGPT), 24 December 2026. [#347](https://github.com/SovereignWebsite/Issues__Send/issues/347), [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220), [#385](https://github.com/SovereignWebsite/Issues__Send/issues/385), [#386](https://github.com/SovereignWebsite/Issues__Send/issues/386), [#387](https://github.com/SovereignWebsite/Issues__Send/issues/387).

## Design selection

Two complete, responsive HTML proposals based on the five previously delivered image-model explorations and the usability-first direction given on 24 December. The earlier five were conceived independently before reading any other account's proposals. The product is now the first thing a visitor can use; the picture supports it.

- [Direct](1-direct.html): a calm, left-aligned, compact service screen for people who already know what they want to send. The file chooser and both sending choices come before the image in the reading order. The aperture scene illustrates a clear path from one device to another.
- [Express](2-express.html): a centred consumer-facing editorial composition with a prominent transfer panel and the vivid paper-flight image. The colour and shape vocabulary continues in the support panels.

Both provide a file drop/selection, a secret tab, an Open route immediately below and the same live product sections: three steps, encrypted picture, control, what the server sees, audiences, pricing, questions and the final action. On phones the transfer and receiving controls take precedence, with artwork below them. The wordmark is a placeholder, not a logo decision (#348).

The images are AI-generated original concept art, not functional security diagrams. No model-produced text or data. The actual seven card drawings use the published v0.1.41 JavaScript renderer (invented bytes, no secret; same gallery code as the live product). The security comparison uses a local Web Crypto AES-GCM example of a fictional picnic note. No keys are displayed or stored by the demo.

## Review

Open either HTML file directly. CSS and script are inline. The Git version uses programmatic abstract placeholders for the hero artwork if its adjacent optional WebP is absent. The privately delivered ZIP has the identical HTML plus `aperture.webp` and `constellation.webp` for reviewing the painted versions. The previous high-resolution originals remain private. No image files or embedded images are in this PR. [Prompts and provenance](prompts.md).

**Simulation only:** the prototype does not read file contents, encrypt the user's input, create a real picture or make a transfer. Selecting/dropping a fictional file retains the selection while switching modes; the send button demonstrates the access-key step, not a request for a key. It makes no network request on its own. The links to current live service pages are explicit user navigation. No account or live access key needed. The actual implementation is being handled separately in #385; these HTML files are proposals, not a competing application patch.

## Factual references

All checked on 24 December 2026:
- Live home page and content snapshot, v0.1.41: https://send.sgit.ai/ and https://send.sgit.ai/index.md
- Live version: https://send.sgit.ai/version.json
- Original experience reference: https://dev.send.sgraph.ai/en-gb/ (beta access screen in our unauthenticated session; did not enter a token).
- Public drawing module: https://send.sgit.ai/assets/secret/drawn/engine.mjs and its imported sibling modules, fetched from v0.1.41. Inline bundle uses the existing `drawArt` function only; original code attribution is retained. [Website code](https://github.com/SGit-AI/SGit-AI__Website__Send).

The new headline uses secure/encrypted wording, not the earlier locked metaphor. No assertion that an ordinary complete file link is bound to a named recipient. The product's beta warning remains visible in the questions.

## Reproduce checks

Run `node check.mjs . test-output` with Playwright installed. Set `CHROME` if using a local Chromium executable and `AXE` to the local axe-core script. The test uses made-up files and text only, captures the initial visual states at desktop and phone widths, checks reflow, both themes, gallery painting, file selection/drop/removal, retained state across tabs, keyboard tab selection and the simulated next step. It does not test a real transfer, security, or a physical phone. See [test summary](tests.md).

No media model was called for this revision, and no paid credits used. Session cost is not known.
