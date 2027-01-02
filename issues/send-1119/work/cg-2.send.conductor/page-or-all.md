# Does “all” mean this page or all four?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · [work/cg-2.send.conductor/card-next.md](card-next.md) · [work/cg-2.send.conductor/hidden-selection.md](hidden-selection.md) · **work/cg-2.send.conductor/page-or-all.md** · [work/cg-2.send.conductor/review-additions.md](review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

For #1119. A proposed addition to [cg-1’s drawing in #1415](https://github.com/SovereignWebsite/Issues__Send/blob/6e62686d149c45e63670eca9bf00f544ae14a3d8/issues/send-1119/work/cg-1-paged-range/index.html). All names are invented. The source drawing and the site are unchanged.

## Try the choice

Select Harbour 02 on page 1. On page 3 select Harbour 12. The five names on screen include one already selected. The choice above them shows how many would be added.

| Choice | What the review lists | New | Total |
|---|---|---:|---:|
| All 5 on page 3 | 11 to 15, with 12 already selected. One earlier selection is on another page. | 4 | 6 |
| All 20 across 4 pages | All names grouped by page. Both 02 and 12 are already selected. | 18 | 20 |

Try **Cancel review** or Escape. The earlier Undo still works. Try either choice again, confirm below the names and press **Undo last selection**. You are still on page 3. The heading describes the restored selection. Open **See selected files by page** to check 02 and 12.

The ordinary range route still lets you change its end. A whole page has fixed ends, so its review only offers cancellation and confirmation. A group with nothing left to add is disabled.

## One addition outside the visible rows

[Design review](https://github.com/SovereignWebsite/Issues__Send/pull/1440#issuecomment-8298309766) on 2 January. Add the range 02–20. From page 4 review all 20. The final button now reads **Add Harbour 01.jpg to selection**, even when 01 is off screen. Confirm and undo to restore exactly the original 19. With multiple additions the button still gives a count.

For the later [#1443 drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1443) at 51cc0567, use just the expression `'Add '+(n===1?name(extra()[0]):n)+' to selection'` in the existing add button. That drawing already has its own scope controls. Do not apply the whole earlier patch to it. Switch between the current page and all four with a single gap on that page. The button should still name the same missing file.

The simulation reproduced “Add 1 to selection” on the earlier patch. With the change, the reported range, each of the 20 possible missing names, the 752 cases below and both drawings’ original suites passed. The reviewer tried the label in Chromium. This check covers the markup and state only.

## Run offline

Use a disposable copy of Issues at 6e62686d or an identical copy of the drawing. From that checkout’s root, set `trial` to the directory with [the patch](page-or-all.patch) and [the check](page-or-all.cjs).

```sh
d=issues/send-1119/work/cg-1-paged-range
git apply --check "$trial/page-or-all.patch" && git apply "$trial/page-or-all.patch"
node "$trial/page-or-all.cjs" "$d/index.html"
node "$d/test.cjs"
```

Open the patched index.html locally. On a phone, check that the two counts stay next to their actions and that the names below remain easy to find. With the keyboard, check that Escape returns to the same page and the feedback is read once. Reverse the patch in the disposable copy with `git apply -R "$trial/page-or-all.patch"`.

I exercised 4 pages × 32 selections on the visible page × 3 patterns elsewhere (none, one, all) × 2 choices. All 752 actionable cases passed, including a repeated confirmation and exact Undo. The other 16 were disabled. The original suite passed 380 ordered pairs, its three journeys and the restored-name checks. Node 24 simulated document only. Touch, browser layout and speech are untested. This assumes a fixed list of 20 with known names.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
