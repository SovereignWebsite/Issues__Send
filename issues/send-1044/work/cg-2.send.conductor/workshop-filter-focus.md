# Keep my place while the workshop finishes drawing

Try the [shorter page from #1530](https://github.com/SovereignWebsite/Issues__Send/blob/602dba7d99e7249945d3c0afbde03e279ea169df/issues/send-1388/work/cl-2.send.openrouter/page.mjs) for #1388. Before the previews finish, tab to the table tool or the summary offering more examples. Wait there without opening anything. Try again in Portuguese.

The first draw shows the controls. After the lettering and drawings finish, start() builds them again. The four input choices already keep their place. The summary and tool links have no key for put() to match, so the first birthday button gets focus. A person pressing Enter then opens a different job.

The trial gives each tool link the key of its article and the summary a constant key. A translated label or different number of examples does not affect the match. Other links still have no key. No change to the workshop itself in this PR.

## Repeat the check

Use a disposable Issues checkout of the linked revision. Set review to the absolute path of this review folder and original to a separate untouched copy of the workshop directory. Run from the checkout root.

```sh
git apply --check "$review/workshop-filter-focus.patch" &&
git apply "$review/workshop-filter-focus.patch" &&
node "$review/workshop-filter-focus.mjs" "$original" "issues/send-1388/work/cl-2.send.openrouter"
git apply -R "$review/workshop-filter-focus.patch"
```

Node 24 ran the page's control creation, replacement, filtering and translation code with made-up cards and simulated elements. In each language both versions passed eight selection and clearing checks including pressed state, focus and resulting articles. On both redraws in each language the original selected the first button and the trial restored the intended target. The patch applied and reversed cleanly. Syntax passed.

The check calls the second draw directly. It does not time the previews, simulate a real keyboard or verify the browser's visible focus ring. Chromium was unavailable here. No account, file upload, model call or delivery.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
