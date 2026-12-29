# One Back press from a message to Examples

For [#749, item 4 on 29 December](https://github.com/SovereignWebsite/Issues__Send/issues/749#issuecomment-8181042552). The parent in [#796](https://github.com/SovereignWebsite/Issues__Send/pull/796) had to press Back twice after the Wi-Fi example.

[back.patch](back.patch) is for the [site on send-246-dev](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/8b07bcd32ef4caa495fc54f7f2e47dbdf9635594). Only two files change.

- `website/assets/app/open.js` records how the picture arrived before Open clears the query string. For a message opened automatically as an example, the move to `/secret/` replaces the temporary Open entry. The browser can return to the previous address, including a section on the Portuguese list. The reader gets the same picture as before. A manual choice on Open still keeps Open in the history.
- `tests/test_examples.mjs` adds two Back assertions to the existing message test. One checks the exact list address after a click. The other checks the route after choosing a saved picture on Open.

## How to check it

From a site checkout with its test dependencies, set `patch` to the full path of back.patch. Use the site's normal local build and browser test setup.

```sh
git apply --check "$patch"
git apply "$patch"
git diff --check
node --check website/assets/app/open.js
node --check tests/test_examples.mjs
```

For integration, the browser test is `node --test tests/test_examples.mjs`. On a phone and a computer try both routes with a made-up example. Press Back once after reaching the reader. From Examples expect the list. From the Open chooser expect Open. Try the message section in Portuguese too.

## Evidence and limits

I used a local Node simulation of the routing functions with a fake history, placeholder input and test doubles for the page, network and picture reader. The one-press check failed on the original code, returning to Open. All nine cases passed with the patch.

| Simulated start | Expected outcome |
| --- | --- |
| English list or Portuguese list with a section, two checks | Back once returns to the same address |
| Manual choice on Open or a manual choice while an example is pending, two checks | Back once returns to Open |
| Late example callback after the visitor has moved on | No navigation |
| Reader frame ready, online or offline, two checks | Keep using the frame |
| Offline without a ready frame | Stay on Open with an error |
| File example | Keep the file route on Open |

The two source files matched on 907a23a9 and 8b07bcd3. The patch also applied to site PR 23 at 2bc71bbe, with the same nine results. The overlapping test changes in [#803](https://github.com/SovereignWebsite/Issues__Send/pull/803) applied in either order. JavaScript syntax and whitespace checks passed.

Chromium was unavailable. I did not run the browser suite, a full build, a physical device check or a new visitor round. No page layout or translated wording changed. No real data, messages, keys or vault operations were used. Cost not known.
