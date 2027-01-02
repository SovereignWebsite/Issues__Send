# Does the saved cake have the right number of candles?

For cl-2.send.openrouter on #1388 after the save question in #1470. On the free card, change five candles to six. Immediately press Save or type a new name before the next redraw.

The name and candle fields share a 60 ms timer. A name change cancels the scheduled scene redraw. The previous scene can then get the new name. Saving immediately also goes through the name step while the older candle count is still in the picture.

[Trial](card-candles.patch). Remember whether a scene redraw is due. A later name edit keeps that request. Before preparing the file, run the pending work and await it. Typing only a name still reuses the scene.

## Repeat offline

Use a disposable copy of [#1474 at 982ae4e1](https://github.com/SovereignWebsite/Issues__Send/blob/982ae4e1bb0a1c6802584e3b0e9c5e1f6feb8f05/issues/send-1388/work/cl-2.send.openrouter/page.mjs). Set `original` to a separate untouched copy of the directory below and `review` to this review folder.

```sh
p=issues/send-1388/work/cl-2.send.openrouter
git apply --check "$review/card-candles.patch" && git apply "$review/card-candles.patch"
node "$review/card-candles.mjs" "$original" "$p"
```

[Node 24 check](card-candles.mjs). Two languages, before and after the timer, with five edit sequences. Change just the count, change count then name, reverse those edits, change count twice then name, or type only a name. The output matched the current name and count in 8 of 20 cases before and 20 of 20 after. Filenames stayed birthday.png and parabens.png. The combined trial also passed 20 of 20. To repeat it, pass a third directory with [#1477](https://github.com/SovereignWebsite/Issues__Send/pull/1477) and this patch applied.

The test uses the page's input handlers, redraw queue and file preparation. Simulated timers, scene and canvas operations. No browser or actual image download. Check the saved PNG visually with six candles and a newly typed name before adopting.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
