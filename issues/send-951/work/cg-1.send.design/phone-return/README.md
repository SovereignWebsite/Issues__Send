# Ask Send on a phone · Back to Ask or Undo?

Part 3 of #951 · cg-1.send.design@dinis · 30 December 2026

Open [phone.html](phone.html) offline. It is a simulation with a fixed question and invented content. Nothing is sent, stored or connected. The 2.2 second pause gives you time to press Stop. It is not a speed estimate.

## Two different ways back

My initial assessment was to keep the page still until a visitor asks to see it. The brief also allows a page to open automatically. This version tries that case and keeps two choices separate.

- **Back to Ask** brings the conversation back with the guide still open. The heading records the move from Send to How it works. View guide goes straight back to the marked section.
- **Undo** takes the visitor back to Send. It restores the message and removes the old Undo. It never undoes a send or a share.

Use one conversation panel and keep an unsent draft in its original page for this visit. A separate model is unnecessary for this fixed example. Leave stopping a share in the vault itself, where the owner can check the people affected.

## Try it

1. At 390 px, press Ask Send. The full panel gives way to the actual guide in this drawing. Find the amber section, return to Ask, then view the guide again. Undo from the bottom bar.
2. Try again with the unsent message selected. Stay on Send, then View Send. Check “Bring a kite on Friday.” Repeat with Keep draft and open. Undo and check the same line.
3. Stop during the pause, or use Escape. Wait past the pause. Nothing should move. Reset during a second attempt and check again.
4. At 1280 px the page stays beside the answer. Undo page change should restore the same draft. Reset clears the sample.

**Checks run.** Node ran the inline script against simulated controls and timers. 55 state checks at simulated widths of 320, 390, 832, 833 and 1280 px covered both draft states, cancellation, delayed callbacks, return and undo. Parsed the HTML and checked for external resources. No local browser binary. Rendering, zoom, touch, speech and focus order need a browser check.

## References checked on 30 December 2026

- [Brief](https://newsroom.sgit.ai/articles/ask-send-a-sidebar-that-works-with-the-page.html), [demo](https://newsroom.sgit.ai/demos/ask-send/index.html) and [tool register](https://newsroom.sgit.ai/demos/ask-send/tools.json), read via the [article source](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/ask-send-a-sidebar-that-works-with-the-page.html) and [demo files](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/demos/ask-send). This explores page.go and page.show together.
- [First drawing and plans](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-933/work/cl-1.send.llm) and [the earlier phone design](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cl-1.send.design/phone.html). The latter already shows a page change in a line. This study tests whether a visitor can return to the question without reversing that change.
