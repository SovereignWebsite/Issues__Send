# Keep the selected section on a short answer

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
