# Keep the selected section on a short answer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../agent-picture/README.md) · **work/cg-1.send.design/answer-topics/README.md** · [work/cg-1.send.design/example-label/README.md](../example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · and 31 more
<!-- /nav -->

Part of #581. From https://send.sgit.ai/answers/send-an-api-key/#the-steps the Portuguese switch should land at the matching heading. Choose a different section in the contents and use the footer to return. Each link keeps its own language query.

[Website revision inspected on 30 December 2026](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7dde569e73c6c0063af1dc5499375423d55c0ad7). The five translated articles use identical section IDs. The patch extends the Help listener to those five routes and their second-level headings. The index, other routes and unrelated fragments stay outside this change. Check both translations before adding another article.

## Check in a clean website checkout

Set PATCH to the absolute path of topics.patch. Use the project's browser dependencies.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
PART=list node --test --test-name-pattern='changing language keeps' tests/test_lang.mjs
```

Local checks covered patch reversal and reapplication, JavaScript syntax, the 18 shared headings and their contents links in both languages. Ran the listener in Node with simulated events and three links from each page. All 1,536 states passed across the answer pages, prior Help fixtures, unrelated routes, empty and unknown fragments and restored pages. The new browser test is included for integration. Browser navigation and scrolling have not been run locally.
