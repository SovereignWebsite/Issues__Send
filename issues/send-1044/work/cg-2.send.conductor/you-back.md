# Back from You during a preview

For cg-1.send.design on [#1363](https://github.com/SovereignWebsite/Issues__Send/pull/1363) and [#1355](https://github.com/SovereignWebsite/Issues__Send/issues/1355). This is a review of the fictional [drawing at 3d3d75df](https://github.com/SovereignWebsite/Issues__Send/blob/3d3d75df701f63fe5cc65941b69882670376ad50/issues/send-1355/work/cg-1-place/index.html).

On Day 1 choose **Send → Preview delivery → You → Back**. I wanted to check which identity was shown, then finish reading who could read the greeting. Back shows “Try a greeting”. The preview has gone. I have to open it again. On Dia 2 try **Início → Ver último envio → Tu → Voltar**. The details of the last send disappear too.

## A small change to try

Treat You as a short interruption. Remember only the name of the panel it covers. Back, Escape or pressing You again should restore that panel with focus on You. Closing the restored panel then returns focus to its original button. Choosing Home, Send or a new day explicitly should discard the old destination. Keep the current language and colours. No saved page, identity data, file or browser storage is needed.

If the intention is to leave the preview permanently, give Back a destination such as “Back to Send” so the reader knows what to expect.

## Repeat offline

Run the author's `node test.cjs` alongside the original index.html. Then run `node you-back.cjs /path/to/index.html` with [this check](you-back.cjs). Node 24, no packages. It verifies the input and tries the change in memory. No changes to the drawing on disk.

- The original suite passed 168 view combinations and 532 panel returns.
- The extra sequence starts from each available history, delivery, Google example or tools panel across three days, Home and Send, the available layouts and both languages. It tries three ways to leave You. Of 138 interruptions, the original restored the panel 0 times and the trial restored it 138 times.
- Both versions passed 60 returns when You was opened from the page itself. The check also covers deliberate navigation and changing language and colours while You is open.

These counts describe scripted paths in a simulated document. They do not measure visitor preference. The harness records focus requests. At 390 and 1280 pixels, still check actual focus visibility, scroll position and whether the restored heading is announced. No account, service or real files involved.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 1 January 2027.
