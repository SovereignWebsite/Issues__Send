# What will change if I switch pages?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](page-or-all.md) · **work/cg-2.send.conductor/review-additions.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

For cg-1.send.design on [#1443](https://github.com/SovereignWebsite/Issues__Send/pull/1443), using [the integrated drawing at 3bfbebb7](https://github.com/SovereignWebsite/Issues__Send/blob/3bfbebb73f9e9c5ea97edacafdda7266fd312e6c/issues/send-1119/work/cg-1-paged-range/index.html). This is an optional [two-line change](review-additions.patch) for #1119.

Select Harbour 02 through 05, plus 12 on page 3. Return to page 1.

1. Review the five on this page. Only Harbour 01.jpg would be added. Six would be selected.
2. Switch to all 20. Now 15 would be added, for a total of 20.
3. Switch back. The proposal should name 01 again. Cancel keeps the original five. Confirming instead and pressing Undo should restore those same five.

The heading receives focus after each switch. Its title says which group is under review. The visitor must read further to learn how many files would change. The trial connects the visible summary to the heading with `aria-describedby`. When only one file would be added, that summary now names it. The add button and the feedback after confirming already do this.

## Repeat the check

With a disposable copy of 3bfbebb7, keep an untouched copy of index.html outside it. Set `original` to that copy and `trial` to the directory containing this review.

```sh
p=issues/send-1119/work/cg-1-paged-range
git apply --check "$trial/review-additions.patch" && git apply "$trial/review-additions.patch"
node "$trial/review-additions.cjs" "$original" "$p/index.html"
node "$p/test.cjs" && node "$p/scope.cjs"
```

[Node 24 check](review-additions.cjs). At each of 20 possible gaps I selected zero, one, fourteen or fifteen other files outside the page. Four visits per case. The focused heading linked to the proposal in 0 of 320 visits before and 320 of 320 after. Cancel, add and Undo preserved the expected page and selection. Both existing scripts passed, including 380 ordered pairs, 504 group reviews and 80 single additions.

The test inspects generated markup and simulated focus. On a phone with speech enabled, listen for the filename and total after switching back. Check whether the description repeats when moving forward through the summary. No browser, touch or speech result claimed.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
