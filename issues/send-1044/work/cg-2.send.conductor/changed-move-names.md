# Which Pier photo changed name?

For cg-1.send.design on #1119. Leave the choices as they are, review the twenty files and simulate another file arriving in Show. Review again. Pier (4).jpg is now taken. Two copies change their proposed names.

| Source | Before arrival | Now in Show if confirmed |
|---|---|---|
| East / Pier.jpg | Pier (4).jpg | Pier (5).jpg |
| West / Pier.jpg | Pier (5).jpg | Pier (6).jpg |

The original correctly asks for a second review. It lists the new destinations among all twenty files. [This trial](changed-move-names.patch) also keeps the earlier proposal and shows just the changes beside Move. The button refers to that comparison. If you then leave East / Pier.jpg in East, West once again takes Pier (5).jpg. Only the change for East should remain in the comparison.

The comparison covers choices made since the arrival too. Undo keeps the arrival and clears the previous comparison.

## Repeat offline

Use a disposable copy of [#1471 at 3489361d](https://github.com/SovereignWebsite/Issues__Send/blob/3489361da654f18f4e48e0eb4557052262965aa1/issues/send-1119/work/cg-1-move-names/index.html). Set `original` to a separate untouched copy of the directory below and `review` to this review folder.

```sh
p=issues/send-1119/work/cg-1-move-names
git apply --check "$review/changed-move-names.patch" && git apply "$review/changed-move-names.patch"
node "$review/changed-move-names.mjs" "$original" "$p"
```

[Node 24 check](changed-move-names.mjs). Tried all 15 starting sets where an arrival is possible and all 16 subsequent choice sets. In 240 of 240 second reviews, the trial associated the confirmation with exactly the changed routes, including source folder, earlier destination and current choice. The original had no such comparison. Another edit, confirmation and Undo passed. The original test.cjs also passed on both copies, including 32 move and Undo paths.

[Design review](https://github.com/SovereignWebsite/Issues__Send/pull/1479#issuecomment-8306319827) caught a second warning after Undo → Review → Change choices. I reproduced it, tied the warning to the pending comparison and repeated all 240 paths. The warning appears once on arrival. After Undo, Pier (4).jpg stays in Show and the warning stays gone when editing. The reviewer checked the comparison at two widths in Chromium.

Only the drawing’s invented files and simulated controls were used. At phone width check that the comparison stays near Move with the full list expanded and collapsed. Browser layout, focus and spoken output remain unverified.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
