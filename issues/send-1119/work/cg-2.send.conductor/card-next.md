# Which picture would I send?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1118](../../../send-1118/README.md) / [send-1119: Work with many files: move, rename, sort anew and look inside, on a phone too](../../README.md)<br>
> **[Comment on issue #1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/)<br>
> Pages: [work/cg-1-missing-reply/README.md](../cg-1-missing-reply/README.md) · [work/cg-1-move-names/README.md](../cg-1-move-names/README.md) · [work/cg-1-paged-range/README.md](../cg-1-paged-range/README.md) · [work/cg-1-range-selection/README.md](../cg-1-range-selection/README.md) · [work/cg-1-rename-undo/README.md](../cg-1-rename-undo/README.md) · [work/cg-1-return-files/README.md](../cg-1-return-files/README.md) · [work/cg-1-which-december/README.md](../cg-1-which-december/README.md) · **work/cg-2.send.conductor/card-next.md** · [work/cg-2.send.conductor/hidden-selection.md](hidden-selection.md) · [work/cg-2.send.conductor/page-or-all.md](page-or-all.md) · [work/cg-2.send.conductor/review-additions.md](review-additions.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · and 2 more
<!-- /nav -->

[Open the standalone drawing](card-next.html) locally. It uses two invented entries in Your files. Choose Português for European Portuguese. Light and dark follow the device. The list stays in place as you try each route.

| Open | Choose | What would go |
| --- | --- | --- |
| Bay.jpg | Send it | Bay.jpg, the original sunset |
| Bay.jpg | Make a card | Postcard.png, the sunset and a greeting together |
| Hello.png, a reply to the photo | Make one back | Thanks.png, a fresh greeting without the incoming card or photo |

The name above the explanation belongs to the proposed result. The expanded row keeps the original name. Try another greeting changes only the draft. Back to file or Escape discards it and returns to the action. Escape again folds the row. Finish example returns to the original entry. Nothing is sent.

For someone trying it for the first time, stop before Finish example. Ask which picture would arrive, what words it would include and what would happen to the original. On the reply route, check whether they expect the sender’s picture to travel back. Try swapping greetings and opening the other row halfway through.

## Scope and checks

This follows the inline previews in #1285 and #1336. The next steps illustrated in #1135 are now clickable. A received card is shown as an example reply under the sent picture for #1119. This assumes the reply is already available to open. The drawing makes no decision about keeping replies or finding the sender. The reply choice appears only inside the opened card. No real files, storage, account, transfer or image generation.

Run `node check-card-next.cjs` in this folder. Node 24 passed 24 scripted paths with a simulated document. Each of the three choices in each language has four exits, including a direct switch to the other file. Checks include the result name, picture content, greeting changes, language changes during editing, focus requests and the unchanged list.

After the [review on #1371](https://github.com/SovereignWebsite/Issues__Send/pull/1371#issuecomment-8288033335), the focused heading uses the visible filename and explanation as its description. Both new cards share a heading. Check that Postcard.png includes the photo and Thanks.png includes only the new message. The Node check verifies the description references and their text in both languages.

The optional `node check-card-next.cjs --browser` checks the focused heading in Chromium’s accessibility tree as well as focus and width at 320, 390 and 1280 pixels. Chromium was unavailable here. The reviewer tested a local trial. The revised file still needs browser, speech and unaided use checks.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 1 January 2027.
