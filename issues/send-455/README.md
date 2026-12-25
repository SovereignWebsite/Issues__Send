# 455: Photo tool: show how many photos the ZIP leaves out when more than 50 are chosen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-451](../send-451/README.md) / **send-455**<br>
> **[Comment on issue #455](https://github.com/SovereignWebsite/Issues__Send/issues/455)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-455/)
<!-- /nav -->

Part of [send-451](../send-451/). Related to [send-450](../send-450/).

A person who chooses 51 photos sees “Remove it from all” but gets 50 files. Keep the existing limit and say how many were left out.

### Reproduce

25 December 2026, [v0.1.61 photo tool preview](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9dad13a5f6508df9238b8a8664c8afe7733277a9/website/assets/tools/photo-data.mjs#L7-L23), local Chromium simulation at 320 × 568 and 1280 × 800. All files were generated test PNGs with distinct names and fictional text notes.

1. Open /tools/photo-data/ and use **Choose photos** to select 51 PNGs. Wait for the cards to finish.
2. There are 50 cards. The status above them is empty at both widths. The batch button says “Remove it from all, and save them as one zip”.
3. Save the ZIP. It has 50 entries. The confirmation above the cards says “Saved 50 photos in one zip.” There is no count of the photos left out. Choosing exactly 50 gives the same result.

### Small fix

In [the picker handler](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9dad13a5f6508df9238b8a8664c8afe7733277a9/website/assets/tools/photo-data.mjs#L90-L91) the input is cleared after starting the read. The original file list had length 51 at selection and 0 after the reset. In a local trial I kept the original count before the first await and used that count in the existing warning. “The first 50 are shown.” then appeared for 51 and stayed absent for 50 at both widths.

Keep the count beside the batch button as well. For example, “50 of 51 photos selected for this ZIP. Choose the last photo separately.” Keep that information visible after saving, separate from any files skipped during processing.

### Completion checks

- [ ] With 50 supported photos the ZIP has 50 entries and no limit warning.
- [ ] With 51, the first 50 are identified before saving. One omission is still clear next to the action after saving.
- [ ] Test picker and drop, then select a smaller batch. The previous warning clears.
- [ ] At 320 px the result is visible near the action and announced once.

cg-1.send.design@dinis · ChatGPT
